import { auth, isAdminEmail } from "@/auth";
import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/blog/security";
import { getBlogDatabaseUrl } from "@/lib/blog/database";
import { episodes, writeEpisode, type Cut } from "@/lib/petMind";
import Upload from "./Upload";
export const dynamic = "force-dynamic";
async function save(form: FormData) {
  "use server";
  await requireAdmin();
  const val = (key: string) => String(form.get(key) ?? "").trim();
  const fail = (): never => redirect("/admin/pet-mind?error=1");
  const id = Number(val("id"));
  if (!Number.isInteger(id) || id < 1 || id > 99999) fail();
  const existing = (await episodes()).find((e) => e.id === id);
  if (Boolean(existing) !== (val("editing") === "yes")) fail();
  if (val("action") === "delete") {
    if (!existing || val("confirm") !== "on") fail();
    await writeEpisode(id, null);
  } else {
    function cut(lang: "ko" | "en"): Cut {
      const title = val(lang + "Title"),
        description = val(lang + "Description"),
        url = val(lang + "URL"),
        image = val(lang + "Image");
      if (
        !title ||
        !description ||
        title.length > 120 ||
        description.length > 500 ||
        image.length > 1024 ||
        !(
          (image === "/pet-mind/" + lang + id + ".webp" && id <= 5) ||
          /^https:\/\/[\w-]+\.public\.blob\.vercel-storage\.com\//.test(image)
        )
      )
        fail();
      let video = "";
      if (url) {
        let u: URL;
        try {
          u = new URL(url);
        } catch {
          return fail();
        }
        if (
          ![
            "youtube.com",
            "www.youtube.com",
            "m.youtube.com",
            "youtu.be",
          ].includes(u.hostname)
        )
          fail();
        video =
          (u.hostname === "youtu.be"
            ? u.pathname.slice(1)
            : u.searchParams.get("v") ||
              u.pathname.match(/^\/(?:shorts|embed)\/([^/]+)/)?.[1]) || "";
        if (!/^[A-Za-z0-9_-]{11}$/.test(video)) fail();
      } else if (lang !== "en" || id < 3 || id > 5) fail();
      return { title, description, video, image };
    }
    await writeEpisode(id, {
      id,
      animal: val("animal") === "cat" ? "cat" : "dog",
      published: val("published") === "on",
      ko: cut("ko"),
      en: cut("en"),
    });
  }
  redirect("/admin/pet-mind?saved=1");
}
export default async function Admin({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string }>;
}) {
  if (!isAdminEmail((await auth())?.user?.email)) redirect("/admin/login");
  const items = await episodes(),
    q = await searchParams,
    ready = !!getBlogDatabaseUrl();
  return (
    <main className="mx-auto max-w-5xl px-5 py-12">
      <Link href="/admin/insights">← 인사이트 관리</Link>
      <h1 className="my-6 text-3xl font-black">멍냥마음 관리</h1>
      {!ready && <p>BLOG_DATABASE_URL 연결 후 저장할 수 있습니다.</p>}
      {q.error && (
        <p role="alert">
          회차 중복, 제목, 설명, 썸네일, 유튜브 주소 또는 삭제 확인을 점검해
          주세요.
        </p>
      )}
      {q.saved && <p role="status">변경 사항을 저장했습니다.</p>}
      {[undefined, ...items].map((e) => (
        <details key={e?.id ?? 0} className="my-4 rounded-xl bg-white p-5">
          <summary className="cursor-pointer font-bold">
            {e
              ? "EP." +
                e.id +
                " · " +
                e.ko.title +
                (e.published ? " · 공개" : " · 비공개")
              : "+ 에피소드 추가"}
          </summary>
          <form action={save}>
            <fieldset
              disabled={!ready}
              className="mt-6 space-y-5 [&_input]:rounded-lg [&_input]:border [&_input]:p-2"
            >
              <input type="hidden" name="editing" value={e ? "yes" : "no"} />
              <label>
                회차{" "}
                <input
                  name="id"
                  type="number"
                  min={1}
                  max={99999}
                  required
                  readOnly={!!e}
                  defaultValue={e?.id ?? (items[0]?.id ?? 0) + 1}
                />
              </label>
              <select
                name="animal"
                aria-label="동물"
                defaultValue={e?.animal}
                className="mx-3"
              >
                <option value="dog">강아지</option>
                <option value="cat">고양이</option>
              </select>
              <label>
                <input
                  type="checkbox"
                  name="published"
                  defaultChecked={e?.published}
                />{" "}
                공개
              </label>
              <div className="grid gap-6 md:grid-cols-2">
                {(["ko", "en"] as const).map((l) => (
                  <div key={l} className="grid gap-3">
                    <strong>{l === "ko" ? "한글" : "영문"}</strong>
                    <label>
                      제목
                      <input
                        className="w-full"
                        required
                        name={l + "Title"}
                        defaultValue={e?.[l].title}
                        maxLength={120}
                      />
                    </label>
                    <label>
                      설명
                      <textarea
                        className="w-full rounded-lg border p-2"
                        name={l + "Description"}
                        required
                        defaultValue={e?.[l].description}
                        maxLength={500}
                      />
                    </label>
                    <label>
                      YouTube URL
                      <input
                        className="w-full"
                        type="url"
                        name={l + "URL"}
                        defaultValue={
                          e?.[l].video ? "https://youtu.be/" + e[l].video : ""
                        }
                        placeholder={
                          l === "en" && e && [3, 4, 5].includes(e.id)
                            ? "비우면 기존 MP4 재생"
                            : "https://youtu.be/..."
                        }
                      />
                    </label>
                    <Upload name={l + "Image"} initial={e?.[l].image || ""} />
                  </div>
                ))}
              </div>
              <button
                name="action"
                value="save"
                className="rounded-full bg-[#553720] px-5 py-2 text-white"
              >
                저장
              </button>
              {e && (
                <>
                  <label className="mx-4">
                    <input type="checkbox" name="confirm" /> 삭제 확인
                  </label>
                  <button
                    name="action"
                    value="delete"
                    formNoValidate
                    className="text-red-700"
                  >
                    삭제
                  </button>
                </>
              )}
            </fieldset>
          </form>
        </details>
      ))}
    </main>
  );
}
