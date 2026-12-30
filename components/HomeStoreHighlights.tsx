import Image from "next/image";
import Link from "next/link";
import { formatProductPrice, getStoreProduct, productImage, productPreview, type StoreLanguage } from "@/lib/store";
import { featuredStoreProducts, getStoreProductGuide } from "@/lib/storeDiscovery";
import { StorePreviewDownload } from "@/components/store/StoreAnalytics";

export default function HomeStoreHighlights({language}:{language:StoreLanguage}) {
  const ko=language==="ko", prefix=ko?"/ko":"";
  return <section aria-labelledby="home-store-highlights" className="border-b border-[#eadfce] bg-[#fffaf4] px-6 py-10 md:py-12"><div className="mx-auto max-w-7xl">
    <div className="flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-black uppercase tracking-[.22em] text-[#a67c52]">FourFeetz Store</p><h2 id="home-store-highlights" className="mt-2 text-3xl font-black text-[#2b2119] md:text-4xl">{ko?"반려생활과 업체를 위한 디지털 자료":"Practical resources for pets and businesses"}</h2><p className="mt-2 text-sm leading-6 text-[#76685d]">{ko?"인쇄용 돌봄 기록, 편집형 업체 서식, 맞춤 디지털 사진 앨범을 미리 확인해 보세요.":"Preview practical care forms, business templates and a made-to-order digital photo album."}</p></div><Link href={prefix+"/store"} className="font-bold text-[#6f4e37] underline underline-offset-4">{ko?"스토어 전체 보기 →":"View all store products →"}</Link></div>
    <div className="mt-6 grid gap-4 md:grid-cols-3">
      {featuredStoreProducts.map(({slug})=>{const product=getStoreProduct(slug);if(!product)return null;const preview=productPreview(product,language),guide=getStoreProductGuide(slug,language), detail=prefix+"/store/"+slug;return <article key={slug} className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#eadfce] bg-white shadow-sm">
        <Link href={detail} className="relative block aspect-[16/9] overflow-hidden bg-[#f8f5f1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6f4e37]"><Image src={productImage(product,language)} alt={product.name[language]} fill sizes="(min-width:1024px) 31vw, (min-width:768px) 33vw, 100vw" className="object-contain p-2"/></Link>
        <div className="flex flex-1 flex-col p-5"><div className="flex flex-wrap items-center gap-2"><span className="rounded-full bg-[#f2e8dc] px-3 py-1 text-xs font-bold text-[#6f4e37]">{product.kind==="custom-service"?(ko?"상담 후 제작":"Consultation only"):product.level[language]}</span><span className="font-black text-[#2b2119]">{formatProductPrice(product,language)}</span></div>
        <h3 className="mt-3 text-xl font-black text-[#2b2119]"><Link href={detail} className="hover:underline">{product.name[language]}</Link></h3><p className="mt-2 flex-1 text-sm leading-6 text-[#76685d]">{product.shortDescription[language]}</p>
        <Link href={detail} className="mt-4 inline-flex min-h-10 items-center justify-center rounded-full bg-[#6f4e37] px-4 py-2.5 text-sm font-bold text-white">{product.kind==="custom-service"?(ko?"제작 상담 안내":"Consultation details"):(ko?"상품 구성 보기":"View product details")}</Link>
        <div className="mt-3 grid gap-2 text-sm font-bold text-[#6f4e37]">{preview?.downloadHref?<StorePreviewDownload href={preview.downloadHref} slug={slug} language={language} className="underline underline-offset-4">{ko?"무료 PDF 미리보기":"Free PDF preview"}</StorePreviewDownload>:null}{guide?<Link href={guide.href} className="underline underline-offset-4">{guide.label}</Link>:null}</div></div>
      </article>})}
    </div>
  </div></section>
}
