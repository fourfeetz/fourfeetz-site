import PetMindShop from "@/components/PetMindShop";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { notes } from "@/lib/petMindNotes";
import { episodes } from "@/lib/petMind";
import { languageAlternates, englishLanguageAlternates } from "@/lib/localization";

export type StoryProps = { params: Promise<{ episode: string }> };
const list = cache(episodes);
const root = "/services/pet-mind";
const load = async (props: StoryProps, ko: boolean) => {
  const { episode } = await props.params;
  const all = (await list()).filter(e => e.published && notes[e.id - 1]);
  const item = all.find(e => "ep" + e.id === episode);
  if (!item) notFound();
  const lang: "ko" | "en" = ko ? "ko" : "en";
  const note = notes[item.id - 1];
  return { all, item, cut: item[lang], copy: note[lang], source: note.source, lang };
};

export async function storyMeta(props: StoryProps, ko: boolean) {
  const { item, cut, copy } = await load(props, ko);
  const en = root + "/ep" + item.id;
  const title = copy[0] + (ko ? " | 멍냥마음" : " | Pet Mind");
  const alternates = (ko ? languageAlternates : englishLanguageAlternates)(en, "/ko" + en);
  return { title: { absolute: title }, description: copy[1], alternates,
    openGraph: { title, type: "article", description: copy[1], url: alternates.canonical, images: [cut.image] } };
}

export async function Story({ props, ko }: { props: StoryProps; ko: boolean }) {
  const { all, item, cut, copy, source, lang } = await load(props, ko);
  const prefix = ko ? "/ko" : "";
  const home = prefix + root;
  const production = item.id === 4 ? "pet-mind-lulu-narration" : item.id === 5 ? "pet-mind-momo-english-edit" : null;
  return <main className="bg-[#fbf7f0] px-5 py-10 text-[#312219]">
    <article className="mx-auto max-w-5xl">
      <nav className="flex justify-between font-bold text-[#80411d] underline underline-offset-4">
        <Link href={home}>{ko ? "← 멍냥마음 전체 보기" : "← All Pet Mind stories"}</Link>
        <Link href={(ko ? "" : "/ko") + root + "/ep" + item.id}>{ko ? "English" : "한국어"}</Link>
      </nav>
      <header className="my-9">
        <p className="text-xs font-bold uppercase tracking-widest">FourFeetz Studios · Pet Mind · EP. 0{item.id}</p>
        <h1 className="mt-3 text-balance text-3xl font-black leading-tight md:text-5xl">{copy[0]}</h1>
      </header>
      <div className="grid gap-9 md:grid-cols-[minmax(240px,34%)_1fr]">
        <div>
          {cut.video ? <iframe className="mx-auto aspect-[9/16] w-full max-w-[360px] rounded-3xl bg-black" title={cut.title}
            src={"https://www.youtube-nocookie.com/embed/" + cut.video} allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
          : <Link href={home + "#ep" + item.id}>{ko ? "영상 보기" : "Play episode"}</Link>}
          {cut.video && <a className="mt-4 block text-center font-bold underline" href={"https://www.youtube.com/shorts/" + cut.video}>{ko ? "YouTube에서 보기" : "Watch on YouTube"}</a>}
        </div>
        <div className="space-y-6 text-lg leading-8">
          <p>{copy[1]}</p>
          <h2 className="text-2xl font-black">{copy[2]}</h2>
          <p>{copy[3]}</p>
          <section className="space-y-3 rounded-2xl bg-[#f4e8d9] p-6">
            <h2 className="font-black">{ko ? "제작 노트 · AI 영상" : "Studio notes · AI filmmaking"}</h2>
            <p>{copy[4]}</p>
            {production && <Link className="block font-bold underline" href={prefix + "/insights/" + production}>{ko ? "편집 과정 자세히 보기 →" : "Read the editing notes →"}</Link>}
          </section>
          <p className="text-sm">{ko ? "행동 해설 참고 자료" : "Behavior reference"} · <a className="underline" href={source[1]}>{source[0]}</a></p>
        </div>
      </div>
      {ko && <PetMindShop />}
      <nav className="mt-12 grid gap-3 border-t border-[#dbc5af] py-8 sm:grid-cols-2">
        {all.filter(e => e.id !== item.id).map(e => <Link key={e.id} className="rounded-xl bg-white px-5 py-4 font-bold hover:underline" href={home + "/ep" + e.id}>0{e.id} · {e[lang].title} →</Link>)}
      </nav>
    </article>
  </main>;
}
