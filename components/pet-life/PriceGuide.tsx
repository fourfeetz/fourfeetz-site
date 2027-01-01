"use client";

import { useState } from "react";

type Lang = "ko" | "en";
type Localized = Record<Lang, string>;
type Region = "seoul" | "gyeonggi" | "busan" | "gwangju" | "daejeon";
type Group = "groom" | "hotel" | "care";
type Kind = "bath" | "full" | "clip" | "day" | "hotel" | "pass";
type Provider = { id: string; region: Region; name: Localized; area: Localized; sources: Partial<Record<Group,string>>; notes: Localized };
type Rate = { id:string; provider:string; group:Group; kind:Kind; price:number; condition:Localized; unit:Localized; starting:boolean };
type Quote = { rateId:string; price:string; count:string; extras:string };

const checked = "2027-01-01";
const regions: Record<Region,Localized> = {seoul:{ko:"서울",en:"Seoul"},gyeonggi:{ko:"경기",en:"Gyeonggi"},busan:{ko:"부산",en:"Busan"},gwangju:{ko:"광주",en:"Gwangju"},daejeon:{ko:"대전",en:"Daejeon"}};
const groups: Record<Group,Localized> = {groom:{ko:"미용",en:"Grooming"},hotel:{ko:"호텔",en:"Boarding"},care:{ko:"유치원·돌봄",en:"Daycare"}};
const kinds: Record<Kind,Localized> = {
  "bath": {
    "ko": "위생 + 목욕",
    "en": "Bath and hygiene trim"
  },
  "full": {
    "ko": "전체 미용",
    "en": "Full grooming"
  },
  "clip": {
    "ko": "클리핑",
    "en": "Clipping"
  },
  "day": {
    "ko": "데이케어",
    "en": "Daycare"
  },
  "hotel": {
    "ko": "호텔",
    "en": "Boarding"
  },
  "pass": {
    "ko": "유치원 정기권",
    "en": "Daycare subscription"
  }
};
const providers: Provider[] = [
  {
    "id": "kelly-seoul",
    "region": "seoul",
    "name": {
      "ko": "켈리독",
      "en": "Kelly Dog"
    },
    "area": {
      "ko": "서초구 반포동",
      "en": "Banpo, Seocho"
    },
    "sources": {
      "groom": "https://kellydog.kr/grooming.php",
      "care": "https://kellydog.kr/daycare.php"
    },
    "notes": {
      "ko": "견종 분류, 털 엉킴·스타일·노령견 추가 비용을 문의하세요. 데이케어는 별도 산책·식사 옵션이 있습니다.",
      "en": "Ask about breed classification, mats, styling, senior-pet charges and extra walk or meal options."
    }
  },
  {
    "id": "pet-gunpo",
    "region": "gyeonggi",
    "name": {
      "ko": "펫라운지 군포점",
      "en": "Pet Lounge, Gunpo"
    },
    "area": {
      "ko": "군포시",
      "en": "Gunpo"
    },
    "sources": {
      "groom": "https://petlounge.kr/",
      "hotel": "https://petlounge.kr/",
      "care": "https://petlounge.kr/"
    },
    "notes": {
      "ko": "호텔 주말·공휴일은 안양점 연계 여부를 확인하세요. 성수기, 추가 시간, 셔틀과 입학 테스트는 별도 문의.",
      "en": "Check weekend/holiday transfer to Anyang, peak-period rates, overtime, shuttle and admission assessment."
    }
  },
  {
    "id": "pet-anyang",
    "region": "gyeonggi",
    "name": {
      "ko": "펫라운지 안양점",
      "en": "Pet Lounge, Anyang"
    },
    "area": {
      "ko": "안양시 만안구",
      "en": "Manan, Anyang"
    },
    "sources": {
      "groom": "https://petlounge.kr/",
      "hotel": "https://petlounge.kr/",
      "care": "https://petlounge.kr/"
    },
    "notes": {
      "ko": "호텔 성수기·추가시간 요금, 입학 테스트 및 수용 여부를 확인하세요. 미용은 견종·털 상태에 따라 달라집니다.",
      "en": "Verify peak-period and overtime hotel charges, admission assessment and availability. Grooming varies by breed and coat."
    }
  },
  {
    "id": "pet-bucheon",
    "region": "gyeonggi",
    "name": {
      "ko": "펫라운지 부천점",
      "en": "Pet Lounge, Bucheon"
    },
    "area": {
      "ko": "부천시 소사구",
      "en": "Sosa, Bucheon"
    },
    "sources": {
      "hotel": "https://petlounge.kr/",
      "care": "https://petlounge.kr/"
    },
    "notes": {
      "ko": "7kg 이하 대상. 업체 표에는 부가세 포함으로 표시되며 주말·공휴일 호텔은 안양점 연계 여부를 문의하세요.",
      "en": "For dogs up to 7 kg. Provider lists VAT included; ask about weekend/holiday boarding through Anyang."
    }
  },
  {
    "id": "dorothy-busan",
    "region": "busan",
    "name": {
      "ko": "도로시펫 부산본점",
      "en": "Dorothy Pet, Busan"
    },
    "area": {
      "ko": "사상구",
      "en": "Sasang"
    },
    "sources": {
      "groom": "https://www.dorothypet.co.kr/grooming-hotel",
      "hotel": "https://www.dorothypet.co.kr/grooming-hotel"
    },
    "notes": {
      "ko": "호텔 퇴실은 다음 날 12시 기준이며 체중 상한 등 입실 조건을 문의하세요. 미용은 견종·털엉킴·기장·스타일 추가비를 확인하세요.",
      "en": "Hotel check-out is noon the next day. Confirm maximum weight and admission conditions. Verify grooming surcharges for breed, mats, coat length and style."
    }
  },
  {
    "id": "dorothy-gwangju",
    "region": "gwangju",
    "name": {
      "ko": "도로시펫 광주점",
      "en": "Dorothy Pet, Gwangju"
    },
    "area": {
      "ko": "남구 주월동",
      "en": "Juwol, Nam-gu"
    },
    "sources": {
      "groom": "https://dorothypet3.co.kr/grooming-hotel",
      "hotel": "https://dorothypet3.co.kr/grooming-hotel"
    },
    "notes": {
      "ko": "호텔 퇴실은 다음 날 12시 기준이며 체중 상한 등 입실 조건을 문의하세요. 미용은 견종·털엉킴·기장·스타일 추가비를 확인하세요.",
      "en": "Hotel check-out is noon the next day. Confirm maximum weight and admission conditions. Verify grooming surcharges for breed, mats, coat length and style."
    }
  },
  {
    "id": "mango-daejeon",
    "region": "daejeon",
    "name": {
      "ko": "망고쿠로",
      "en": "MangoKuro"
    },
    "area": {
      "ko": "대덕구 오정동",
      "en": "Ojeong, Daedeok"
    },
    "sources": {
      "hotel": "https://mangokuro-hotel.com/",
      "care": "https://mangokuro-hotel.com/"
    },
    "notes": {
      "ko": "호텔 24시간 초과 시 10,000원부터 추가. 당일 유치원 요금은 시작가이며 체중·시간·이용 가능 여부를 문의하세요.",
      "en": "Hotel overtime starts at KRW 10,000. The daycare price is a starting price; confirm weight, duration and availability."
    }
  }
];
const rates: Rate[] = [
  {
    "id": "kelly-seoul-0",
    "provider": "kelly-seoul",
    "group": "groom",
    "kind": "bath",
    "price": 35000,
    "condition": {
      "ko": "소형견 · ~4kg 구간",
      "en": "Small-breed category · up to 4 kg"
    },
    "unit": {
      "ko": "1회",
      "en": "per visit"
    },
    "starting": false
  },
  {
    "id": "kelly-seoul-1",
    "provider": "kelly-seoul",
    "group": "groom",
    "kind": "clip",
    "price": 45000,
    "condition": {
      "ko": "소형견 · ~4kg 구간",
      "en": "Small-breed category · up to 4 kg"
    },
    "unit": {
      "ko": "1회",
      "en": "per visit"
    },
    "starting": false
  },
  {
    "id": "kelly-seoul-2",
    "provider": "kelly-seoul",
    "group": "care",
    "kind": "day",
    "price": 30000,
    "condition": {
      "ko": "~4kg, 최소 4시간",
      "en": "Up to 4 kg; 4-hour minimum"
    },
    "unit": {
      "ko": "4시간",
      "en": "per 4-hour visit"
    },
    "starting": false
  },
  {
    "id": "kelly-seoul-3",
    "provider": "kelly-seoul",
    "group": "care",
    "kind": "day",
    "price": 40000,
    "condition": {
      "ko": "~4kg",
      "en": "Up to 4 kg"
    },
    "unit": {
      "ko": "올데이 1회",
      "en": "per all-day visit"
    },
    "starting": false
  },
  {
    "id": "kelly-seoul-4",
    "provider": "kelly-seoul",
    "group": "care",
    "kind": "day",
    "price": 50000,
    "condition": {
      "ko": "4~8kg 구간",
      "en": "4–8 kg tier"
    },
    "unit": {
      "ko": "올데이 1회",
      "en": "per all-day visit"
    },
    "starting": false
  },
  {
    "id": "pet-gunpo-5",
    "provider": "pet-gunpo",
    "group": "hotel",
    "kind": "hotel",
    "price": 40000,
    "condition": {
      "ko": "4.9kg 이하",
      "en": "Up to 4.9 kg"
    },
    "unit": {
      "ko": "1박",
      "en": "per night"
    },
    "starting": false
  },
  {
    "id": "pet-gunpo-6",
    "provider": "pet-gunpo",
    "group": "hotel",
    "kind": "hotel",
    "price": 45000,
    "condition": {
      "ko": "5~10kg",
      "en": "5–10 kg"
    },
    "unit": {
      "ko": "1박",
      "en": "per night"
    },
    "starting": false
  },
  {
    "id": "pet-gunpo-7",
    "provider": "pet-gunpo",
    "group": "care",
    "kind": "day",
    "price": 35000,
    "condition": {
      "ko": "4.9kg 이하",
      "en": "Up to 4.9 kg"
    },
    "unit": {
      "ko": "9시간",
      "en": "per 9-hour visit"
    },
    "starting": false
  },
  {
    "id": "pet-gunpo-8",
    "provider": "pet-gunpo",
    "group": "care",
    "kind": "pass",
    "price": 260000,
    "condition": {
      "ko": "4.9kg 이하",
      "en": "Up to 4.9 kg"
    },
    "unit": {
      "ko": "주 2회권",
      "en": "twice-weekly subscription"
    },
    "starting": false
  },
  {
    "id": "pet-gunpo-9",
    "provider": "pet-gunpo",
    "group": "groom",
    "kind": "bath",
    "price": 25000,
    "condition": {
      "ko": "소형견 · 3kg 미만",
      "en": "Small-breed category · under 3 kg"
    },
    "unit": {
      "ko": "1회",
      "en": "per visit"
    },
    "starting": false
  },
  {
    "id": "pet-gunpo-10",
    "provider": "pet-gunpo",
    "group": "groom",
    "kind": "full",
    "price": 40000,
    "condition": {
      "ko": "소형견 · 3kg 미만",
      "en": "Small-breed category · under 3 kg"
    },
    "unit": {
      "ko": "1회",
      "en": "per visit"
    },
    "starting": false
  },
  {
    "id": "pet-anyang-11",
    "provider": "pet-anyang",
    "group": "hotel",
    "kind": "hotel",
    "price": 45000,
    "condition": {
      "ko": "4.9kg 이하",
      "en": "Up to 4.9 kg"
    },
    "unit": {
      "ko": "1박",
      "en": "per night"
    },
    "starting": false
  },
  {
    "id": "pet-anyang-12",
    "provider": "pet-anyang",
    "group": "hotel",
    "kind": "hotel",
    "price": 50000,
    "condition": {
      "ko": "5~10kg",
      "en": "5–10 kg"
    },
    "unit": {
      "ko": "1박",
      "en": "per night"
    },
    "starting": false
  },
  {
    "id": "pet-anyang-13",
    "provider": "pet-anyang",
    "group": "care",
    "kind": "day",
    "price": 35000,
    "condition": {
      "ko": "4.9kg 이하",
      "en": "Up to 4.9 kg"
    },
    "unit": {
      "ko": "9시간",
      "en": "per 9-hour visit"
    },
    "starting": false
  },
  {
    "id": "pet-anyang-14",
    "provider": "pet-anyang",
    "group": "care",
    "kind": "pass",
    "price": 260000,
    "condition": {
      "ko": "4.9kg 이하",
      "en": "Up to 4.9 kg"
    },
    "unit": {
      "ko": "주 2회권",
      "en": "twice-weekly subscription"
    },
    "starting": false
  },
  {
    "id": "pet-anyang-15",
    "provider": "pet-anyang",
    "group": "groom",
    "kind": "bath",
    "price": 25000,
    "condition": {
      "ko": "소형견 · 3kg 미만",
      "en": "Small-breed category · under 3 kg"
    },
    "unit": {
      "ko": "1회",
      "en": "per visit"
    },
    "starting": false
  },
  {
    "id": "pet-anyang-16",
    "provider": "pet-anyang",
    "group": "groom",
    "kind": "full",
    "price": 40000,
    "condition": {
      "ko": "소형견 · 3kg 미만",
      "en": "Small-breed category · under 3 kg"
    },
    "unit": {
      "ko": "1회",
      "en": "per visit"
    },
    "starting": false
  },
  {
    "id": "pet-bucheon-17",
    "provider": "pet-bucheon",
    "group": "hotel",
    "kind": "hotel",
    "price": 40000,
    "condition": {
      "ko": "7kg 이하",
      "en": "Up to 7 kg"
    },
    "unit": {
      "ko": "1박",
      "en": "per night"
    },
    "starting": false
  },
  {
    "id": "pet-bucheon-18",
    "provider": "pet-bucheon",
    "group": "care",
    "kind": "day",
    "price": 30000,
    "condition": {
      "ko": "3.9kg 이하",
      "en": "Up to 3.9 kg"
    },
    "unit": {
      "ko": "9시간",
      "en": "per 9-hour visit"
    },
    "starting": false
  },
  {
    "id": "pet-bucheon-19",
    "provider": "pet-bucheon",
    "group": "care",
    "kind": "pass",
    "price": 224000,
    "condition": {
      "ko": "3.9kg 이하",
      "en": "Up to 3.9 kg"
    },
    "unit": {
      "ko": "주 2회권",
      "en": "twice-weekly subscription"
    },
    "starting": false
  },
  {
    "id": "dorothy-busan-20",
    "provider": "dorothy-busan",
    "group": "hotel",
    "kind": "hotel",
    "price": 20000,
    "condition": {
      "ko": "4kg 미만 · 평일, 익일 12시 퇴실",
      "en": "Under 4 kg · weekday; noon check-out next day"
    },
    "unit": {
      "ko": "1박",
      "en": "per night"
    },
    "starting": false
  },
  {
    "id": "dorothy-busan-21",
    "provider": "dorothy-busan",
    "group": "hotel",
    "kind": "hotel",
    "price": 25000,
    "condition": {
      "ko": "4kg 미만 · 주말, 익일 12시 퇴실",
      "en": "Under 4 kg · weekend; noon check-out next day"
    },
    "unit": {
      "ko": "1박",
      "en": "per night"
    },
    "starting": false
  },
  {
    "id": "dorothy-busan-22",
    "provider": "dorothy-busan",
    "group": "hotel",
    "kind": "hotel",
    "price": 25000,
    "condition": {
      "ko": "4kg 이상 · 평일, 익일 12시 퇴실",
      "en": "4 kg or over · weekday; noon check-out next day"
    },
    "unit": {
      "ko": "1박",
      "en": "per night"
    },
    "starting": false
  },
  {
    "id": "dorothy-busan-23",
    "provider": "dorothy-busan",
    "group": "groom",
    "kind": "bath",
    "price": 25000,
    "condition": {
      "ko": "소형견 · 4kg 미만",
      "en": "Small-breed category · under 4 kg"
    },
    "unit": {
      "ko": "1회",
      "en": "per visit"
    },
    "starting": false
  },
  {
    "id": "dorothy-busan-24",
    "provider": "dorothy-busan",
    "group": "groom",
    "kind": "full",
    "price": 45000,
    "condition": {
      "ko": "소형견 · 4kg 미만",
      "en": "Small-breed category · under 4 kg"
    },
    "unit": {
      "ko": "1회",
      "en": "per visit"
    },
    "starting": false
  },
  {
    "id": "dorothy-gwangju-25",
    "provider": "dorothy-gwangju",
    "group": "hotel",
    "kind": "hotel",
    "price": 20000,
    "condition": {
      "ko": "4kg 미만 · 평일, 익일 12시 퇴실",
      "en": "Under 4 kg · weekday; noon check-out next day"
    },
    "unit": {
      "ko": "1박",
      "en": "per night"
    },
    "starting": false
  },
  {
    "id": "dorothy-gwangju-26",
    "provider": "dorothy-gwangju",
    "group": "hotel",
    "kind": "hotel",
    "price": 25000,
    "condition": {
      "ko": "4kg 미만 · 주말, 익일 12시 퇴실",
      "en": "Under 4 kg · weekend; noon check-out next day"
    },
    "unit": {
      "ko": "1박",
      "en": "per night"
    },
    "starting": false
  },
  {
    "id": "dorothy-gwangju-27",
    "provider": "dorothy-gwangju",
    "group": "hotel",
    "kind": "hotel",
    "price": 25000,
    "condition": {
      "ko": "4kg 이상 · 평일, 익일 12시 퇴실",
      "en": "4 kg or over · weekday; noon check-out next day"
    },
    "unit": {
      "ko": "1박",
      "en": "per night"
    },
    "starting": false
  },
  {
    "id": "dorothy-gwangju-28",
    "provider": "dorothy-gwangju",
    "group": "groom",
    "kind": "bath",
    "price": 25000,
    "condition": {
      "ko": "소형견 · 4kg 미만",
      "en": "Small-breed category · under 4 kg"
    },
    "unit": {
      "ko": "1회",
      "en": "per visit"
    },
    "starting": false
  },
  {
    "id": "dorothy-gwangju-29",
    "provider": "dorothy-gwangju",
    "group": "groom",
    "kind": "full",
    "price": 45000,
    "condition": {
      "ko": "소형견 · 4kg 미만",
      "en": "Small-breed category · under 4 kg"
    },
    "unit": {
      "ko": "1회",
      "en": "per visit"
    },
    "starting": false
  },
  {
    "id": "mango-daejeon-30",
    "provider": "mango-daejeon",
    "group": "hotel",
    "kind": "hotel",
    "price": 25000,
    "condition": {
      "ko": "6kg 미만 · 24시간",
      "en": "Under 6 kg; 24 hours"
    },
    "unit": {
      "ko": "24시간(1박)",
      "en": "per 24 hours"
    },
    "starting": false
  },
  {
    "id": "mango-daejeon-31",
    "provider": "mango-daejeon",
    "group": "hotel",
    "kind": "hotel",
    "price": 30000,
    "condition": {
      "ko": "6~6.9kg · 24시간",
      "en": "6–6.9 kg; 24 hours"
    },
    "unit": {
      "ko": "24시간(1박)",
      "en": "per 24 hours"
    },
    "starting": false
  },
  {
    "id": "mango-daejeon-32",
    "provider": "mango-daejeon",
    "group": "care",
    "kind": "day",
    "price": 20000,
    "condition": {
      "ko": "당일 · 세부 시간·체중 문의",
      "en": "Same-day care; check duration and weight"
    },
    "unit": {
      "ko": "당일권",
      "en": "per day"
    },
    "starting": true
  }
];

const byId = Object.fromEntries(providers.map(provider=>[provider.id,provider]));
const rateById = Object.fromEntries(rates.map(rate=>[rate.id,rate]));
const won = (n:number)=>new Intl.NumberFormat("ko-KR").format(n);
const exampleA:Quote={rateId:"",price:"40000",count:"2",extras:"10000"};
const exampleB:Quote={rateId:"",price:"45000",count:"2",extras:"0"};

function estimate({price,count,extras}:Quote):number|null {
  if([price,count,extras].some(v=>v.trim()===""))return null;
  const p=Number(price),q=Number(count),x=Number(extras);
  if(!Number.isSafeInteger(p)||!Number.isSafeInteger(q)||!Number.isSafeInteger(x)||p<0||p>10000000||q<1||q>366||x<0||x>10000000)return null;
  return p*q+x;
}

const fieldClass="w-full rounded-xl border border-[#dac9b8] bg-white px-3 py-2.5 text-base text-[#33271f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8c634a]";
const buttonClass="rounded-lg border border-[#dac9b8] bg-[#fffaf3] px-2.5 py-2 text-xs font-bold text-[#65452e] hover:bg-[#f4e9d8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8c634a]";

export default function PriceGuide({language}:{language:Lang}) {
  const ko=language==="ko";
  const [region,setRegion]=useState<Region|"all">("all");
  const [service,setService]=useState<Group|"all">("all");
  const [query,setQuery]=useState("");
  const [quoteA,setQuoteA]=useState<Quote>(exampleA);
  const [quoteB,setQuoteB]=useState<Quote>(exampleB);
  const found=rates.filter(rate=>{
    const p=byId[rate.provider];
    const words=[p.name.ko,p.name.en,p.area.ko,p.area.en,regions[p.region].ko,regions[p.region].en,groups[rate.group].ko,groups[rate.group].en,kinds[rate.kind].ko,kinds[rate.kind].en,rate.condition.ko,rate.condition.en].join(" ").toLowerCase();
    return (region==="all"||region===p.region)&&(service==="all"||service===rate.group)&&words.includes(query.trim().toLowerCase());
  });
  const visibleProviders=new Set(found.map(rate=>rate.provider)).size;
  const totalA=estimate(quoteA),totalB=estimate(quoteB);
  const rA=rateById[quoteA.rateId],rB=rateById[quoteB.rateId];
  const mismatch=!!rA&&!!rB&&(rA.kind!==rB.kind||rA.unit.ko!==rB.unit.ko);
  const loadRate=(rate:Rate,which:"A"|"B")=>{
    const update=which==="A"?setQuoteA:setQuoteB;
    update(prev=>({...prev,rateId:rate.id,price:String(rate.price)}));
  };
  const quoteRows=[{label:"A",value:quoteA,update:setQuoteA,total:totalA},{label:"B",value:quoteB,update:setQuoteB,total:totalB}];
  return <main className="min-h-screen bg-[#fffaf4] text-[#2c231d]">
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-8 sm:pt-20">
      <header className="max-w-4xl">
        <p className="text-xs font-black uppercase tracking-[.22em] text-[#896142]">FOURFEETZ · PET LIFE INDEX</p>
        <h1 className="mt-3 break-keep text-4xl font-black leading-[1.15] tracking-tight sm:text-5xl">{ko?"우리 동네 반려동물 물가지도":"Local pet service price guide"}</h1>
        <p className="mt-5 break-keep text-lg leading-8 text-[#66574d]">{ko?"미용실·호텔·유치원의 공개된 요금과 이용 단위를 한곳에서 찾아보세요. 같은 체중이라도 견종 분류와 서비스 시간이 다르면 가격이 달라집니다. 실제 예약 견적을 받기 전 비교 기준을 세우는 데 도움이 되는 안내입니다.":"Explore independently published grooming, boarding and daycare rates in one place. Breed categories, weight brackets and service durations differ. Use the guide to prepare for your own quotes before booking."}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {[{n:providers.length,l:ko?"확인 지점":"locations reviewed"},{n:Object.keys(regions).length,l:ko?"권역":"regions"},{n:rates.length,l:ko?"공개 요금 항목":"published rate entries"}].map(item=><span key={item.l} className="rounded-full border border-[#e5d6c7] bg-white px-4 py-2 text-sm"><strong className="mr-1 text-[#76513a]">{item.n}</strong>{item.l}</span>)}
        </div>
      </header>
      <section aria-labelledby="price-method" className="mt-8 rounded-3xl border border-[#e8d9c8] bg-white p-6 sm:p-8">
        <h2 id="price-method" className="text-2xl font-bold">{ko?"공개 요금 조사 기준":"What these prices represent"}</h2>
        <p className="mt-3 text-sm leading-7 text-[#66574d]">{ko?"확인 기준일: 2027년 1월 1일. 각 사업자의 공식 홈페이지 요금표를 기준으로 수치와 요금 단위, 조건을 정리했습니다. 연락하거나 실제 예약·결제를 진행하지 않았습니다. 표는 일부 지점의 공개 요금 표본이며 전국 평균, 최저가, 품질 평가나 추천 순위가 아닙니다. 소비자가 제출한 실결제 데이터는 현재 포함되어 있지 않습니다.":"Checked January 1, 2027. Figures, billing units and conditions were read from the providers' own published schedules. We did not contact, book or pay any provider. This is a limited sample, not a nationwide average, lowest-price guarantee, quality assessment or ranking. No customer-submitted transaction data is currently included."}</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {[
            {no:"01",title:ko?"같은 요금 단위":"Match the unit",body:ko?"호텔 1박과 24시간, 돌봄 4시간과 9시간, 월 정기권은 별개입니다.":"A boarding night, 24 hours, 4-hour and 9-hour care, and subscriptions are distinct."},
            {no:"02",title:ko?"추가 비용 확인":"Check extras",body:ko?"성수기, 연장시간, 셔틀, 털 상태와 지정 스타일에 따라 총액이 변합니다.":"Peak dates, overtime, transport, coat condition and style may affect totals."},
            {no:"03",title:ko?"안전과 자격 확인":"Check suitability",body:ko?"예약 전에 현재 영업 등록, 입장 조건과 돌봄 방식을 업체·공식 정보에서 확인하세요.":"Confirm current registration, acceptance criteria and care arrangements before booking."}
          ].map(x=><article key={x.no} className="rounded-2xl border border-[#eadfd3] bg-[#fdf8f1] p-4"><p className="text-sm font-black text-[#956b4d]">{x.no}</p><h3 className="mt-2 font-black">{x.title}</h3><p className="mt-2 text-sm leading-6 text-[#66574d]">{x.body}</p></article>)}
        </div>
        <a href="https://www.animal.go.kr/" target="_blank" rel="noopener noreferrer" className="mt-5 inline-block font-bold text-[#704c34] underline underline-offset-4">{ko?"국가동물보호정보시스템에서 업체 등록 안내 확인 ↗":"Check business registration guidance on the national animal protection portal ↗"}</a>
      </section>
      <section aria-labelledby="price-list" className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div><h2 id="price-list" className="text-3xl font-black">{ko?"지역별 공개 요금 찾아보기":"Find published prices by region"}</h2><p className="mt-3 text-sm leading-6 text-[#66574d]">{ko?"원하는 지역·서비스를 선택하고 체중 조건과 이용 단위를 반드시 확인하세요. 모든 금액은 원화(KRW)입니다.":"Choose a region and service, then review the weight conditions and billing units. All prices are in Korean won (KRW)."}</p></div>
          <button className={buttonClass} onClick={()=>{setRegion("all");setService("all");setQuery("");}}>{ko?"필터 초기화":"Clear filters"}</button>
        </div>
        <div aria-label={ko?"지역 선택":"Select region"} className="mt-5 flex flex-wrap gap-2">
          {(["all",...Object.keys(regions)] as (Region|"all")[]).map(id=>{
            const n=rates.filter(r=>id==="all"||byId[r.provider].region===id).length;
            return <button key={id} aria-pressed={region===id} onClick={()=>setRegion(id)} className={"rounded-xl border px-4 py-2.5 text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8c634a] "+(region===id?"border-[#76513a] bg-[#76513a] text-white":"border-[#e0d3c5] bg-white text-[#554338]")}>{id==="all"?(ko?"전체":"All"):regions[id][language]} <span className="ml-1 text-xs">{n}</span></button>;
          })}
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-[200px_1fr]">
          <label className="flex flex-col gap-1.5 text-sm font-bold">{ko?"서비스":"Service"}<select className={fieldClass} value={service} onChange={e=>setService(e.target.value as Group|"all")}><option value="all">{ko?"모든 서비스":"All services"}</option>{(Object.keys(groups) as Group[]).map(g=><option key={g} value={g}>{groups[g][language]}</option>)}</select></label>
          <label className="flex flex-col gap-1.5 text-sm font-bold">{ko?"업체·지역·조건 검색":"Search provider, area or condition"}<input className={fieldClass} value={query} onChange={e=>setQuery(e.target.value)} type="search" placeholder={ko?"예: 안양, 호텔, 소형견":"e.g. Anyang, hotel, small-breed"}/></label>
        </div>
        <p aria-live="polite" className="mt-4 text-sm font-bold text-[#704c34]">{ko?found.length+"개 요금 · "+visibleProviders+"개 지점":found.length+" rate entries · "+visibleProviders+" locations"}</p>
        <p className="mt-2 text-xs leading-6 text-[#66574d]">{ko?"데이터가 없으면 미조사 지역 또는 조건입니다. 업체 공식 확인을 권장합니다. 모바일에서는 좌우 스크롤이 가능합니다.":"No results means the area or condition is not in this sample. Check directly. On mobile, the table can be scrolled sideways."}</p>
        <div className="mt-3 overflow-x-auto rounded-2xl border border-[#eadfd3] bg-white">
          <table className="min-w-[760px] w-full border-collapse text-left text-sm">
            <caption className="sr-only">{ko?"지역별 반려견 서비스 공개 요금표":"Published dog service prices by region"}</caption>
            <thead className="bg-[#efe2d4] text-[#4e392c]"><tr>{[ko?"지역 · 업체":"Area / provider",ko?"서비스 · 조건":"Service / conditions",ko?"공개 가격 · 단위":"Published rate / unit",ko?"출처":"Source",ko?"견적 비교":"Compare quotes"].map(h=><th key={h} scope="col" className="px-4 py-3 align-top font-black">{h}</th>)}</tr></thead>
            <tbody>{found.map(rate=>{
              const p=byId[rate.provider];
              return <tr key={rate.id} className="border-t border-[#eadfd3] align-top">
                <th scope="row" className="px-4 py-4 font-semibold"><span className="block text-xs text-[#896142]">{regions[p.region][language]} · {p.area[language]}</span><span className="mt-1 block break-keep font-black">{p.name[language]}</span></th>
                <td className="px-4 py-4"><span className="font-bold">{kinds[rate.kind][language]}</span><span className="mt-1 block leading-6 text-[#66574d]">{rate.condition[language]}</span></td>
                <td className="px-4 py-4 whitespace-nowrap"><strong className="text-base text-[#694831]">{ko?won(rate.price)+"원":"₩"+won(rate.price)}{rate.starting?(ko?"부터":"+"):null}</strong><span className="mt-1 block text-xs text-[#66574d]">{rate.unit[language]}</span></td>
                <td className="px-4 py-4"><a href={p.sources[rate.group]} target="_blank" rel="noopener noreferrer" className="font-bold text-[#704c34] underline underline-offset-2">{ko?"공식 요금표 ↗":"Published schedule ↗"}</a><span className="mt-1 block text-xs text-[#66574d]">{checked}</span><details className="mt-2 max-w-[230px]"><summary className="cursor-pointer font-bold text-[#704c34]">{ko?"추가 조건":"Extra conditions"}</summary><p className="mt-2 text-xs leading-5 text-[#66574d]">{p.notes[language]}</p></details></td>
                <td className="px-4 py-4"><div className="flex items-center gap-2">
                  <button className={buttonClass} aria-label={p.name[language]+" "+rate.condition[language]+" "+(ko?"A 견적에 담기":"load into quote A")} onClick={()=>loadRate(rate,"A")}>{quoteA.rateId===rate.id?"A ✓":"A +"}</button>
                  <button className={buttonClass} aria-label={p.name[language]+" "+rate.condition[language]+" "+(ko?"B 견적에 담기":"load into quote B")} onClick={()=>loadRate(rate,"B")}>{quoteB.rateId===rate.id?"B ✓":"B +"}</button>
                </div><a href="#price-estimate" className="mt-2 inline-block text-xs font-semibold text-[#704c34] underline">{ko?"계산기로 이동":"Go to calculator"}</a></td>
              </tr>
            })}</tbody>
          </table>
          {found.length===0&&<p className="p-8 text-center text-[#66574d]">{ko?"표본에서 해당 조건을 찾지 못했습니다. 다른 조건으로 다시 검색해 보세요.":"No matching sample prices. Try another filter."}</p>}
        </div>
      </section>

      <section id="price-estimate" aria-labelledby="price-estimate-title" className="mt-12 scroll-mt-24 rounded-3xl border border-[#dfd6c8] bg-[#f7f1e8] p-5 sm:p-8">
        <div className="flex flex-wrap justify-between gap-3"><h2 id="price-estimate-title" className="text-3xl font-black">{ko?"내 견적 총액 비교 계산기":"Personal quote comparison calculator"}</h2><button className={buttonClass} onClick={()=>{setQuoteA({...exampleA});setQuoteB({...exampleB})}}>{ko?"예시값 초기화":"Reset examples"}</button></div>
        <p className="mt-3 text-sm leading-7 text-[#66574d]">{ko?"표의 A + 또는 B + 버튼을 누르거나 직접 받은 금액을 입력하세요. 수량은 현재 선택한 요금 단위의 개수입니다. 부대비용은 전체 이용에 대한 합계로 입력합니다. 기본 예시는 가상의 견적이며 실제 업체 요금이 아닙니다. 입력값은 현재 페이지에서만 계산하며 서버로 보내거나 저장하지 않습니다.":"Select A + or B + in the table or enter your own quotes. Quantity counts the selected billing unit. Extras should be the combined additional charges for the entire booking. Defaults are hypothetical, not provider quotes. Inputs stay in this page and are not sent to or saved by a server."}</p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">{quoteRows.map(({label,value,update,total})=>{
          const r=rateById[value.rateId];
          const p=r?byId[r.provider]:null;
          return <fieldset key={label} className="min-w-0 rounded-2xl border border-[#e0d4c4] bg-white p-4 sm:p-5">
            <legend className="px-2 text-lg font-black">{ko?"견적":"Quote"} {label}</legend>
            <p className="mb-4 text-sm leading-6 text-[#66574d]">{r&&p?p.name[language]+" · "+kinds[r.kind][language]+" · "+r.condition[language]+" · "+r.unit[language]+(r.starting?(ko?" · 시작가":" · starting rate"):""):(ko?"가상 예시 또는 직접 입력":"Hypothetical example or custom input")}</p>
            {([{key:"price",label:ko?"단위당 기본 요금(원)":"Base rate (KRW)",min:0,max:10000000},{key:"count",label:ko?"이용 수량(박·회·권)":"Quantity (billing units)",min:1,max:366},{key:"extras",label:ko?"전체 추가 비용(원)":"Combined extras (KRW)",min:0,max:10000000}] as const).map(field=><label className="mt-3 flex flex-col gap-1.5 text-sm font-bold" key={field.key}>{field.label}<input aria-label={(ko?"견적 ":"Quote ")+label+" "+field.label} className={fieldClass} type="number" min={field.min} max={field.max} step={1} value={value[field.key]} onChange={e=>update(prev=>({...prev,[field.key]:e.target.value}))}/></label>)}
            <p className="mt-5 rounded-xl bg-[#f1e8d9] p-4" aria-live="polite"><span className="block text-xs font-bold">{ko?"예상 총액":"Estimated total"}</span><strong className="mt-1 block text-2xl break-words">{total===null?(ko?"입력값 확인":"Check inputs"):(ko?won(total)+"원":"₩"+won(total))}</strong></p>
          </fieldset>
        })}</div>
        {mismatch&&<p role="status" className="mt-4 rounded-xl bg-[#fff0db] p-3 text-sm font-bold leading-6 text-[#6a3b17]">{ko?"선택한 두 서비스의 종류 또는 요금 단위가 다릅니다. 총액은 표시하지만 어느 쪽이 유리한지 단정할 수 없습니다.":"The selected rates have different service types or billing units. Totals are shown, but they are not directly comparable."}</p>}
        {totalA!==null&&totalB!==null&&!mismatch&&<p aria-live="polite" className="mt-4 rounded-xl bg-[#e6f0e5] p-4 text-sm font-bold leading-6 text-[#304a34]">{ko?"입력 총액 차이: "+won(Math.abs(totalA-totalB))+"원. 이용 조건과 서비스 범위가 같은 경우에만 참고하세요.":"Difference between entered totals: ₩"+won(Math.abs(totalA-totalB))+". Meaningful only if conditions and scope match."}</p>}
        <p className="mt-4 text-xs leading-6 text-[#66574d]">{ko?"계산식: 단위당 기본 요금 × 수량 + 전체 추가 비용. 실제 금액은 업체의 확정 견적을 확인해야 합니다. 최대 366개 이용 단위와 항목당 1,000만원까지 계산할 수 있습니다.":"Formula: base rate × quantity + combined extras. Confirm a final quote with each provider. The calculator accepts up to 366 billing units and KRW 10 million per amount field."}</p>
      </section>

      <section aria-labelledby="before-booking-title" className="mt-12">
        <h2 id="before-booking-title" className="text-3xl font-black">{ko?"예약 전 비교 체크리스트":"Before booking: compare more than price"}</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {[
            {title:ko?"미용":"Grooming",items:ko?["목욕·위생·전체컷·얼굴컷 중 실제 필요한 항목","몸무게, 견종 분류, 털 엉킴 및 기장 추가비","미용 중 스트레스나 안전 문제 발생 시 중단·추가비 안내"]:["Which services are included: bath, hygiene trim, clipping or face trim?","Weight, breed category, coat matting and length surcharge","Stopping and billing policy if stress or welfare concerns arise"]},
            {title:ko?"호텔":"Boarding",items:ko?["1박의 정확한 입실·퇴실 시간과 연장·성수기 요금","개별 휴식 공간, 야간 보호 방식, 긴급 연락 절차","먹던 사료·준비물·접종 기록·취소 규정"]:["Exact check-in and check-out times, overtime and seasonal rates","Rest space, overnight care arrangements and emergency contacts","Food, supplies, vaccination records and cancellation terms"]},
            {title:ko?"유치원·돌봄":"Daycare",items:ko?["몇 시간인지, 정기권 유효기간·횟수 차감 규칙","입학 상담, 체중·성향·다른 동물과 분리 가능 여부","셔틀·식사·주말 이용료 및 취소·환불 조건"]:["Hours, pass expiry and visit deductions","Admission assessment, weight, temperament and separation options","Transport, meals, weekend charges and cancellation terms"]}
          ].map(card=><article key={card.title} className="rounded-2xl border border-[#eadfd3] bg-white p-5"><h3 className="font-black text-xl text-[#694831]">{card.title}</h3><ul className="mt-4 space-y-3 text-sm leading-6 text-[#66574d]">{card.items.map(item=><li className="flex gap-2" key={item}><span aria-hidden="true" className="font-bold text-[#397252]">✓</span><span>{item}</span></li>)}</ul></article>)}
        </div>
        <p className="mt-5 text-sm leading-7 text-[#66574d]">{ko?"이 페이지는 표준화된 정보 비교를 위한 자료입니다. 가격 정보가 바뀌었거나 누락된 경우 포피츠 문의하기를 통해 공개된 요금표의 링크를 알려주세요. 예약, 의료·안전 판단 및 업체 선택은 각 보호자가 최신 정보를 확인해 결정해야 합니다.":"This page supports structured information comparison. If a public rate changes or is missing, you can send the public schedule link through FourFeetz contact. Guardians should verify current details before making booking, medical, safety or provider decisions."}</p>
      </section>
    </div>
  </main>;
}
