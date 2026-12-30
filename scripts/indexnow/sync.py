"""Notify IndexNow of changes to the public production sitemap and deployed routes."""
import argparse
import datetime as dt
import hashlib
import json
import re
import subprocess
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import urlsplit
from urllib.request import Request, build_opener, HTTPRedirectHandler
from xml.etree import ElementTree as ET

ORIGIN = "https://fourfeetz.com"
HOST = "fourfeetz.com"
KEY = "46e05a62e673b68ccb60affc90f32d9f"
KEY_URL = f"{ORIGIN}/{KEY}.txt"
ENDPOINT = "https://api.indexnow.org/indexnow"
NS = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
BASELINE_SHA = "59f295c461ab120633eee9ef55ca8a3e6740fc9e"
INITIAL = {ORIGIN + prefix + "/store" + suffix for prefix in ("", "/ko") for suffix in ("", "/pet-business-content-kit", "/pet-care-record-kit", "/custom-pet-photo-album")}
INITIAL.update({ORIGIN + "/ko", ORIGIN + "/en"})

class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *_args, **_kwargs):
        return None

def request(url, payload=None):
    data = json.dumps(payload).encode() if payload is not None else None
    req = Request(url, data=data, headers={"User-Agent": "FourFeetz-IndexNow/1.0", "Content-Type": "application/json; charset=utf-8"} if data is not None else {"User-Agent": "FourFeetz-IndexNow/1.0"})
    try:
        with build_opener(NoRedirect).open(req, timeout=15) as response:
            return response.status, response.headers, response.read(3_000_001)
    except HTTPError as error:
        return error.code, error.headers, error.read(1000)

def allowed(url):
    parts = urlsplit(url)
    path = parts.path.removeprefix("/ko")
    return (parts.scheme == "https" and parts.netloc == HOST and not parts.query and not parts.fragment
            and parts.path.startswith("/") and not re.match(r"^/(?:admin|api|checkout|auth|downloads)(?:/|$)", path))

def parse_sitemap(xml):
    root = ET.fromstring(xml)
    if root.tag != NS + "urlset":
        raise ValueError("Expected a production URL sitemap")
    result = {}
    for element in root.findall(NS + "url"):
        url = element.findtext(NS + "loc")
        if not url or not allowed(url):
            continue
        result[url] = {"hash": hashlib.sha256(ET.tostring(element, encoding="utf-8")).hexdigest(),
                       "lastmod": element.findtext(NS + "lastmod") or ""}
    return result

def route_candidates(paths, urls):
    """Map directly edited pages and small shared content families to sitemap routes."""
    matches = set()
    for path in paths:
        if path.startswith("app/") and re.search(r"/page\.(?:tsx?|jsx?)$", path):
            parts = [p for p in path.split("/")[1:-1] if not p.startswith("(")]
            pattern = "^/" + "/".join("[^/]+" if p.startswith("[") else re.escape(p) for p in parts) + "$"
            for url in urls:
                if re.match(pattern, urlsplit(url).path):
                    matches.add(url)
            if not parts:
                matches.update({ORIGIN + "/ko", ORIGIN + "/en"} & urls)
        # Changes to shared catalog/service data can affect the corresponding detail pages.
        for file, prefixes in {
            "lib/store.ts": ("/store", "/ko/store"),
            "lib/petMind.ts": ("/services/pet-mind", "/ko/services/pet-mind"),
            "lib/petMindNotes.ts": ("/services/pet-mind", "/ko/services/pet-mind"),
            "lib/petBusinessServices.ts": ("/services", "/ko/services"),
        }.items():
            if path == file:
                matches.update(u for u in urls if any(urlsplit(u).path == p or urlsplit(u).path.startswith(p + "/") for p in prefixes))
        # Insight metadata changes are captured by sitemap hashes. Also notify landing pages.
        if path.startswith(("lib/insights", "lib/koreanMemorialInsights", "content/insights")):
            matches.update({ORIGIN + "/insights", ORIGIN + "/ko/insights"} & urls)
    return matches

def changed_files(previous, current):
    if not current or current == previous:
        return []
    if not all(re.fullmatch(r"[a-f0-9]{40}", sha) for sha in (previous, current)):
        raise ValueError("Invalid deployment revision")
    result = subprocess.run(["git", "diff", "--name-only", previous, current, "--"], capture_output=True, text=True)
    if result.returncode:
        raise RuntimeError("Cannot compare the last successful deployment; retry after checking Git history")
    return result.stdout.splitlines()

def select_changes(old, new, paths, now):
    if old is None:
        # No cache: bootstrap without resubmitting the entire historic site.
        cutoff = (now - dt.timedelta(days=2)).date().isoformat()
        selected = {url for url, entry in new.items() if entry["lastmod"][:10] >= cutoff}
        if now.date() <= dt.date(2027, 1, 1):
            selected |= INITIAL & new.keys()
        removed = set()
    else:
        selected = {url for url, value in new.items() if url not in old or old[url] != value}
        removed = old.keys() - new.keys()
        if len(removed) > max(15, len(old) // 4):
            raise ValueError("Unexpectedly large sitemap deletion; refusing to submit")
    return sorted((selected | route_candidates(paths, set(new))) | removed)

class SeoHead(HTMLParser):
    def __init__(self):
        super().__init__()
        self.canonical = None
        self.noindex = False
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "link" and "canonical" in (attrs.get("rel") or "").lower().split():
            self.canonical = attrs.get("href")
        if tag == "meta" and (attrs.get("name") or "").lower() in ("robots", "bingbot"):
            self.noindex |= any(x in re.split(r"[ ,]+", (attrs.get("content") or "").lower()) for x in ("noindex", "none"))

def verify(url, current):
    status, headers, body = request(url)
    if status in (401, 403, 408, 429, 500, 502, 503, 504):
        raise RuntimeError(f"Temporary HTTP {status}: {url}")
    if url not in current:
        # Only send removed URLs whose deletion/redirect or noindex is confirmed.
        if status in (301, 302, 307, 308, 404, 410):
            return url
    if status != 200 or "text/html" not in (headers.get("Content-Type") or ""):
        print(f"Skipped non-HTML/HTTP {status}: {url}")
        return None
    parser = SeoHead()
    parser.feed(body.decode("utf-8", errors="replace"))
    noindex = parser.noindex or bool(re.search(r"\b(?:noindex|none)\b", headers.get("X-Robots-Tag", ""), re.I))
    if url not in current:
        return url if noindex or (parser.canonical and parser.canonical != url) else None
    if noindex or (parser.canonical and parser.canonical != url):
        print(f"Skipped non-indexable/canonical mismatch: {url}")
        return None
    return url

def main():
    p = argparse.ArgumentParser()
    p.add_argument("--state", type=Path, required=True)
    p.add_argument("--deployment-sha", default="")
    p.add_argument("--sitemap-file", type=Path)
    p.add_argument("--dry-run", action="store_true")
    args = p.parse_args()
    prior = json.loads(args.state.read_text()) if args.state.exists() else {}
    if args.sitemap_file:
        if not args.dry_run:
            p.error("--sitemap-file requires --dry-run")
        body = args.sitemap_file.read_bytes()
    else:
        status, _, body = request(ORIGIN + "/sitemap.xml")
        if status != 200 or len(body) > 3_000_000:
            raise RuntimeError(f"Invalid live sitemap response: {status}")
    current = parse_sitemap(body)
    if len(current) < 50:
        raise RuntimeError("Incomplete production sitemap; refusing to submit")
    paths = changed_files(prior.get("deployed_sha") or BASELINE_SHA, args.deployment_sha)
    urls = select_changes(prior.get("urls"), current, paths, dt.datetime.now(dt.timezone.utc))
    print(f"Public sitemap: {len(current)} URLs. Change candidates: {len(urls)}.")
    if args.dry_run:
        print("\n".join(urls))
        return
    status, _, key = request(KEY_URL)
    if status != 200 or key.decode().strip() != KEY:
        raise RuntimeError("Public IndexNow key is not active on production; no submission made")
    with ThreadPoolExecutor(max_workers=4) as pool:
        accepted = [url for url in pool.map(lambda u: verify(u, current), urls) if url]
    if accepted:
        status, _, response = request(ENDPOINT, {"host": HOST, "key": KEY, "keyLocation": KEY_URL, "urlList": accepted})
        print(f"IndexNow HTTP {status}: submitted {len(accepted)} public URLs")
        if status not in (200, 202):
            raise RuntimeError(f"IndexNow rejected submission HTTP {status}: {response[:200]!r}")
    else:
        print("No eligible changed URLs; no submission needed.")
    args.state.parent.mkdir(parents=True, exist_ok=True)
    args.state.write_text(json.dumps({"urls": current, "deployed_sha": args.deployment_sha or prior.get("deployed_sha") or BASELINE_SHA}, sort_keys=True))

if __name__ == "__main__":
    main()
