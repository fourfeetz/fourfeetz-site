"""Create explicitly requested DNS-only subdomain records, never replace/delete."""
import argparse
import json
import os
import re
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request, build_opener, HTTPRedirectHandler
from urllib.error import HTTPError, URLError

ZONE = "fourfeetz.com"
API = "https://api.cloudflare.com/client/v4"
DOMAIN = re.compile(r"(?:[a-z0-9_][a-z0-9_-]{0,62}\.)+fourfeetz\.com\Z")
TARGET = re.compile(r"(?:[a-z0-9][a-z0-9-]{0,62}\.)+[a-z0-9][a-z0-9-]{0,62}\Z")

class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None

class Cloudflare:
    def __init__(self, token):
        if not token:
            raise ValueError("GitHub Actions secret CLOUDFLARE_DNS_TOKEN is missing.")
        self.token = token
        self.opener = build_opener(NoRedirect)

    def call(self, path, *, query=None, payload=None):
        suffix = "?" + urlencode(query) if query else ""
        request = Request(API + path + suffix,
            data=json.dumps(payload).encode() if payload is not None else None,
            headers={"Authorization": f"Bearer {self.token}", "Content-Type": "application/json"})
        try:
            with self.opener.open(request, timeout=25) as response:
                result = json.load(response)
        except HTTPError as error:
            # Never print response bodies, request headers, or tokens.
            raise RuntimeError(f"Cloudflare API returned HTTP {error.code}; check token or conflicting record.") from None
        except (URLError, TimeoutError, ValueError):
            raise RuntimeError("Cloudflare API could not be reached or returned an invalid response.") from None
        if not result.get("success"):
            raise RuntimeError("Cloudflare API did not confirm success.")
        info = result.get("result_info") or {}
        if info.get("total_pages", 1) > 1:
            raise RuntimeError("Unexpected paginated results; refusing unsafe partial lookup.")
        return result.get("result")

    def zone(self):
        zones = self.call("/zones", query={"name": ZONE, "status": "active", "per_page": 50})
        matched = [z for z in zones if z.get("name") == ZONE and z.get("status") == "active"]
        if len(matched) != 1 or not re.fullmatch(r"[a-f0-9]{32}", matched[0].get("id", "")):
            raise RuntimeError("Could not identify exactly one active authorized fourfeetz.com zone.")
        return matched[0]["id"]

    def records(self, zone_id, name):
        rows = self.call(f"/zones/{zone_id}/dns_records", query={"name.exact": name, "per_page": 100})
        return [r for r in rows if str(r.get("name", "")).rstrip(".").lower() == name]

    def add(self, zone_id, records):
        # Cloudflare batch is transactional; only posts, never deletes/patches/puts.
        self.call(f"/zones/{zone_id}/dns_records/batch", payload={"posts": records})

def text_content(value):
    # Cloudflare represents long TXT strings as one or more quoted chunks.
    if value.startswith('"'):
        chunks = re.findall(r'"([^"]*)"', value)
        if chunks and re.fullmatch(r'\s*(?:"[^"]*"\s*)+', value):
            return "".join(chunks)
    return value

def validate(manifest):
    if set(manifest) != {"zone", "apply", "request", "records"} or manifest["zone"] != ZONE or type(manifest["apply"]) is not bool:
        raise ValueError("Invalid scoped operation manifest.")
    if not isinstance(manifest["request"], str) or not manifest["request"].strip():
        raise ValueError("A request description is required.")
    raw = manifest["records"]
    if not isinstance(raw, list) or not 1 <= len(raw) <= 10:
        raise ValueError("Expected 1–10 explicitly requested records.")
    records = []
    for record in raw:
        if set(record) != {"type", "name", "content"}:
            raise ValueError("Unexpected record fields.")
        name, typ, content = record["name"], record["type"], record["content"]
        if typ not in ("TXT", "CNAME") or not DOMAIN.fullmatch(name):
            raise ValueError("Only TXT/CNAME on subdomains of fourfeetz.com are allowed.")
        if not isinstance(content, str) or not 1 <= len(content) <= 1024 or any(ord(c) < 32 or ord(c) > 126 for c in content):
            raise ValueError("Invalid DNS record content.")
        if any(r["name"] == name for r in records):
            raise ValueError("Duplicate requested DNS name.")
        if typ == "CNAME":
            if not TARGET.fullmatch(content) or content == name:
                raise ValueError("Invalid CNAME target.")
            records.append(dict(record, ttl=1, proxied=False))
        else:
            if '"' in content or "\\" in content:
                raise ValueError("Supply plain TXT content without quotes or escapes.")
            # Quoted character strings are required by the Cloudflare API.
            quoted = " ".join('"' + content[i:i+255] + '"' for i in range(0, len(content), 255))
            records.append(dict(record, content=quoted, ttl=1))
    return records

def exact_match(existing, desired):
    if existing.get("type") != desired["type"]:
        return False
    old = str(existing.get("content", ""))
    new = desired["content"]
    if desired["type"] == "TXT":
        return text_content(old) == text_content(new)
    return old.rstrip(".").lower() == new.lower() and existing.get("proxied") is False

def compare(client, zone, records):
    missing, present, conflicting = [], [], []
    for record in records:
        found = client.records(zone, record["name"])
        if not found:
            missing.append(record)
        elif len(found) == 1 and exact_match(found[0], record):
            present.append(record)
        else:
            conflicting.append(record)
    if conflicting:
        raise RuntimeError("Existing conflicting DNS names; no changes made: " + ", ".join(r["name"] for r in conflicting))
    return missing, present

def sync(client, manifest):
    records = validate(manifest)
    zone = client.zone()
    missing, present = compare(client, zone, records)
    print(f"Cloudflare scoped zone confirmed: {ZONE}. {len(present)} present, {len(missing)} missing.")
    for r in present:
        print(f"Present: {r['type']} {r['name']}")
    for r in missing:
        print(f"Missing: {r['type']} {r['name']}")
    if not manifest["apply"]:
        print("Read-only plan; nothing written.")
        return
    if missing:
        client.add(zone, missing)
        print(f"Batch accepted: {len(missing)} additions, no updates/deletions.")
    remaining, confirmed = compare(client, zone, records)
    if remaining or len(confirmed) != len(records):
        raise RuntimeError("Post-write verification incomplete; check DNS before retrying.")
    print(f"Verified all {len(confirmed)} requested records via Cloudflare API.")

def main():
    p = argparse.ArgumentParser()
    p.add_argument("manifest", type=Path)
    p.add_argument("--validate-only", action="store_true")
    args = p.parse_args()
    manifest = json.loads(args.manifest.read_text())
    validate(manifest)
    if args.validate_only:
        print("Scoped manifest valid; no network calls.")
        return
    client = Cloudflare(os.environ.get("CLOUDFLARE_DNS_TOKEN"))
    sync(client, manifest)

if __name__ == "__main__":
    try:
        main()
    except (ValueError, TypeError, KeyError, RuntimeError) as error:
        raise SystemExit(str(error)) from None
