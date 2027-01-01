import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Clock, FileCheck, MessageCircle } from "lucide-react";
import { customServiceJsonLd, customStoreServices, servicePath, servicePrice, type CustomStoreService } from "@/lib/customStoreServices";
import type { StoreLanguage } from "@/lib/store";
import CustomServiceInquiryForm from "@/components/store/CustomServiceInquiryForm";
import { StoreView } from "@/components/store/StoreAnalytics";

const primary="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#6751dc] px-6 py-3 font-black text-white transition hover:bg-[#513ac1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7656ee] focus-visible:ring-offset-2";
const outline="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#7656ee]/30 bg-white px-6 py-3 font-black text-[#5137c8] hover:border-[#7656ee] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7656ee] focus-visible:ring-offset-2";

export function CustomServiceCards({language}: {language: StoreLanguage}) {
  const ko=language==="ko";
  return <>
    {customStoreServices.map(service=><article key={service.slug} className="group overflow-hidden rounded-[30px] border border-[#e2e7f3] bg-white shadow-lg">
      <div className="relative aspect-[16/10] overflow-hidden bg-[#fffdf8]"><Image src={service.cover[language]} alt={service.name[language]} fill sizes="(min-width: 1024px) 46vw, 100vw" className="object-contain p-3"/></div>
      <div className="p-7">
        <span className="mb-3 inline-block rounded-full bg-[#4e62c9] px-4 py-2 text-sm font-black text-white">{ko?"맞춤 제작 서비스":"Made-to-order service"}</span>
        <div className="flex flex-wrap items-center justify-between gap-3"><span className="rounded-full bg-[#f7e9df] px-4 py-2 text-xs font-black text-[#a4441d]">{ko?"상담 후 제작":"Consultation first"}</span><span className="text-2xl font-black">{ko?servicePrice(service.packages[0].priceKrw,language)+"~":"From "+servicePrice(service.packages[0].priceKrw,language)}</span></div>
        <h4 className="mt-5 break-keep text-3xl font-black">{service.name[language]}</h4>
        <p className="mt-4 leading-7 text-[#65749a]">{service.summary[language]}</p>
        <ul className="mt-5 grid gap-3">{service.highlights.map(feature=><li key={feature[language]} className="flex items-center gap-2 text-sm font-bold"><Check size={15} className="shrink-0"/>{feature[language]}</li>)}</ul>
        <Link href={servicePath(service.slug,language)} className={outline+" mt-7"}>{ko?"서비스 상세 보기":"View service"}<ArrowRight size={18}/></Link>
      </div>
    </article>)}
  </>;
}

export default function CustomServicePage({service,language}:{service:CustomStoreService;language:StoreLanguage}) {
  const ko=language==="ko";
  const prefix=ko?"/ko":"";
  const startPrice=servicePrice(service.packages[0].priceKrw,language);
  return <main className="bg-[#fbf7f0] text-[#0c2259]">
    <StoreView slug={service.slug} language={language} price={service.packages[0].priceKrw} currency="KRW"/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(customServiceJsonLd(service,language)).replace(/</g,"\\u003c")}}/>
    <section className="border-b border-[#eadfce] px-5 py-12 sm:px-8 lg:py-16"><div className="mx-auto max-w-6xl">
      <nav aria-label={ko?"경로":"Breadcrumb"} className="flex flex-wrap items-center gap-2 text-sm font-bold text-[#5137c8]"><Link href={ko?"/ko":"/en"}>{ko?"홈":"Home"}</Link><span aria-hidden="true">/</span><Link href={prefix+"/store#category-custom"}>{ko?"스토어 · 맞춤제작":"Store · Custom services"}</Link><span aria-hidden="true">/</span><span aria-current="page">{service.name[language]}</span></nav>
      <div className="mt-8 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="overflow-hidden rounded-[30px] bg-white p-3 shadow-xl"><Image src={service.cover[language]} alt={service.name[language]} width={652} height={488} priority sizes="(min-width: 1024px) 48vw, 100vw" className="h-auto w-full rounded-[20px] object-contain"/></div>
        <div>
          <span className="inline-flex rounded-full bg-[#e8e2ff] px-4 py-2 text-sm font-black text-[#6244dc]">{ko?"상담 후 제작":"Consultation first"}</span>
          <h1 className="mt-5 break-keep text-4xl font-black leading-tight tracking-tight sm:text-5xl">{service.name[language]}</h1>
          <p className="mt-5 text-3xl font-black text-[#5137c8]">{ko?startPrice+"~":"From "+startPrice}</p>
          <p className="mt-4 break-keep text-lg leading-8 text-[#445b8d]">{service.description[language]}</p>
          <p className="mt-5 text-sm leading-7 text-[#445b8d]"><strong>{ko?"추천 대상: ":"Ideal for: "}</strong>{service.audience[language]}</p>
          <ul className="mt-6 space-y-3 text-sm font-bold">{service.highlights.map(item=><li key={item[language]} className="flex gap-2"><Check size={18} className="shrink-0 text-[#6751dc]"/>{item[language]}</li>)}</ul>
          <div className="mt-8 flex flex-wrap gap-3"><a href="#consultation" className={primary}><MessageCircle size={18}/>{ko?"맞춤 제작 상담하기":"Request a consultation"}</a><a href="#packages" className={outline}>{ko?"가격 비교":"Compare packages"}</a></div>
        </div>
      </div>
    </div></section>

    <section id="packages" className="scroll-mt-28 bg-white px-5 py-14 sm:px-8 lg:py-20"><div className="mx-auto max-w-6xl">
      <header className="text-center"><p className="text-sm font-black tracking-[0.24em] text-[#7656ee]">PACKAGES</p><h2 className="mt-3 text-4xl font-black">{ko?"필요한 작업 범위를 선택하세요":"Choose the scope you need"}</h2><p className="mt-4 break-keep text-[#65749a]">{ko?"모든 패키지에 경미한 수정 1회 포함 · 표시 가격은 원화 기준 · 상담 후 범위 확정":"One minor revision in every package · prices in KRW · scope confirmed by consultation"}</p></header>
      <div className="mt-10 grid gap-5 lg:grid-cols-3">{service.packages.map((pkg,i)=><article key={pkg.id} className={"flex flex-col rounded-[26px] border p-6 shadow-sm "+(i===1?"border-[#7656ee]/40 bg-[#f6f3ff]":"border-[#eadfce] bg-[#fffdf8]")}>
        <p className="text-sm font-black uppercase tracking-widest text-[#6751dc]">{pkg.id}</p><h3 className="mt-3 break-keep text-2xl font-black">{pkg.name[language]}</h3><p className="mt-4 whitespace-nowrap text-3xl font-black">{servicePrice(pkg.priceKrw,language)}</p>
        <p className="mt-4 font-bold">{pkg.scope[language]}</p><p className="mt-2 flex items-center gap-2 text-sm font-semibold text-[#445b8d]"><Clock size={16}/>{ko?`작업 ${pkg.days}일 · 경미한 수정 1회`:`${pkg.days} days · one minor revision`}</p>
        <ul className="mb-6 mt-5 space-y-3 text-[#445b8d]">{pkg.deliverables.map(item=><li key={item[language]} className="flex gap-3 leading-7"><Check size={17} className="mt-1 shrink-0 text-[#6751dc]"/>{item[language]}</li>)}</ul>
        <a href="#consultation" className={outline+" mt-auto"}>{ko?"상담하기":"Consult about this service"}<ArrowRight size={17}/></a>
      </article>)}</div>
      <p className="mt-6 break-keep text-center text-sm leading-7 text-[#65749a]">{ko?"작업 기간은 자료와 제작 범위, 결제가 확인된 뒤 기준입니다. 이 페이지에는 직접 결제 기능이 없으며 상담 후 계약·결제를 안내합니다.":"Turnaround is measured after scope, materials and agreed payment are confirmed. No direct checkout is available on this page; contract and payment details follow consultation."}</p>
    </div></section>

    <section className="px-5 py-14 sm:px-8"><div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
      <article className="rounded-[26px] border border-[#eadfce] bg-white p-7"><FileCheck className="text-[#7656ee]"/><h2 className="mt-4 text-2xl font-black">{ko?"작업 전 준비사항":"What to prepare"}</h2><ul className="mt-5 list-disc space-y-3 pl-5 leading-7 text-[#445b8d]">{service.preparation.map(item=><li key={item[language]}>{item[language]}</li>)}</ul></article>
      <article className="rounded-[26px] border border-[#eadfce] bg-white p-7"><h2 className="text-2xl font-black">{ko?"제공 범위와 유의사항":"Scope and exclusions"}</h2><ul className="mt-5 list-disc space-y-3 pl-5 leading-7 text-[#445b8d]">{service.boundaries.map(item=><li key={item[language]}>{item[language]}</li>)}</ul></article>
    </div><div className="mx-auto mt-8 max-w-6xl rounded-[26px] border border-[#eadfce] bg-white p-7"><h2 className="text-2xl font-black">{ko?"제작 과정":"Production process"}</h2><ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{(ko?["문의·작업 가능 범위 확인","계약·결제 및 자료 전달","제작·시안과 결과물 검수","파일 납품·경미한 수정 1회"]:["Inquiry and scope check","Agreement, payment and secure file transfer","Production and review","Delivery and one minor revision"]).map((step,i)=><li key={step} className="rounded-2xl bg-[#f6f3ff] p-5 font-bold"><span className="block text-lg font-black text-[#6751dc]">0{i+1}</span><span className="mt-2 block break-keep">{step}</span></li>)}</ol></div></section>
    {ko&&<section className="border-y border-[#eadfce] bg-white px-5 py-14 sm:px-8"><div className="mx-auto max-w-6xl"><h2 className="text-3xl font-black">제작 구성 예시</h2><p className="mt-3 text-sm leading-7 text-[#65749a]">서비스 이해를 위한 가상 제작 예시이며 실제 고객 의뢰 사례가 아닙니다. 이미지 안의 가격은 위 가격표와 동일합니다.</p><div className="mx-auto mt-8 grid max-w-3xl gap-5">{service.examples.map((image,index)=><Image key={image} src={image} alt={`${service.name.ko} 가상 설명 예시 ${index+1}`} width={1304} height={image.includes("video-detail-01")?1880:image.includes("video-detail-02")?1930:image.includes("catalog-detail-01")?2050:image.includes("catalog-detail-02")?2080:image.includes("catalog-detail-03")?1740:image.includes("forms-detail-01")?1710:1900} sizes="(min-width: 768px) 768px, 100vw" className="h-auto w-full rounded-xl border border-[#eadfce] object-contain"/>)}</div></div></section>}
    {!ko&&<section className="border-y border-[#eadfce] bg-white px-5 py-12 sm:px-8"><div className="mx-auto max-w-6xl flex flex-col items-start gap-5 md:flex-row md:items-center"><Image src={service.cover.en} alt="Illustrative fictional service example" width={652} height={488} sizes="(min-width:768px) 350px, 100vw" className="h-auto w-full max-w-[350px] rounded-xl object-contain"/><div><h2 className="text-3xl font-black">Illustrative example</h2><p className="mt-3 max-w-2xl leading-7 text-[#65749a]">The image shows a fictional demonstration, not a real client order. Each customer's final deliverable depends on the supplied materials and confirmed package.</p></div></div></section>}
    <section id="consultation" className="scroll-mt-28 px-5 py-14 sm:px-8"><div className="mx-auto max-w-4xl rounded-[30px] border border-[#eadfce] bg-white p-6 sm:p-9">
      <h2 className="text-3xl font-black">{ko?"맞춤 제작 상담":"Request a consultation"}</h2><p className="mt-3 break-keep leading-7 text-[#65749a]">{ko?"패키지와 원하시는 작업을 알려주세요. 상담 후 자료 전달 방법과 계약·결제 절차를 안내합니다. 자료나 개인정보가 포함된 원본 문서는 문의란에 넣지 마세요.":"Tell us the package and work you need. We will explain secure file transfer, agreement and payment after consultation. Do not include private documents or sensitive information in this form."}</p>
      <div className="mt-7"><CustomServiceInquiryForm language={language} serviceName={service.name[language]} packageOptions={service.packages.map(pkg=>pkg.name[language]+" · "+servicePrice(pkg.priceKrw,language))}/></div>
      <Link href={prefix+"/refund-policy"} className="mt-6 inline-block text-sm font-bold underline underline-offset-4">{ko?"환불정책 보기":"Read refund policy"}</Link>
    </div></section>
    <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-8"><h2 className="text-2xl font-black">{ko?"다른 맞춤 제작 서비스":"Other custom services"}</h2><div className="mt-5 grid gap-4 sm:grid-cols-2">{customStoreServices.filter(item=>item.slug!==service.slug).map(item=><Link key={item.slug} href={servicePath(item.slug,language)} className="rounded-2xl border border-[#e2e7f3] bg-white p-5 font-bold"><span className="block">{item.name[language]}</span><span className="mt-2 block text-[#5137c8]">{ko?servicePrice(item.packages[0].priceKrw,language)+"~":"From "+servicePrice(item.packages[0].priceKrw,language)} →</span></Link>)}</div></section>
  </main>;
}
