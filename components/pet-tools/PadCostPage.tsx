import Link from "next/link";
import PadCalculator from "@/components/pet-tools/PadCalculator";
import type {Lang} from "@/lib/content/mediaStudies";

export default function PadCostPage({language}:{language:Lang}){
  const ko=language==="ko";const prefix=ko?"/ko":"";
  return <main className="bg-[#fbf7f0] text-[#263a31]">
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
      <Link href={prefix+"/tools"} className="text-sm font-bold text-[#286142] hover:underline">{ko?"← 무료 도구":"← Free tools"}</Link>
      <p className="mt-6 text-xs font-black tracking-[.2em] text-[#286142]">FOURFEETZ · PET CARE TOOLS</p>
      <h1 className="mt-3 break-keep text-4xl font-black tracking-tight sm:text-5xl">{ko?"배변패드 장당 비용 비교 계산기":"Dog training pad cost comparison"}</h1>
      <p className="mt-4 max-w-3xl text-base leading-8 text-[#52655a]">{ko?"팩 가격만 비교하면 매수와 배송비 때문에 실제 비용을 놓치기 쉽습니다. 두 상품의 가격·매수·배송비·할인을 직접 입력하고 한 장당 비용과 사용 기간의 구입액을 계산해 보세요. 로그인 없이 브라우저에서 계산합니다.":"Pack price alone can hide differences in quantity and shipping. Enter two products' prices, counts, shipping and discounts to compare cost per pad and expected purchases over your chosen period. No login is required."}</p>
      <div className="mt-7"><PadCalculator language={language}/></div>
      <section className="mt-10 rounded-3xl border border-[#dfded4] bg-white p-6 sm:p-8">
        <h2 className="text-2xl font-black">{ko?"비교 공식과 예시":"Formula and worked example"}</h2>
        <p className="mt-3 leading-7 text-[#52655a]">{ko?"장당 비용 = (상품 가격 + 배송비 − 할인) ÷ 매수. 예를 들어 A가 50매 12,000원 + 배송비 3,000원이라면 300원/매, B가 100매 22,000원에 무료배송이면 220원/매입니다.":"Cost per pad = (pack price + shipping − discount) ÷ pad count. For example, A at $12 for 50 pads plus $3 shipping costs $0.30 per pad; B at $22 for 100 pads with free shipping costs $0.22."}</p>
        <figure className="mt-6 rounded-2xl border border-[#d9dedb] bg-[#f7faf8] p-4 sm:p-6" aria-label={ko?"가상 비교 예시의 장당 가격":"Illustrative unit price comparison"}>
          <div className="flex items-center justify-between gap-2 text-sm font-bold"><span>A · 50 {ko?"매":"pads"}</span><span>{ko?"₩300/매":"$0.30/pad"}</span></div><div aria-hidden="true" className="mt-2 h-5 w-full rounded-lg bg-[#9cb6a7]"/>
          <div className="mt-5 flex items-center justify-between gap-2 text-sm font-bold"><span>B · 100 {ko?"매":"pads"}</span><span>{ko?"₩220/매":"$0.22/pad"}</span></div><div aria-hidden="true" className="mt-2 h-5 w-[73.333%] rounded-lg bg-[#408e64]"/>
          <figcaption className="mt-4 text-sm leading-7 text-[#52655a]">{ko?"위 막대는 실제 판매 상품이 아닌 가상 입력값입니다. 하루 3매를 30일 사용한다면 90매가 필요하므로 A는 2팩(30,000원), B는 1팩(22,000원)을 구매하고 각각 10매가 남습니다. 소비한 매수의 비용과 결제할 실제 금액을 구분하는 이유입니다.":"These bars illustrate sample inputs, not actual listings. At 3 pads per day for 30 days, 90 pads are needed. A requires 2 packs ($30) and B one pack ($22); both leave 10 pads. This is why consumed cost differs from cash outlay."}</figcaption>
        </figure>
        <h3 className="mt-7 text-xl font-black">{ko?"가격만으로 고르지 않기":"Do not choose by price alone"}</h3>
        <ul className="mt-4 space-y-3 text-sm leading-7 text-[#52655a]">
          {(ko?["같은 사용 공간과 패드 크기를 비교합니다. 50×40cm와 76×60cm는 같은 한 장이라도 사용 목적이 다릅니다.","흡수량이나 두께는 제조사가 제시한 조건과 직접 확인한 사용량을 구분하세요. 낮은 장당 가격이 실제 교체 횟수 감소를 보장하지 않습니다.","한 팩당 배송비가 아니라 총 주문 기준 배송비라면 해당 비용을 실제 구매 조건에 맞게 배분해 입력하세요.","패드가 찢어지거나 씹고 삼키는 행동이 있으면 접근을 제한하고, 제품의 안전 안내를 확인하세요."]:["Compare pads suitable for the same toilet area. A small and large pad are not interchangeable merely because both count as one.","Distinguish manufacturer specifications from observed usage. A low unit price does not guarantee fewer changes.","If shipping is charged per order rather than pack, allocate it according to the actual basket conditions.","Keep torn pads away from animals that chew or swallow materials and follow product safety instructions."]).map(t=><li key={t} className="border-b border-[#e8e9e4] pb-3 last:border-0">{t}</li>)}
        </ul>
      </section>
      <section className="mt-8 rounded-3xl bg-[#e9f3ea] p-6 sm:p-8">
        <h2 className="text-2xl font-black">{ko?"실제 상품을 비교하며 사용해 보세요":"Use with actual product listings"}</h2>
        <p className="mt-3 leading-7 text-[#52655a]">{ko?"포피츠 추천 용품 페이지의 제품 상세에서 최신 가격과 옵션을 확인한 뒤 위 계산기에 직접 넣어 보세요. 이는 판매사가 공개한 가격·구성의 비교 방법이며 특정 제품의 직접 사용 후기나 의학적 권고가 아닙니다.":"Check each retailer's current price and options in FourFeetz Pet Picks before entering them. This is a price comparison method, not a hands-on product review or a medical recommendation."}</p>
        <Link href={prefix+"/store/pet-picks"} className="mt-5 inline-flex rounded-xl bg-[#17623d] px-5 py-3 font-bold text-white">{ko?"추천 용품과 구매 전 확인사항 보기":"View pet supplies and buying checks"} →</Link>
      </section>
    </div>
  </main>;
}
