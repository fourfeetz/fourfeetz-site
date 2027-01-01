import MediaStudyPanel from "@/components/content/MediaStudyPanel";
import Image from "next/image";
import Link from "next/link";
import type { Short } from "@/data/shorts";
import { shorts } from "@/data/shorts";
import SyncedVideoPlayer from "@/components/SyncedVideoPlayer";
import { createVideoStructuredData } from "@/lib/videoStructuredData";

export default function ShortDetailPage({ short }: { short: Short }) {
  const relatedShorts = shorts.filter((item) => !item.koreanOnly && item.type === "episode");
  const videoSchema = short.poster && short.uploadDate
    ? createVideoStructuredData({
        canonicalPath: `/shorts/${short.slug}`,
        contentUrl: short.video,
        description: short.description,
        duration: short.duration,
        inLanguage: short.spokenLanguage === "No dialogue" ? "zxx" : "en",
        name: short.title,
        thumbnailUrl: short.poster,
        uploadDate: short.uploadDate,
      })
    : null;

  return (
    <main>
      {videoSchema ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema).replace(/</g, "\\u003c") }} /> : null}
      <section className="mx-auto grid max-w-7xl gap-7 px-6 py-6 md:grid-cols-[1.2fr_0.8fr] md:items-center md:py-10">
        <div className="order-2">
          {short.badge ? (
            <span className="inline-flex rounded-full bg-[#6f4e37] px-4 py-2 text-xs font-black tracking-[0.18em] text-white shadow-lg shadow-[#6f4e37]/15">
              {short.badge}
            </span>
          ) : null}
          <p className={`${short.badge ? "mt-6" : ""} text-sm font-black uppercase tracking-[0.35em] text-[#a67c52]`}>
            {short.category}{short.episode ? ` · ${short.episode}` : ""}
          </p>
          <h1 className="mt-4 text-5xl font-black leading-tight tracking-tight text-[#2b2119] md:text-7xl">{short.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#76685d]">{short.description}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href="#watch" className="rounded-full bg-[#6f4e37] px-6 py-3 font-black text-white shadow-lg shadow-[#6f4e37]/20 transition hover:bg-[#573b29]">Watch Short</a>
            {short.originalFilmHref ? (
              <Link href={short.originalFilmHref} className="rounded-full border border-[#6f4e37]/40 bg-white px-6 py-3 font-black text-[#6f4e37] transition hover:border-[#6f4e37] hover:text-[#2b2119]">
                Watch the Full Film
              </Link>
            ) : null}
            {short.characterHref ? (
              <Link href={short.characterHref} className="rounded-full border border-[#6f4e37]/40 bg-white px-6 py-3 font-black text-[#6f4e37] transition hover:border-[#6f4e37] hover:text-[#2b2119]">
                Meet {short.characters?.[0] ?? "the Character"}
              </Link>
            ) : null}
            {short.characterLinks?.map((character) => (
              <Link key={character.href} href={character.href} className="rounded-full border border-[#6f4e37]/40 bg-white px-6 py-3 font-black text-[#6f4e37] transition hover:border-[#6f4e37] hover:text-[#2b2119]">
                Meet {character.name}
              </Link>
            ))}
            {short.music ? (
              <Link href={short.music.href} className="rounded-full border border-[#6f4e37]/40 bg-white px-6 py-3 font-black text-[#6f4e37] transition hover:border-[#6f4e37] hover:text-[#2b2119]">
                Listen to {short.music.title}
              </Link>
            ) : null}
            {short.insight ? (
              <Link href={short.insight.href} className="rounded-full border border-[#6f4e37]/40 bg-white px-6 py-3 font-black text-[#6f4e37] transition hover:border-[#6f4e37] hover:text-[#2b2119]">
                {short.insight.title}
              </Link>
            ) : null}
            <span className="rounded-full border border-[#dfcfbd] bg-white px-5 py-3 font-black text-[#6f4e37]">{short.duration}</span>
          </div>
        </div>

        <div id="watch" className="order-1 mx-auto w-full max-w-md scroll-mt-24 overflow-hidden rounded-[32px] border border-[#eadfce] bg-black shadow-2xl shadow-[#6f4e37]/15">
          <SyncedVideoPlayer src={short.video} poster={short.poster} audioSrc={short.soundtrack} label={`Play ${short.title}`} className="aspect-[9/16] h-auto max-h-[76svh] w-full object-contain" />
        </div>
      </section>

      <MediaStudyPanel slug={short.slug} kind="video" language="en" title={short.title}
        figures={[...(short.gallery?.map(f => ({src:f.src,alt:f.alt,caption:f.caption})) ?? []), ...(!short.gallery?.length && short.poster ? [{src:short.poster,alt:short.title}] : []), ...(short.endFrame ? [{src:short.endFrame,alt:short.title + " final frame"}] : [])]}
        reference={short.insight ? {href:short.insight.href,label:"Read the related production record"} : undefined} />

      {short.affiliate ? (
        <section className="px-6 pb-20">
          <div className="mx-auto max-w-7xl rounded-[32px] border border-[#d9c09f] bg-[#6f4e37] p-7 text-white shadow-xl shadow-[#6f4e37]/15 md:flex md:items-center md:justify-between md:gap-10 md:p-10">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.28em] text-[#ead3b5]">Affiliate Partner</p>
              <h2 className="mt-3 text-3xl font-black md:text-4xl">Try {short.affiliate.provider}</h2>
              <p className="mt-4 text-lg font-bold text-[#fff8ef]">Get {short.affiliate.offer}</p>
              <p className="mt-3 text-sm leading-6 text-[#eadfd2]">Affiliate disclosure: FourFeetz may receive a referral benefit if you sign up through this link. Offer terms may change; confirm them at sign-up.</p>
            </div>
            <div className="mt-7 shrink-0 md:mt-0 md:text-right">
              <p className="text-sm font-bold text-[#ead3b5]">Coupon code</p>
              <p className="mt-1 text-3xl font-black tracking-[0.12em]">{short.affiliate.code}</p>
              <a href={short.affiliate.href} target="_blank" rel="sponsored noreferrer" className="mt-5 inline-flex rounded-full bg-white px-6 py-3 font-black text-[#6f4e37] transition hover:bg-[#fff4e8]">Open Protoface Studio →</a>
            </div>
          </div>
        </section>
      ) : null}

      <section className="border-y border-[#eadfce] bg-white px-6 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <article className="rounded-[32px] border border-[#eadfce] bg-[#fffaf4] p-7 shadow-sm md:p-9">
            <p className="text-sm font-black uppercase tracking-[0.32em] text-[#a67c52]">About the Short</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#2b2119] md:text-4xl">Description</h2>
            <p className="mt-5 text-lg leading-8 text-[#76685d]">{short.description}</p>
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#eadfce] pt-7">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.22em] text-[#a67c52]">Duration</p>
                <p className="mt-3 text-xl font-black text-[#2b2119]">{short.duration}</p>
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-[0.22em] text-[#a67c52]">Category</p>
                <p className="mt-3 text-xl font-black text-[#2b2119]">{short.category}</p>
              </div>
            </div>
            {short.tools.length ? (
              <div className="mt-8 border-t border-[#eadfce] pt-7">
                <p className="text-xs font-black uppercase tracking-[0.22em] text-[#a67c52]">Tools Used</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {short.tools.map((tool) => (
                    <span key={tool} className="rounded-full bg-[#f2e8dc] px-4 py-2 text-sm font-bold text-[#6f4e37]">{tool}</span>
                  ))}
                </div>
              </div>
            ) : null}
          </article>

          <article className="rounded-[32px] border border-[#eadfce] bg-[#fffdf8] p-7 shadow-sm md:p-9">
            <p className="text-sm font-black uppercase tracking-[0.32em] text-[#a67c52]">Making Story</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#2b2119] md:text-4xl">Production Notes</h2>
            <div className="mt-7 space-y-4">
              {short.productionNotes.map((note) => (
                <div key={note.label} className="rounded-2xl border border-[#eadfce] bg-white p-5">
                  <p className="text-xs font-black uppercase tracking-[0.22em] text-[#a67c52]">{note.label}</p>
                  <p className="mt-3 leading-7 text-[#5f5248]">{note.value}</p>
                </div>
              ))}
            </div>
            {short.endFrame ? (
              <figure className="mx-auto mt-7 max-w-xs overflow-hidden rounded-[28px] border border-[#eadfce] bg-white p-3 shadow-sm">
                <div className="relative aspect-[9/16] overflow-hidden rounded-[20px] bg-[#f6ebdd]">
                  <Image src={short.endFrame} alt={`${short.title} final frame`} fill sizes="320px" className="object-cover" />
                </div>
                <figcaption className="px-2 pb-1 pt-4 text-sm font-bold text-[#6f4e37]">Final frame</figcaption>
              </figure>
            ) : null}
          </article>
          {short.gallery?.length ? (
            <article id="story-frames" className="scroll-mt-24 rounded-[32px] border border-[#eadfce] bg-[#fffaf4] p-7 shadow-sm md:p-9 lg:col-span-2">
              <p className="text-sm font-black uppercase tracking-[0.32em] text-[#a67c52]">Behind the Scenes</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-[#2b2119] md:text-4xl">Story Frames</h2>
              <div className="mt-7 grid gap-6 sm:grid-cols-2">
                {short.gallery.map((image) => (
                  <figure key={image.src} className="overflow-hidden rounded-[28px] border border-[#eadfce] bg-white p-3 shadow-sm">
                    <div className="relative aspect-[9/16] overflow-hidden rounded-[20px] bg-[#f6ebdd]">
                      <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                    </div>
                    <figcaption className="px-2 pb-1 pt-4 leading-7 text-[#6f4e37]">{image.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </article>
          ) : null}
        </div>
      </section>

      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-black uppercase tracking-[0.35em] text-[#a67c52]">Continue Watching</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight text-[#2b2119] md:text-6xl">Related Shorts</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedShorts.map((related) => (
              <Link
                key={related.slug}
                href={`/shorts/${related.slug}`}
                aria-label={`View ${related.title}`}
                aria-current={related.slug === short.slug ? "page" : undefined}
                className="group overflow-hidden rounded-[28px] border border-[#eadfce] bg-white shadow-sm transition duration-200 hover:-translate-y-[3px] hover:shadow-xl hover:shadow-[#6f4e37]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6f4e37] focus-visible:ring-offset-2"
              >
                <div className="overflow-hidden bg-black">
                  {related.poster ? (
                    <div className="relative aspect-[9/16] w-full">
                      <Image src={related.poster} alt={`${related.title} poster`} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className={`${related.slug === "haru-luna-quiet-rainy-evening" || related.slug === "cozy-retriever-kitten-sleep-short" ? "object-contain" : "object-cover"} transition-transform duration-200 group-hover:scale-[1.015]`} />
                    </div>
                  ) : (
                    <div className="aspect-[9/16] w-full bg-[#2b2119]" aria-hidden="true" />
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-black uppercase tracking-[0.2em] text-[#a67c52]">{related.episode}</p>
                    <p className="text-xs font-black text-[#6f4e37]">{related.duration}</p>
                  </div>
                  <h3 className="mt-3 text-2xl font-black tracking-tight text-[#2b2119]">{related.title}</h3>
                  <p className="mt-3 line-clamp-3 leading-7 text-[#76685d]">{related.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
