"use client";
import {useState} from "react";
import PetToolNextSteps from "./PetToolNextSteps";
import {calculatePadCost, type Pack} from "@/lib/pet-tools/padCost";
import type {Lang} from "@/lib/content/mediaStudies";

type TextPack = Record<keyof Pack,string>;
const DEFAULTS = {
  krw:{a:{price:"12000",shipping:"3000",discount:"0",count:"50"},b:{price:"22000",shipping:"0",discount:"0",count:"100"}},
  usd:{a:{price:"12",shipping:"3",discount:"0",count:"50"},b:{price:"22",shipping:"0",discount:"0",count:"100"}},
};
function parsePack(pack:TextPack): Pack | null{
  if(Object.values(pack).some(s=>s.trim()===""))return null;
  return {price:Number(pack.price),shipping:Number(pack.shipping),discount:Number(pack.discount),count:Number(pack.count)};
}

export default function PadCalculator({language}:{language:Lang}){
  const ko=language==="ko";
  const [currency,setCurrency]=useState<"krw"|"usd">(ko?"krw":"usd");
  const [a,setA]=useState<TextPack>(DEFAULTS[ko?"krw":"usd"].a);
  const [b,setB]=useState<TextPack>(DEFAULTS[ko?"krw":"usd"].b);
  const [daily,setDaily]=useState("3");const [days,setDays]=useState("30");
  const pa=parsePack(a),pb=parsePack(b);
  const ra=pa&&daily.trim()&&days.trim()?calculatePadCost(pa,Number(daily),Number(days)):null;
  const rb=pb&&daily.trim()&&days.trim()?calculatePadCost(pb,Number(daily),Number(days)):null;
  const money=(n:number)=>new Intl.NumberFormat(ko?"ko-KR":"en-US",{style:"currency",currency:currency.toUpperCase(),maximumFractionDigits:currency==="krw"?1:2}).format(n);
  const reset=(c:"krw"|"usd")=>{setCurrency(c);setA(DEFAULTS[c].a);setB(DEFAULTS[c].b);setDaily("3");setDays("30")};
  const fields=[["price",ko?"상품 가격":"Pack price"],["shipping",ko?"팩당 배송비":"Shipping per pack"],["discount",ko?"팩당 할인":"Discount per pack"],["count",ko?"팩당 매수":"Pads per pack"]] as const;
  return <div className="rounded-3xl border border-[#d9dedb] bg-white p-5 sm:p-8">
    <div className="flex flex-wrap items-center justify-between gap-3"><p className="text-xs font-black text-[#356451]">{ko?"입력값은 예시이며 실제 판매가가 아닙니다.":"Sample inputs are illustrative, not live prices."}</p><label className="text-sm font-bold">{ko?"통화":"Currency"} <select value={currency} onChange={e=>reset(e.target.value as "krw"|"usd")} className="ml-2 rounded-lg border border-[#bbb] bg-white px-3 py-2 text-[#213e30]"><option value="krw">KRW</option><option value="usd">USD</option></select></label></div>
    <div className="mt-5 grid gap-4 sm:grid-cols-2">
      {[["a",a,setA],["b",b,setB]].map(([id,pack,setter])=>{
        const x=pack as TextPack;const update=setter as (v:TextPack)=>void;
        return <fieldset className="rounded-2xl border border-[#d9dedb] bg-[#f7faf8] p-4" key={id as string}>
          <legend className="px-2 text-lg font-black text-[#213e30]">{ko?"비교 상품":"Product"} {(id as string).toUpperCase()}</legend>
          {fields.map(([key,label])=><label key={key} className="mt-3 block text-sm font-bold text-[#355044]">{label}
            <input aria-label={(id as string).toUpperCase()+" "+label} type="number" step={key==="count"?"1":"any"} min={key==="count"?"1":"0"} value={x[key]} onChange={e=>update({...x,[key]:e.target.value})} className="mt-1 block w-full rounded-xl border border-[#c9d5cc] bg-white px-3 py-3 text-base text-[#213e30]" />
          </label>)}
        </fieldset>
      })}
    </div>
    <div className="mt-5 grid gap-4 sm:grid-cols-2">
      <label className="text-sm font-bold text-[#355044]">{ko?"하루 사용 매수":"Pads used per day"}<input type="number" min="0" max="100" step="0.1" value={daily} onChange={e=>setDaily(e.target.value)} className="mt-1 block w-full rounded-xl border border-[#c9d5cc] px-3 py-3 text-base" /></label>
      <label className="text-sm font-bold text-[#355044]">{ko?"비교 기간(일)":"Comparison days"}<input type="number" min="1" max="366" step="1" value={days} onChange={e=>setDays(e.target.value)} className="mt-1 block w-full rounded-xl border border-[#c9d5cc] px-3 py-3 text-base" /></label>
    </div>
    <div aria-live="polite" className="mt-6">
      {ra&&rb ? <><p className="rounded-xl bg-[#e5f4e9] p-4 font-bold text-[#213e30]">{ko?`필요 매수: ${ra.needed}매 · `:`Pads needed: ${ra.needed} · `}{ra.unit===rb.unit?(ko?"장당 가격이 같습니다.":"Same cost per pad."):(ko?`상품 ${ra.unit<rb.unit?"A":"B"}의 장당 가격이 낮습니다.`:`Product ${ra.unit<rb.unit?"A":"B"} has the lower unit cost.`)}</p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-[#d9dedb]"><table className="w-full min-w-[290px] text-left text-sm"><thead className="bg-[#f0f5f1]"><tr><th scope="col" className="p-3">{ko?"비교 항목":"Metric"}</th><th scope="col" className="p-3">A</th><th scope="col" className="p-3">B</th></tr></thead><tbody>{[
          [ko?"장당 실질 비용":"Cost per pad",money(ra.unit),money(rb.unit)],
          [ko?"기간 중 소비 비용":"Consumed cost",money(ra.consumption),money(rb.consumption)],
          [ko?"새로 구매할 팩 수":"Packs to buy",String(ra.packages),String(rb.packages)],
          [ko?"실제 구매 예상액":"Cash outlay",money(ra.purchase),money(rb.purchase)],
          [ko?"남는 매수":"Leftover pads",String(ra.leftover),String(rb.leftover)],
        ].map(([label,x,y])=><tr key={label} className="border-t border-[#e2e9e3]"><th scope="row" className="p-3 font-semibold">{label}</th><td className="p-3">{x}</td><td className="p-3">{y}</td></tr>)}</tbody></table></div>
        <p className="mt-3 text-xs leading-6 text-[#51675b]">{ko?"기존 재고가 없고 팩마다 동일한 배송비·할인 조건을 적용한다고 가정한 계산입니다. 묶음 주문 할인, 무료배송 조건은 실제 주문 화면을 확인하세요.":"Assumes no existing stock and the same shipping and discount per pack. Check actual basket discounts and free-shipping conditions."}</p></>:<p className="rounded-xl bg-[#fdf0df] p-4 text-sm text-[#643a24]">{ko?"빈 칸 없이 올바른 숫자를 입력하세요. 총액은 음수가 될 수 없으며 매수·일수는 양의 정수여야 합니다.":"Enter valid numbers in all fields. Total cost cannot be negative; counts and days must be positive integers."}</p>}
    </div>
    {ra&&rb && <PetToolNextSteps kind="pad" language={language} koreanShoppingAvailable={currency==="krw"}/>}
    <button type="button" onClick={()=>reset(currency)} className="mt-5 rounded-xl border border-[#92b6a0] px-5 py-3 text-sm font-bold text-[#2c6044]">{ko?"예시값 초기화":"Reset sample inputs"}</button>
  </div>;
}
