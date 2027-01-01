"use client";

import { useState } from "react";
import DecisionWorksheet from "@/components/pet-life/DecisionWorksheet";
import {funeralWeightFee} from "@/lib/pet-life/decisionCosts";

type Lang = "ko" | "en";
type LocalText = [string, string];
type Facility = {
  id: string; n: string; en: string; region: string; addr: string; phone: string;
  hot: boolean; late: boolean; consult?: LocalText; hour: string; permit: string;
  source: string; priceSource: string; price: number; scope: LocalText;
  tax: "included" | "excluded" | "unknown"; inclusion: LocalText; extra: LocalText;
  pickup: LocalText | null; memorial: LocalText; mem: boolean; individual: boolean;
};
const facilities: Facility[] = [
  {
    "id": "fp-gimpo",
    "n": "포포즈 김포점",
    "en": "Four Paws Gimpo",
    "region": "경기",
    "addr": "경기도 김포시 월곶면 애기봉로 262",
    "phone": "1588-2888",
    "hot": true,
    "late": true,
    "hour": "24시간 / 24 hours; appointment",
    "permit": "",
    "source": "https://magazine.fourpaws.co.kr/stores/",
    "priceSource": "https://magazine.fourpaws.co.kr/blog/pet-funeral-home-cost/",
    "price": 300000,
    "scope": [
      "일반 반려동물 10kg 이하",
      "Regular pets ≤10 kg"
    ],
    "tax": "included",
    "inclusion": [
      "개별 화장, 단독 추모, 염습, 기본 유골함",
      "Individual cremation, private farewell, preparation, standard urn"
    ],
    "extra": [
      "10kg 초과 시 kg당 1만원, 추가 용품 별도",
      "Over 10 kg: ₩10,000/kg; optional goods extra"
    ],
    "pickup": [
      "예약 시 지원 지역 편도 운구 무료, 조건 문의",
      "Free one-way transport in eligible areas by reservation; check terms"
    ],
    "memorial": [
      "추모 시설·서비스 지점별 문의",
      "Ask the branch about memorial services"
    ],
    "mem": true,
    "individual": true
  },
  {
    "id": "fp-gimhae",
    "n": "포포즈 김해점",
    "en": "Four Paws Gimhae",
    "region": "경남",
    "addr": "경남 김해시 한림면 안하로 102",
    "phone": "1588-2888",
    "hot": true,
    "late": false,
    "hour": "08:00–24:00 (last booking 22:00)",
    "permit": "",
    "source": "https://www.fourpaws.co.kr/service/store/gimhae",
    "priceSource": "https://magazine.fourpaws.co.kr/blog/pet-funeral-home-cost/",
    "price": 300000,
    "scope": [
      "일반 반려동물 10kg 이하",
      "Regular pets ≤10 kg"
    ],
    "tax": "included",
    "inclusion": [
      "개별 화장, 단독 추모, 염습, 기본 유골함",
      "Individual cremation, private farewell, preparation, standard urn"
    ],
    "extra": [
      "10kg 초과 시 kg당 1만원, 추가 용품 별도",
      "Over 10 kg: ₩10,000/kg; optional goods extra"
    ],
    "pickup": [
      "예약 시 지원 지역 편도 운구 무료, 조건 문의",
      "Free one-way transport in eligible areas by reservation; check terms"
    ],
    "memorial": [
      "추모 시설·서비스 지점별 문의",
      "Ask the branch about memorial services"
    ],
    "mem": true,
    "individual": true
  },
  {
    "id": "fp-busan",
    "n": "포포즈 부산점",
    "en": "Four Paws Busan",
    "region": "부산",
    "addr": "부산 기장군 장안읍 기장대로 1561-68",
    "phone": "1588-2888",
    "hot": true,
    "late": false,
    "hour": "08:00–24:00 (last booking 22:00)",
    "permit": "제3400000-038-2014-0001호",
    "source": "https://magazine.fourpaws.co.kr/stores/busan/",
    "priceSource": "https://magazine.fourpaws.co.kr/blog/pet-funeral-home-cost/",
    "price": 300000,
    "scope": [
      "일반 반려동물 10kg 이하",
      "Regular pets ≤10 kg"
    ],
    "tax": "included",
    "inclusion": [
      "개별 화장, 단독 추모, 염습, 기본 유골함",
      "Individual cremation, private farewell, preparation, standard urn"
    ],
    "extra": [
      "10kg 초과 시 kg당 1만원, 추가 용품 별도",
      "Over 10 kg: ₩10,000/kg; optional goods extra"
    ],
    "pickup": [
      "예약 시 지원 지역 편도 운구 무료, 조건 문의",
      "Free one-way transport in eligible areas by reservation; check terms"
    ],
    "memorial": [
      "추모 시설·서비스 지점별 문의",
      "Ask the branch about memorial services"
    ],
    "mem": true,
    "individual": true
  },
  {
    "id": "21-gwangju",
    "n": "21그램 경기광주점",
    "en": "21Gram Gyeonggi Gwangju",
    "region": "경기",
    "addr": "경기도 광주시 매자리길 185-35",
    "phone": "1688-1240",
    "hot": false,
    "late": false,
    "consult": [
      "매일 05:00–24:00",
      "Daily 05:00–24:00"
    ],
    "hour": "09:00–21:00",
    "permit": "",
    "source": "https://21gram.co.kr/244",
    "priceSource": "https://www.21gram.co.kr/pricing",
    "price": 350000,
    "scope": [
      "15kg 미만 기본 장례",
      "Basic funeral <15 kg"
    ],
    "tax": "included",
    "inclusion": [
      "개별 화장, 단독 추모, 염습, 유골함, 보자기",
      "Individual cremation, private farewell, preparation, urn, wrapping"
    ],
    "extra": [
      "15kg 이상 65만원, 용품 크기 변경 별도",
      "≥15 kg ₩650,000; size changes extra"
    ],
    "pickup": [
      "운구 가능 지역·비용 문의",
      "Transport area and cost by inquiry"
    ],
    "memorial": [
      "추모 보석·봉안당·수목장(지점 확인)",
      "Memorial jewelry, columbarium, tree burial (check branch)"
    ],
    "mem": true,
    "individual": true
  },
  {
    "id": "21-cheonan",
    "n": "21그램 천안아산점",
    "en": "21Gram Cheonan-Asan",
    "region": "충남",
    "addr": "충남 천안시 동남구 광풍로 1668",
    "phone": "1688-1240",
    "hot": false,
    "late": false,
    "consult": [
      "매일 05:00–24:00",
      "Daily 05:00–24:00"
    ],
    "hour": "09:00–19:00",
    "permit": "",
    "source": "https://21gram.co.kr/244",
    "priceSource": "https://www.21gram.co.kr/pricing",
    "price": 350000,
    "scope": [
      "15kg 미만 기본 장례",
      "Basic funeral <15 kg"
    ],
    "tax": "included",
    "inclusion": [
      "개별 화장, 단독 추모, 염습, 유골함, 보자기",
      "Individual cremation, private farewell, preparation, urn, wrapping"
    ],
    "extra": [
      "15kg 이상 65만원, 용품 크기 변경 별도",
      "≥15 kg ₩650,000; size changes extra"
    ],
    "pickup": null,
    "memorial": [
      "추모 보석·봉안당·수목장(지점 확인)",
      "Memorial jewelry, columbarium, tree burial (check branch)"
    ],
    "mem": true,
    "individual": true
  },
  {
    "id": "21-namyangju",
    "n": "21그램 남양주점",
    "en": "21Gram Namyangju",
    "region": "경기",
    "addr": "경기도 남양주시 화도읍 수레로964번길 86",
    "phone": "1688-1240",
    "hot": false,
    "late": false,
    "consult": [
      "매일 05:00–24:00",
      "Daily 05:00–24:00"
    ],
    "hour": "09:00–19:00",
    "permit": "",
    "source": "https://21gram.co.kr/244",
    "priceSource": "https://www.21gram.co.kr/pricing",
    "price": 350000,
    "scope": [
      "15kg 미만 기본 장례",
      "Basic funeral <15 kg"
    ],
    "tax": "included",
    "inclusion": [
      "개별 화장, 단독 추모, 염습, 유골함, 보자기",
      "Individual cremation, private farewell, preparation, urn, wrapping"
    ],
    "extra": [
      "15kg 이상 65만원, 용품 크기 변경 별도",
      "≥15 kg ₩650,000; size changes extra"
    ],
    "pickup": null,
    "memorial": [
      "추모 보석·봉안당·수목장(지점 확인)",
      "Memorial jewelry, columbarium, tree burial (check branch)"
    ],
    "mem": true,
    "individual": true
  },
  {
    "id": "petloss",
    "n": "펫로스케어 김해",
    "en": "Petloss Care Gimhae",
    "region": "경남",
    "addr": "경남 김해시 상동면 묵방로109번길 3",
    "phone": "1522-2253",
    "hot": true,
    "late": false,
    "hour": "예약 확인 / Confirm appointment",
    "permit": "",
    "source": "https://www.petlosscare.co.kr/",
    "priceSource": "https://www.petlosscare.co.kr/bbs/board.php?bo_table=yp_pet02&wr_id=1",
    "price": 250000,
    "scope": [
      "5kg 미만 안내 기준",
      "Posted threshold <5 kg"
    ],
    "tax": "excluded",
    "inclusion": [
      "염습, 추모, 개별 화장, 기본 유골함",
      "Preparation, farewell, individual cremation, basic urn"
    ],
    "extra": [
      "체중·추모 상품에 따라 추가 비용",
      "Weight and memorial options may cost extra"
    ],
    "pickup": [
      "경남권 운구 조건·비용 문의",
      "Ask about Gyeongnam transport"
    ],
    "memorial": [
      "오브제스톤, 봉안당 비용 문의",
      "Memorial stones and columbarium by inquiry"
    ],
    "mem": true,
    "individual": true
  },
  {
    "id": "lovepet",
    "n": "러브펫 대구",
    "en": "LovePet Daegu",
    "region": "대구",
    "addr": "대구 달서구 문화회관9길 71",
    "phone": "053-593-4900",
    "hot": true,
    "late": false,
    "hour": "09:00–20:00",
    "permit": "제3470000-030-2014-0001호",
    "source": "https://www.lovepet.kr/guide",
    "priceSource": "https://www.lovepet.kr/pricing",
    "price": 250000,
    "scope": [
      "5kg 미만 기본 화장",
      "Basic cremation <5 kg"
    ],
    "tax": "excluded",
    "inclusion": [
      "염습, 속수의, 개별 화장, 유골 확인",
      "Preparation, shroud, individual cremation, remains inspection"
    ],
    "extra": [
      "유골함 10만원 별도, 5kg 이상 체중별 차등",
      "Urn ₩100,000 extra; ≥5 kg weight tiers"
    ],
    "pickup": [
      "대구 운구 무료 안내, 예약 조건 문의",
      "Free Daegu transport advertised, confirm terms"
    ],
    "memorial": [
      "메모리얼스톤 선택 가능",
      "Memorial stone options"
    ],
    "mem": true,
    "individual": true
  },
  {
    "id": "jeju",
    "n": "어름비 별하늘 쉼터",
    "en": "Byeolhaneul Shelter Jeju",
    "region": "제주",
    "addr": "제주특별자치도 제주시 애월읍 어음리 1665-12",
    "phone": "064-799-5079",
    "hot": true,
    "late": false,
    "hour": "24h by reservation; same-day night booking by 18:00; holidays excluded",
    "permit": "제6510000-038-2026-0001호",
    "source": "https://www.byeolhaneulpet.com/service/cost/",
    "priceSource": "https://www.byeolhaneulpet.com/service/cost/",
    "price": 165000,
    "scope": [
      "5kg 미만 기본 화장(1kg 미만 11만원)",
      "Basic cremation <5 kg (under 1 kg ₩110,000)"
    ],
    "tax": "unknown",
    "inclusion": [
      "기본 화장 항목만",
      "Basic cremation only"
    ],
    "extra": [
      "유골함·염습 별도, 18시 이후 55,000원 추가",
      "Urn and preparation extra; after 18:00 ₩55,000 surcharge"
    ],
    "pickup": null,
    "memorial": [
      "봉안당·자연장·스톤, 품목별 별도 비용",
      "Columbarium, natural burial, stones; priced separately"
    ],
    "mem": true,
    "individual": false
  },
  {
    "id": "pureun",
    "n": "푸른솔 여수",
    "en": "Pureun Sol Yeosu",
    "region": "전남",
    "addr": "전남 여수시 조화길 31",
    "phone": "1566-7112",
    "hot": true,
    "late": false,
    "hour": "24h advertised; ceremony by appointment",
    "permit": "제4810000-038-2021-0001호",
    "source": "https://www.greenssol.com/",
    "priceSource": "https://www.greenssol.com/service",
    "price": 250000,
    "scope": [
      "5kg 이하 베이직 장례",
      "Basic funeral ≤5 kg"
    ],
    "tax": "excluded",
    "inclusion": [
      "개별 화장, 단독 추모, 염습, 유골함, 증명서, 액자",
      "Individual cremation, private farewell, preparation, urn, certificate, frame"
    ],
    "extra": [
      "개별 화장만 15만원(세금 별도), 선택 상품 추가",
      "Cremation-only ₩150,000 excl. VAT; options extra"
    ],
    "pickup": [
      "전용 차량 운구, 비용 문의",
      "Dedicated transport; ask for fees"
    ],
    "memorial": [
      "메모리얼스톤·봉안당·수목장",
      "Memorial stones, columbarium, tree burial"
    ],
    "mem": true,
    "individual": true
  }
];
const registry = "https://www.animal.go.kr/front/awtis/shop/salesList.do?menuNo=5000000023";
const regions: [string, string][] = [["서울","Seoul"],["부산","Busan"],["대구","Daegu"],["인천","Incheon"],["광주","Gwangju"],["대전","Daejeon"],["울산","Ulsan"],["세종","Sejong"],["경기","Gyeonggi"],["강원","Gangwon"],["충북","Chungbuk"],["충남","Chungnam"],["전북","Jeonbuk"],["전남","Jeonnam"],["경북","Gyeongbuk"],["경남","Gyeongnam"],["제주","Jeju"]];
const money = (value: number) => "₩" + value.toLocaleString("ko-KR");
const map = (value: string, ko: boolean) => ko ? "https://map.naver.com/p/search/" + encodeURIComponent(value) : "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(value);
const links = "inline-flex rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-teal-500";
const input = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus-visible:ring-2 focus-visible:ring-teal-500";
const card = "rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5";

export default function FuneralFinder({language}: {language: Lang}) {
  const ko = language === "ko";
  const t = (k: string, e: string) => ko ? k : e;
  const loc = (x: LocalText) => x[ko ? 0 : 1];
  const [region,setRegion]=useState("all");
  const [keyword,setKeyword]=useState("");
  const [filter,setFilter]=useState("all");
  const [selected,setSelected]=useState<string[]>([]);
  const [quotes,setQuotes]=useState<Record<string, string[]>>({});
 const [weight,setWeight]=useState("5");
 const weightValue=weight.trim()===""?NaN:Number(weight);
 const estimate=(f:Facility)=>funeralWeightFee(f.id,weightValue);
 const weightLabel=(f:Facility)=>{const e=estimate(f);return e===null?t("체중에 맞는 공개 금액 미확인 · 문의","No verified rate for this weight; inquire"):money(e)+" · "+(f.tax==="included"?t("부가세 포함","VAT included"):f.tax==="excluded"?t("부가세 별도","VAT excluded"):t("세금 확인 필요","Tax not stated"));};
  const name=(f: Facility)=>ko ? f.n : f.en;
  const tax=(f: Facility)=>f.tax==="included" ? t("부가세 포함","VAT included") : f.tax==="excluded" ? t("부가세 별도","VAT excluded") : t("부가세 확인 필요","VAT not stated");
  const consult=(f: Facility)=>f.consult?loc(f.consult):f.hot?t("24시간 상담 안내","24-hour consultation advertised"):t("시간 확인 필요","Confirm consultation hours");
  const hours=(f: Facility)=> {
    if(f.id==="fp-gimpo") return t("24시간 (예약 확인)","24 hours; confirm appointment");
    if(f.id==="fp-gimhae" || f.id==="fp-busan") return t("08:00–24:00 (예약 마감 22:00)","08:00–24:00 (last booking 22:00)");
    if(f.id==="petloss") return t("장례 시간은 예약 확인","Confirm ceremony time");
    if(f.id==="jeju") return t("24시간 예약제 안내, 당일 야간 장례는 18시 전 예약, 명절 연휴 휴무","24h by reservation; book same-day nights by 18:00; holiday closure");
    if(f.id==="pureun") return t("24시 운영 안내, 실제 화장 시간은 예약 확인","24-hour operation advertised; confirm ceremony time");
    return f.hour;
  };
  const visible = facilities.filter((f)=>{
    const haystack = [f.n,f.en,f.region,f.addr,regions.find(r=>r[0]===f.region)?.[1]??""].join(" ").toLowerCase();
    return (region==="all" || f.region===region) && haystack.includes(keyword.trim().toLowerCase()) &&
      (filter==="all" || (filter==="hot" && f.hot) || (filter==="night" && f.late) || (filter==="pickup" && !!f.pickup) || (filter==="memorial" && f.mem) || (filter==="individual" && f.individual));
  });
  const compare = facilities.filter(f=>selected.includes(f.id));
  const toggle=(id:string)=>setSelected(prev=>prev.includes(id)?prev.filter(x=>x!==id):prev.length<3?[...prev,id]:prev);
  const setQuote=(id:string,i:number,v:string)=>setQuotes(prev=>{const next=[...(prev[id]??["","","",""])];next[i]=v;return {...prev,[id]:next};});
  const quoteTotal=(id:string)=>{
    const vals=quotes[id]??["","","",""];
    if(vals[0]==="" || vals.some(v=>v!=="" && (!Number.isFinite(Number(v)) || Number(v)<0)))return null;
    return vals.reduce((sum,v)=>sum+Number(v||0),0);
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 text-slate-800 sm:px-6 sm:py-12">
      <header className="mb-8 rounded-3xl bg-slate-900 p-6 text-white sm:p-10">
        <p className="mb-2 text-sm font-semibold text-teal-200">FOURFEETZ · PET LIFE CENTER</p>
        <h1 className="text-3xl font-bold leading-tight sm:text-4xl">{t("반려동물 장례식장 찾기","Pet funeral and cremation finder")}</h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-200">{t("갑작스러운 이별에도 서두르지 않고 가까운 시설의 상담 시간, 장례 구성, 공개 비용을 확인해 보세요. 지역별 안내와 실제 견적 비교를 한 곳에서 제공합니다.","In a difficult moment, check local facilities, consultation hours, funeral inclusions and published costs. Find providers by region and compare confirmed quotes.")}</p>
        <p className="mt-3 text-xs text-slate-300">{t("업체 홈페이지 정보 확인일: 2027.01.01 · 실시간 예약 가능 여부는 제공하지 않습니다.","Provider pages checked 2027-01-01 · Live booking availability is not provided.")}</p>
      </header>
      <section aria-label={t("긴급 안내","Urgent guidance")} className="mb-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <h2 className="font-bold">{t("갑작스러운 이별이라면","In case of a sudden loss")}</h2>
          <p className="mt-2 text-sm leading-relaxed">{t("생명이 위급하거나 사망 여부가 확실하지 않으면 먼저 동물병원에 연락하세요. 사망이 확인되었다면 장례시설에 전화하여 안치, 운구 가능 여부와 당일 장례시간을 확인하세요.","If your pet may still be alive or death is unconfirmed, contact a veterinarian first. After death is confirmed, call a funeral facility to ask about temporary care, transport and ceremony timing.")}</p>
        </div>
        <div className="rounded-2xl border border-teal-200 bg-teal-50 p-5">
          <h2 className="font-bold">{t("전국 공식 인허가 조회","Official nationwide facility registry")}</h2>
          <p className="mt-2 text-sm leading-relaxed">{t("국가동물보호정보시스템에서 동물장묘업 선택 후 시·도, 시·군·구, 업체명으로 허가·영업 상태를 확인하세요. 영업 상태 및 시설 주소·화장시설 보유 여부를 별도로 확인하는 것이 좋습니다.","Select animal funeral business in the national animal protection registry, then search by province, district or provider name. Confirm current operating status, address and cremation facilities separately.")}</p>
          <a className={links+" mt-3"} href={registry} target="_blank" rel="noreferrer">{t("공식 인허가 조회 ↗","Open government registry ↗")}</a>
        </div>
      </section>
      <section className={card+" mb-7"} aria-label={t("시설 검색","Find facilities")}>
        <h2 className="text-xl font-bold">{t("내 지역의 시설 찾기","Find facilities in your area")}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <label className="block text-sm font-semibold">{t("지역","Province")}<select className={input+" mt-1"} value={region} onChange={e=>setRegion(e.target.value)}><option value="all">{t("전체 지역","All regions")}</option>{regions.map(r=><option key={r[0]} value={r[0]}>{ko?r[0]:r[1]}</option>)}</select></label>
          <label className="block text-sm font-semibold">{t("지역명·시설명","City or facility name")}<input className={input+" mt-1"} value={keyword} placeholder={t("예: 김해, 김포, 대구","e.g. Gimhae, Gimpo, Daegu")} onChange={e=>setKeyword(e.target.value)}/></label>
          <label className="block text-sm font-semibold">{t("서비스","Service")}<select className={input+" mt-1"} value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">{t("모든 서비스","All services")}</option><option value="hot">{t("24시간 전화 상담 안내","24-hour consultation advertised")}</option><option value="night">{t("24시간 장례 시간 명시","Explicit 24h ceremony hours")}</option><option value="pickup">{t("운구 서비스 안내","Transport offered")}</option><option value="individual">{t("개별 화장 안내","Individual cremation stated")}</option><option value="memorial">{t("추모 서비스 안내","Memorial services")}</option></select></label>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <a className={links} href={map([region==="all"?"":region,keyword.trim(),"반려동물 장례식장"].filter(Boolean).join(" "),ko)} target="_blank" rel="noreferrer">{t("지도에서 주변 시설 검색 ↗","Search nearby facilities on map ↗")}</a>
          <button className={links} type="button" onClick={()=>{setRegion("all");setKeyword("");setFilter("all");}}>{t("필터 초기화","Reset filters")}</button>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-slate-600">{t("거리 순·광고 순이 아닌 참고 목록입니다. 실제 거리와 이동 시간은 지도에서 확인하세요. 지역에 없는 업체는 공식 조회를 이용하세요.","This is a reference list, not ranked by distance or advertising. Check driving time on the map; use the official registry for other areas.")}</p>
      </section>
      <section className={card+" mb-6"}><p className="text-xs font-bold tracking-widest text-teal-800">FOURFEETZ · WEIGHT & COST</p><h2 className="mt-2 text-xl font-bold">{t("우리 아이 체중 기준 장례비 비교","Compare published funeral costs for your pet's weight")}</h2><label className="mt-3 block max-w-xs text-sm font-bold">{t("체중 (kg)","Weight (kg)")}<input className={input+" mt-1"} type="number" min="0.1" max="100" step="0.1" value={weight} onChange={e=>setWeight(e.target.value)}/></label><p className="mt-2 text-sm leading-6">{t("일반 반려동물의 공개 기본 장례 또는 화장 비용만 계산합니다. 상품 구성·세금·운구 등이 달라 총액이 아닙니다. 포포즈의 10kg 초과 소수점 체중은 산정 방식이 불명확하여 문의로 표시합니다. 소동물은 별도 요금이며 최대 수용 체중과 실제 예약은 직접 확인하세요.","Shows advertised base funeral or cremation fees for regular pets, not a total. Packages, taxes and transport vary. Fractional weights over 10 kg at Four Paws require confirmation. Small pets have separate rates; confirm actual capacity and availability.")}</p><a href="https://magazine.fourpaws.co.kr/blog/aegyeon-funeral-cost/" target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm underline">{t("포포즈 체중별 기준 및 지점별 최대 체중 출처","Four Paws formula and branch limits")} ↗</a></section>
 <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-bold" aria-live="polite">{t("검색 결과","Results")} · {visible.length}</h2>
        <a href="#funeral-compare" className="text-sm font-semibold text-teal-700 underline">{t("비교하기","Compare")} ({selected.length}/3)</a>
      </div>
      {visible.length===0 && <div className={card+" mb-6"}><p>{t("현재 목록에 해당 시설이 없습니다. 전국 공식 인허가 조회와 지도 검색을 이용하세요.","No matching reference entries. Use the nationwide registry and map search.")}</p><a className={links+" mt-3"} href={registry} target="_blank" rel="noreferrer">{t("전국 시설 조회","Nationwide facility lookup")}</a></div>}
      <div className="grid gap-4 md:grid-cols-2">
        {visible.map(f=><article className={card} key={f.id}>
          <div className="flex items-start justify-between gap-3"><div><p className="text-xs font-semibold text-teal-700">{ko?f.region:regions.find(r=>r[0]===f.region)?.[1]}</p><h3 className="mt-1 text-xl font-bold">{name(f)}</h3><p className="mt-1 text-sm text-slate-600">{f.addr}</p></div><label className="flex shrink-0 items-center gap-1 text-sm font-semibold"><input type="checkbox" checked={selected.includes(f.id)} disabled={selected.length===3&&!selected.includes(f.id)} onChange={()=>toggle(f.id)}/>{t("비교","Compare")}</label></div>
          <div className="my-4 rounded-xl bg-slate-50 p-3">
            <p className="text-sm text-slate-600">{loc(f.scope)}</p><p className="mt-1 text-2xl font-bold">{money(f.price)} <span className="text-xs font-normal text-slate-600">{tax(f)}</span></p>
            <p className="mt-2 rounded-lg bg-teal-50 p-2 text-sm font-bold" aria-live="polite">{t("입력 체중 기준","For entered weight")}: {weightLabel(f)}</p><p className="mt-2 text-xs text-slate-600">{loc(f.inclusion)}</p><p className="mt-1 text-xs text-slate-600">{t("추가: ","Extras: ")}{loc(f.extra)}</p>
          </div>
          <dl className="grid gap-2 text-sm">
            <div><dt className="font-semibold">{t("상담","Consultation")}</dt><dd>{consult(f)} · {f.phone}</dd></div>
            <div><dt className="font-semibold">{t("장례 운영 안내","Ceremony hours")}</dt><dd>{hours(f)}</dd></div>
            <div><dt className="font-semibold">{t("운구","Transport")}</dt><dd>{f.pickup?loc(f.pickup):t("공개 안내 미확인, 전화 문의","Not confirmed in public information; contact provider")}</dd></div>
            <div><dt className="font-semibold">{t("추모 서비스","Memorial options")}</dt><dd>{loc(f.memorial)}</dd></div>
            <div><dt className="font-semibold">{t("허가 확인","Permit verification")}</dt><dd className="text-xs">{f.permit?t("업체 공개 번호: ","Provider-disclosed number: ")+f.permit:t("공개 번호 미확인","Permit number not confirmed")}. {t("공식 현황은 인허가 조회 필요","Check current status in official registry")}.</dd></div>
          </dl>
          <div className="mt-4 flex flex-wrap gap-2">
            <a className={links+" border-teal-700 bg-teal-700 text-white hover:bg-teal-800"} href={"tel:"+f.phone}>{t("전화","Call")} {f.phone}</a>
            <a className={links} href={map(f.n+" "+f.addr,ko)} target="_blank" rel="noreferrer">{t("지도 ↗","Map ↗")}</a>
            <a className={links} href={f.source} target="_blank" rel="noreferrer">{t("업체 안내 ↗","Provider ↗")}</a>
            <a className={links} href={f.priceSource} target="_blank" rel="noreferrer">{t("가격 출처 ↗","Price source ↗")}</a>
          </div>
        </article>)}
      </div>
      <section id="funeral-compare" className={card+" mt-8 scroll-mt-24"}>
        <h2 className="text-2xl font-bold">{t("장례 서비스·견적 비교","Compare services and quotes")}</h2>
        <p className="mt-2 text-sm leading-relaxed">{t("시설을 최대 3곳 선택하면 공개 요금 및 포함 항목을 나란히 볼 수 있습니다. 체중 기준, 세금, 유골함과 운구 포함 여부가 서로 다르기 때문에 기본 가격만으로 비교하지 마세요.","Select up to three facilities. Compare published prices and inclusions side by side. Weight thresholds, taxes, urns and transport vary, so base prices alone are not comparable.")}</p>
        {!compare.length&&<p className="mt-4 rounded-lg bg-slate-50 p-4 text-sm">{t("위 목록에서 비교할 시설을 선택하세요.","Select facilities above to compare.")}</p>}
        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          {compare.map(f=><div key={f.id} className="min-w-0 rounded-xl border border-slate-200 p-4">
            <div className="flex justify-between gap-2"><h3 className="font-bold">{name(f)}</h3><button className="text-sm text-slate-600 underline" type="button" onClick={()=>toggle(f.id)}>{t("제거","Remove")}</button></div>
            <p className="mt-2 font-bold text-teal-700">{money(f.price)} · {tax(f)}</p><p className="mt-1 text-xs">{loc(f.scope)}</p><p className="mt-2 rounded-lg bg-teal-50 p-2 text-sm font-bold">{t("입력 체중 기준","For entered weight")}: {weightLabel(f)}</p>
            <p className="mt-3 text-sm"><strong>{t("포함: ","Included: ")}</strong>{loc(f.inclusion)}</p><p className="mt-2 text-sm"><strong>{t("추가: ","Extras: ")}</strong>{loc(f.extra)}</p>
            <p className="mt-2 text-sm"><strong>{t("장례 시간: ","Hours: ")}</strong>{hours(f)}</p>
            <p className="mt-2 text-sm"><strong>{t("운구: ","Transport: ")}</strong>{f.pickup?loc(f.pickup):t("문의","Ask provider")}</p>
            <p className="mt-2 text-sm"><strong>{t("추모: ","Memorial: ")}</strong>{loc(f.memorial)}</p>
            <div className="mt-4 border-t pt-3">
              <h4 className="font-semibold">{t("직접 받은 세금 포함 견적","Your confirmed VAT-inclusive quote")}</h4>
              {([t("기본 장례비 (원, 필수)","Base funeral (KRW, required)"),t("운구비 (원)","Transport (KRW)"),t("유골함·용품 (원)","Urn and supplies (KRW)"),t("기타 서비스 (원)","Other services (KRW)")] as string[]).map((label,i)=><label key={i} className="mt-2 block text-xs font-medium">{label}<input className={input+" mt-1"} type="number" min="0" step="1" value={quotes[f.id]?.[i]??""} onChange={e=>setQuote(f.id,i,e.target.value)} placeholder={i===0?t("확정 견적 입력","Enter confirmed quote"):"0"}/></label>)}
              <p className="mt-3 rounded-lg bg-teal-50 p-3 font-bold" aria-live="polite">{t("합계","Total")}: {quoteTotal(f.id)===null?t("기본 비용 입력 필요","Enter base cost"):money(quoteTotal(f.id)!)}</p>
              <p className="mt-1 text-xs text-slate-600">{t("선택 항목 공란은 0원 처리됩니다. 중복 비용 없이 입력하세요.","Blank optional costs count as zero. Avoid double-counting.")}</p>
            </div>
          </div>)}
        </div>
      </section>
      <DecisionWorksheet language={language} category="funeral"/><section className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
        <h2 className="text-xl font-bold">{t("전화하기 전 확인할 6가지","Six questions before booking")}</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed">
          <li>{t("현재 영업 중인 허가 시설이며 실제 화장 장소는 어디인가요?","Is the facility currently permitted, and where does cremation occur?")}</li>
          <li>{t("우리 아이의 체중 기준 세금 포함 총액은 얼마인가요?","What is the total including tax for my pet's weight?")}</li>
          <li>{t("개별 화장 여부, 참관 가능 여부, 유골 인도 방식을 확인할 수 있나요?","Is cremation individual, may I witness it, and how are remains returned?")}</li>
          <li>{t("염습·추모실·기본 유골함·증명서는 포함되나요?","Are preparation, farewell room, basic urn and certificate included?")}</li>
          <li>{t("운구료·야간/휴일 추가금·안치료가 있나요?","Are there transport, after-hours, holiday or temporary-care fees?")}</li>
          <li>{t("봉안·자연장·메모리얼스톤 등 선택 상품은 별도 비용인가요?","Are columbarium, natural burial and memorial stones priced separately?")}</li>
        </ol>
        <p className="mt-4 text-xs leading-relaxed text-slate-600">{t("이 목록은 업체 홈페이지의 공개 정보를 요약한 참고 자료로, 인허가를 독립적으로 확인한 목록이나 예약 중개·추천 순위가 아닙니다. 가격 및 운영 여부는 변경될 수 있으며 방문 전 공식 조회와 전화 확인이 필요합니다. FOURFEETZ는 장례 계약이나 결제를 대행하지 않습니다.","This reference summarizes information posted by providers; it is not an independently licensed directory, booking intermediary or ranking. Prices and hours can change. Check the official registry and call before visiting. FOURFEETZ does not book or process funeral payments.")}</p>
      </section>
    </main>
  );
}
