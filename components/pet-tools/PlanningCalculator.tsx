"use client";
import { useState } from "react";
import PetToolNextSteps from "./PetToolNextSteps";
import { monthlyKeys, planMonthlyCare, compareFoodPack, type MonthlyKey, type MonthlyInputs } from "@/lib/pet-tools/planning";
type Language = "ko" | "en";
type Kind = "budget" | "food";
const fieldClass = "mt-2 w-full rounded-xl border border-[#b8cabc] bg-white px-3 py-3 text-base text-[#263a31] focus-visible:outline-2 focus-visible:outline-[#286142]";
function NumberField({label,value,change,min=0,max=100000000,step="any"}:{label:string;value:string;change:(s:string)=>void;min?:number;max?:number;step?:string}) {
 return <label className="block text-sm font-bold text-[#344c40]">{label}<input className={fieldClass} type="number" inputMode="decimal" min={min} max={max} step={step} value={value} onChange={event=>change(event.target.value)} /></label>;
}
const toNumber=(s:string)=>s.trim()===""?NaN:Number(s);
function Result({label,value}:{label:string;value:string}){return <div className="rounded-2xl border border-[#cfddd1] bg-white p-4"><p className="text-sm font-bold text-[#52655a]">{label}</p><p className="mt-2 break-words text-2xl font-black text-[#17623d]">{value}</p></div>}
function Budget({language}:{language:Language}){
 const ko=language==="ko", currency=ko?"원":"USD";
 const labels:Record<MonthlyKey,string>=ko?{food:"사료",treats:"간식",supplies:"용품·소모품",grooming:"미용·돌봄",routineCare:"정기 진료·관리비",reserve:"비상 예비금",other:"기타"}:{food:"Food",treats:"Treats",supplies:"Supplies",grooming:"Grooming & care",routineCare:"Routine veterinary care",reserve:"Emergency reserve",other:"Other"};
 const amounts=ko?[50000,10000,10000,20000,15000,20000,5000]:[40,10,10,15,15,20,5];
 const defaults=()=>Object.fromEntries(monthlyKeys.map((key,i)=>[key,String(amounts[i])])) as Record<MonthlyKey,string>;
 const [values,setValues]=useState(defaults),[budget,setBudget]=useState(ko?"150000":"130");
 const money=(value:number)=>new Intl.NumberFormat(ko?"ko-KR":"en-US",{style:"currency",currency:ko?"KRW":"USD",maximumFractionDigits:ko?0:2}).format(value);
 let result:null|ReturnType<typeof planMonthlyCare>=null;
 try{result=planMonthlyCare(Object.fromEntries(monthlyKeys.map(k=>[k,toNumber(values[k])])) as MonthlyInputs,toNumber(budget))}catch{}
 return <div className="grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
  <section className="rounded-3xl border border-[#d1ded3] bg-white p-5 sm:p-7"><h2 className="text-2xl font-black">{ko?"월별 지출 입력":"Enter monthly costs"}</h2><p className="mt-2 text-sm text-[#52655a]">{ko?"실제 예상 지출을 입력하세요. 항목별 기본 입력값은 예시입니다.":"Enter your own expected costs. Defaults are illustrative only."}</p><div className="mt-5 grid gap-4 sm:grid-cols-2">{monthlyKeys.map(k=><NumberField key={k} label={labels[k]+" ("+currency+")"} value={values[k]} change={s=>setValues(v=>({...v,[k]:s}))}/>)}<NumberField label={(ko?"목표 월 예산":"Target monthly budget")+" ("+currency+")"} value={budget} change={setBudget}/></div><button type="button" onClick={()=>{setValues(defaults());setBudget(ko?"150000":"130")}} className="mt-5 rounded-xl border border-[#b8cabc] px-4 py-2 text-sm font-bold">{ko?"예시 값으로 초기화":"Reset examples"}</button></section>
  <section aria-live="polite" className="rounded-3xl bg-[#e9f3ea] p-5 sm:p-7"><h2 className="text-2xl font-black">{ko?"예상 지출 결과":"Estimated costs"}</h2>{result?<div className="mt-5 grid gap-3"><Result label={ko?"월 예상 총액":"Monthly total"} value={money(result.monthly)}/><Result label={ko?"연간 예상 총액":"Annual projection"} value={money(result.yearly)}/><Result label={result.remaining>=0?(ko?"예산 잔액":"Budget remaining"):(ko?"예산 초과액":"Over budget")} value={money(Math.abs(result.remaining))}/></div>:<p role="status" className="mt-5 text-sm font-bold text-red-700">{ko?"모든 항목에 0 이상의 유효한 금액을 입력해 주세요.":"Enter a valid nonnegative amount in every field."}</p>}<p className="mt-4 text-sm leading-7 text-[#52655a]">{ko?"연간 예상액은 매월 같은 금액을 쓰는 경우의 단순 추정입니다. 비정기 비용이나 실제 병원비는 달라질 수 있습니다.":"The annual projection assumes the same spending every month. Irregular costs and actual vet bills may vary."}</p></section>
  {result && <div className="lg:col-span-2"><PetToolNextSteps kind="budget" language={language} koreanShoppingAvailable/></div>}
 </div>
}
function Food({language}:{language:Language}){
 const ko=language==="ko", currency=ko?"원":"USD";
 const defaults=()=>[{price:ko?"30000":"30",kg:"3"},{price:ko?"20000":"20",kg:"2"}];
 const [packs,setPacks]=useState(defaults),[daily,setDaily]=useState("100");
 const money=(value:number)=>new Intl.NumberFormat(ko?"ko-KR":"en-US",{style:"currency",currency:ko?"KRW":"USD",maximumFractionDigits:ko?0:2}).format(value);
 const format=(value:number)=>new Intl.NumberFormat(ko?"ko-KR":"en-US",{maximumFractionDigits:1}).format(value);
 const results=packs.map(p=>{try{return compareFoodPack(toNumber(p.price),toNumber(p.kg),toNumber(daily))}catch{return null}});
 return <div className="rounded-3xl border border-[#d1ded3] bg-white p-5 sm:p-7">
  <div className="max-w-md"><NumberField label={ko?"현재 하루 급여량 (g)":"Current daily food amount (g)"} value={daily} change={setDaily} min={1} max={10000}/><p className="mt-2 text-sm leading-6 text-[#52655a]">{ko?"제품 안내나 수의사 지시에 따라 이미 정한 급여량만 입력하세요. 이 도구는 적정 급여량을 제안하지 않습니다.":"Use an amount you already determined from the product instructions or your vet. This tool does not recommend a feeding amount."}</p></div>
  <div className="mt-6 grid gap-5 md:grid-cols-2">{packs.map((p,i)=>{const r=results[i];return <section key={i} className="rounded-2xl border border-[#cfddd1] bg-[#f7faf8] p-4 sm:p-5"><h2 className="text-xl font-black">{ko?"상품":"Product"} {i===0?"A":"B"}</h2><div className="mt-4 grid gap-3 sm:grid-cols-2"><NumberField label={(ko?"실제 결제 팩 가격":"Final pack price")+" ("+currency+")"} value={p.price} change={s=>setPacks(v=>v.map((x,j)=>j===i?{...x,price:s}:x))}/><NumberField label={ko?"한 팩 중량 (kg)":"Pack weight (kg)"} value={p.kg} change={s=>setPacks(v=>v.map((x,j)=>j===i?{...x,kg:s}:x))} min={0.01} max={1000}/></div><div aria-live="polite" className="mt-5 grid gap-3 sm:grid-cols-2">{r?<><Result label={ko?"1kg당 가격":"Price per kg"} value={money(r.unitPrice)}/><Result label={ko?"한 팩 예상 사용일":"Days per pack"} value={format(r.days)+(ko?"일":" days")}/><Result label={ko?"30일 소비 비용":"30-day consumption cost"} value={money(r.monthly)}/><Result label={ko?"30일 구매액":"30-day pack purchase"} value={money(r.purchase)+" · "+r.packs+(ko?"팩":" packs")}/></>:<p role="status" className="text-sm font-bold text-red-700">{ko?"가격, 중량, 급여량을 확인하세요.":"Check price, weight and daily amount."}</p>}</div></section>})}</div>
  {results[0]&&results[1]?<p aria-live="polite" className="mt-5 rounded-xl bg-[#e9f3ea] p-4 font-bold text-[#17623d]">{Math.abs(results[0].monthly-results[1].monthly)<0.005?(ko?"두 상품의 30일 소비 비용이 같습니다.":"Both products have the same 30-day consumption cost."):(ko?"30일 소비 비용 기준 ":"By 30-day consumption cost, product ")+(results[0].monthly<results[1].monthly?"A":"B")+(ko?"가 ":" costs ")+money(Math.abs(results[0].monthly-results[1].monthly))+(ko?" 더 저렴합니다.":" less.")}</p>:null}
  {results[0]&&results[1]&&<PetToolNextSteps kind="food" language={language}/>}
  <button type="button" onClick={()=>{setPacks(defaults());setDaily("100")}} className="mt-5 rounded-xl border border-[#b8cabc] px-4 py-2 text-sm font-bold">{ko?"예시 값으로 초기화":"Reset examples"}</button>
 </div>
}
export default function PlanningCalculator({language,kind}:{language:Language;kind:Kind}){return kind==="budget"?<Budget language={language}/>:<Food language={language}/>}
