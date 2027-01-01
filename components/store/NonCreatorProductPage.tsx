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
    {product.slug==="custom-pet-photo-album" && <section className="mt-9 rounded-[28px] border border-[#eadfce] bg-white p-6 sm:p-8">
      <h2 className="text-2xl font-black">{ko?"사진 앨범에 담을 이야기를 준비하는 방법":"Preparing the story for a pet memory album"}</h2>
      <p className="mt-4 leading-8">{ko?"사진 6~12장과 짧은 추억의 문장을 바탕으로 한 마리의 반려동물을 위한 6~8페이지 디지털 PDF 앨범을 제작합니다. 아래는 가상의 7페이지 구성 예시로 실제 고객의 사진이나 사연이 아닙니다.":"The custom service builds a 6–8 page digital PDF album for one pet, based on 6–12 photographs and short personal memories. The following seven-page outline is fictional, not a real customer's story."}</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {(ko?[["1 · 표지","얼굴과 이름이 분명한 대표 사진을 한 장 고릅니다."],["2 · 첫 만남","처음 함께한 날, 사진 한 장과 기억을 설명하는 짧은 문장."],["3–4 · 일상","산책·놀이·휴식처럼 자주 떠올리는 두 순간을 사진으로 배치합니다."],["5 · 특별한 순간","가족과 함께한 날 또는 남겨두고 싶은 장소를 한 장면으로 기록합니다."],["6 · 기억 한 줄","아이의 특징이나 평소 좋아하던 것을 보호자 목소리로 남깁니다."],["7 · 마무리","대표 사진과 전하고 싶은 마지막 인사로 마칩니다."]]:[["1 · Cover","Select one clear portrait that identifies the pet."],["2 · First meeting","Use a photo and short memory of the first day together."],["3–4 · Everyday moments","Arrange two ordinary memories: walks, play or rest."],["5 · Special moment","Choose a meaningful place or family moment."],["6 · A line to remember","Describe a favorite habit or feature in the guardian’s own voice."],["7 · Closing","Finish with a signature photograph and personal message."]]).map(([label,body])=><article className="rounded-xl border border-[#eadfce] bg-[#fbf7f0] p-4" key={label}><h3 className="font-black">{label}</h3><p className="mt-2 text-sm leading-7">{body}</p></article>)}
      </div>
      <h3 className="mt-7 text-xl font-black">{ko?"사진 전달 전 체크리스트":"Photo-transfer checklist"}</h3>
      <ul className="mt-3 list-disc space-y-2 pl-6 leading-7">
        {(ko?["원본 파일을 준비하고 지나치게 어두운 사진이나 크게 확대된 캡처는 구분합니다.","보호자나 가족이 나온 사진은 공개 여부가 아니라 제작에 필요한 사용 동의를 먼저 확인합니다.","시안 확인 단계에서 사진 순서, 이름, 날짜, 문장과 사진 잘림 여부를 검토합니다.","인쇄물이 아니라 디지털 PDF이며, 실제 제공 범위는 상담을 거쳐 합의합니다."]:["Prepare original files and identify very dark photos or enlarged screenshots.","Confirm permission to use images showing guardians or family members; public release requires separate consent.","Review order, spelling, dates, wording and crops during the draft review.","Delivery is digital PDF, not printed; exact scope is agreed during consultation."]).map(t=><li key={t}>{t}</li>)}
      </ul>
    </section>}
    {guide?<aside className="mt-8 rounded-2xl border border-[#eadfce] bg-white p-5"><p className="font-black">{ko?"구매·상담 전에 읽어 보세요":"Read before purchasing or requesting a consultation"}</p><Link href={guide.href} className="mt-2 inline-block font-bold text-[#6f4e37] underline underline-offset-4">{guide.label} →</Link></aside>:null}
    <Link href={prefix+"/store/support"} className="mt-8 inline-block font-bold underline">{ko?"스토어 고객 지원":"Store support"}</Link>
  </div></main>;
}
