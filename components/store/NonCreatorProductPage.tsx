import Image from "next/image";
import Link from "next/link";
import { formatProductPrice, productImage, productPreview, type StoreLanguage, type StoreProduct } from "@/lib/store";
import { validatePaidAsset } from "@/lib/store/validate-paid-asset";
import { getPaymentReadiness } from "@/lib/store/readiness";
import { getStoreProductGuide, storeProductJsonLd } from "@/lib/storeDiscovery";
import TossCheckoutButton from "@/components/store/TossSandboxCheckoutButton";
import PayPalCheckout from "@/components/store/PayPalCheckout";
import { StorePreviewDownload, StoreView } from "@/components/store/StoreAnalytics";

export default async function NonCreatorProductPage({product,language}:{product:StoreProduct;language:StoreLanguage}) {
  const ko=language==="ko"; const prefix=ko?"/ko":"";
  const coverAspect = product.slug === "custom-pet-photo-album" ? "16 / 9" : product.slug === "pet-care-record-kit" ? "8 / 5" : "4 / 3";
  const custom=product.kind==="custom-service";const readiness=getPaymentReadiness();
  const image=productImage(product,language), preview=productPreview(product,language);
  const providerReady=ko?readiness.tossCheckout:Boolean(readiness.paypalMode);
  const checkout=!custom&&readiness.paidDownload&&providerReady&&await validatePaidAsset(product.id,language);
  const guide=getStoreProductGuide(product.slug,language);
  const liveCheckout=checkout&&(ko?readiness.tossLive:readiness.paypalMode==="live");
  const schema=storeProductJsonLd(product,language,image,liveCheckout);
  const status=custom?(ko?"상담 후 제작":"Consultation only"):ko?(checkout?(readiness.tossLive?"판매 중":"테스트 결제"):"출시 준비 중"):(checkout?(readiness.paypalMode==="live"?"Available":"PayPal test checkout"):"English edition — checkout coming soon");
  return <main className="bg-[#fbf7f0] px-6 py-14 text-[#2b2119]"><div className="mx-auto max-w-6xl">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}} />
    <nav aria-label={ko?"경로":"Breadcrumb"} className="flex flex-wrap items-center gap-2 text-sm font-bold text-[#6f4e37]"><Link href={ko?"/ko":"/en"}>{ko?"홈":"Home"}</Link><span aria-hidden="true">/</span><Link href={prefix+"/store"}>{ko?"스토어":"Store"}</Link><span aria-hidden="true">/</span><span aria-current="page">{product.name[language]}</span></nav>
    <StoreView slug={product.slug} language={language} price={ko?product.priceKrw:product.priceUsd} currency={ko?"KRW":"USD"}/>
    <section className="mt-8 grid gap-10 lg:grid-cols-2"><div className="relative w-full self-start overflow-hidden rounded-[24px] bg-white shadow" style={{aspectRatio:coverAspect}}><Image src={image} alt={ko?"상품 소개 이미지":"Product illustration"} fill sizes="(min-width:1024px) 48vw,100vw" className="object-contain p-3"/></div>
      <div><span className="rounded-full bg-[#e9dbc8] px-4 py-2 text-sm font-bold">{status}</span><h1 className="mt-6 text-5xl font-black">{product.name[language]}</h1><p className="mt-5 text-3xl font-black text-[#6f4e37]">{formatProductPrice(product,language)}</p><p className="mt-6 leading-8">{product.description[language]}</p>
      {custom?<><p className="mt-5 rounded-xl bg-white p-5">{ko?"상담 → 제작 범위·일정·금액 합의 → 개인정보와 사진 전달 방법 안내 → 별도 계약 및 결제 → 시안 검토 → 납품. 이 페이지에서는 사진이나 개인정보를 받지 않습니다.":"Consultation → agree scope and schedule → secure photo-transfer guidance → separate contract and payment → review and delivery. No photos or personal information are collected on this page."}</p><Link href={prefix+"/services#contact"} className="mt-6 inline-flex rounded-full bg-[#6f4e37] px-7 py-4 font-bold text-white">{ko?"맞춤 사진 앨범 문의":"Request consultation"}</Link></>:checkout?(ko?<TossCheckoutButton productSlug={product.slug} clientKey={process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY!} label={readiness.tossLive?"국내 결제하기":"국내 테스트 결제"} checkoutBasePath="/ko/store/checkout" language={language}/>:<div className="mt-6"><PayPalCheckout productSlug={product.slug} sandbox={readiness.paypalMode==="sandbox"}/></div>):<p className="mt-5 rounded-xl bg-white p-5">{ko?"비공개 전달과 결제 설정 검증이 완료되면 판매를 시작합니다. 현재 결제할 수 없습니다.":"The English edition is ready to preview. Checkout will open only after private file delivery and payment readiness are verified."}</p>}
      </div></section>
    <section className="mt-12 rounded-[28px] border border-[#eadfce] bg-white p-8"><h2 className="text-3xl font-black">{ko?(custom?"제작 안내":"포함 자료 및 미리보기"):(custom?"Service details":"Included files and preview")}</h2>
      {product.includedFiles.length?<ul className="mt-5 list-disc space-y-3 pl-6">{product.includedFiles.map(file=><li key={file[language]}>{file[language]}</li>)}</ul>:<p className="mt-5">{ko?"실제 구성과 미리보기는 공개 준비 중입니다.":"Actual contents and previews are in preparation."}</p>}
      {preview?<><p className="mt-5">{preview.label}</p>{preview.downloadHref?<StorePreviewDownload href={preview.downloadHref} slug={product.slug} language={language} className="mt-4 inline-block font-bold underline underline-offset-4">{ko?"무료 미리보기 PDF 열기":"Open free English PDF preview"}</StorePreviewDownload>:null}<div className="relative mt-4 aspect-[4/3] max-w-2xl"><Image src={preview.image} alt={preview.label} fill sizes="(min-width:1024px) 640px,100vw" className="object-contain"/></div></>:null}
      {product.usage?<p className="mt-6 rounded-2xl bg-[#fbf7f0] p-5 leading-7">{product.usage[language]}</p>:null}
      {!custom?<><p className="mt-6">{ko?"한국어 ZIP 디지털 콘텐츠이며 결제 후 구매 권한이 확인되면 비공개 다운로드로 제공합니다. 다운로드 전 상품 구성과 이용 범위, 환불정책을 확인하세요.":"English-language digital ZIP, delivered privately only after purchase verification. Review contents, permitted use and refund policy before purchasing."}</p><Link href={prefix+"/refund-policy"} className="mt-4 inline-block underline">{ko?"환불정책":"Refund policy"}</Link></>:null}
    </section>
    {guide?<aside className="mt-8 rounded-2xl border border-[#eadfce] bg-white p-5"><p className="font-black">{ko?"구매·상담 전에 읽어 보세요":"Read before purchasing or requesting a consultation"}</p><Link href={guide.href} className="mt-2 inline-block font-bold text-[#6f4e37] underline underline-offset-4">{guide.label} →</Link></aside>:null}
    <Link href={prefix+"/store/support"} className="mt-8 inline-block font-bold underline">{ko?"스토어 고객 지원":"Store support"}</Link>
  </div></main>;
}
