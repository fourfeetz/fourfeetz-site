"use client";

import { useState } from "react";
import DecisionWorksheet from "@/components/pet-life/DecisionWorksheet";
import {visitCost} from "@/lib/pet-life/decisionCosts";

type Localized = readonly [string, string];
type Category = "stay" | "play" | "learn";
type Region = "seoul" | "gyeonggi" | "busan" | "daegu" | "chungnam" | "gyeongnam" | "jeonnam";
type Facility = {
  id: string;
  name: Localized;
  region: Region;
  address: Localized;
  phone?: string;
  source: string;
  categories: Category[];
  size?: Localized;
  facility?: Localized;
  overnight?: Localized;
  hours?: Localized;
  conditions?: Localized;
  fee?: Localized;
};

const REGIONS: Record<Region, Localized> = {
  seoul: ["서울", "Seoul"], gyeonggi: ["경기", "Gyeonggi"],
  busan: ["부산", "Busan"], daegu: ["대구", "Daegu"],
  chungnam: ["충남", "South Chungcheong"], gyeongnam: ["경남", "South Gyeongsang"],
  jeonnam: ["전남", "South Jeolla"],
};

const CATEGORIES: Record<Category, Localized> = {
  stay: ["반려견 호텔·위탁", "Dog boarding"],
  play: ["카페·놀이터", "Cafe & play"],
  learn: ["유치원·훈련소", "Daycare & training"],
};

// Official provider or municipal pages checked 2027-01-01. Not live availability.
const FACILITIES: Facility[] = [
  {
    "id": "eden",
    "name": [
      "에덴독파크",
      "Eden Dog Park"
    ],
    "region": "chungnam",
    "address": [
      "충남 아산시",
      "Asan, South Chungcheong"
    ],
    "source": "https://edendog.co.kr/",
    "categories": [
      "stay",
      "play",
      "learn"
    ],
    "size": [
      "체중별 구역 및 요금 구분",
      "Weight-based play zones and fees"
    ],
    "facility": [
      "천연잔디 운동장, 카페, 계절 수영장",
      "Grass play areas, cafe, seasonal pool"
    ],
    "overnight": [
      "호텔 운영",
      "Boarding offered"
    ],
    "hours": [
      "놀이터 11:00–18:00, 휴무 확인",
      "Play area 11:00–18:00; check closures"
    ],
    "conditions": [
      "호텔 사전 예약 및 첫 이용 항체가 검사 안내",
      "Boarding reservation and first-visit antibody test guidance"
    ],
    "fee": [
      "놀이터 반려인 5,000원 + 반려견 5,000~10,000원(체중별); 호텔 40,000원/일; 훈련 위탁 700,000원/월(3~5개월)",
      "Park: ₩5,000/person plus ₩5,000–10,000/dog by weight; boarding ₩40,000/day; training boarding ₩700,000/month (3–5 months)"
    ]
  },
  {
    "id": "ats",
    "name": [
      "ATS 반려동물훈련학교",
      "ATS Pet Training School"
    ],
    "region": "gyeonggi",
    "address": [
      "경기 용인시 처인구 모현읍 초부로 84-41",
      "84-41 Chobu-ro, Mohyeon-eup, Yongin"
    ],
    "phone": "010-3294-7665",
    "source": "https://atsacademy.imweb.me/",
    "categories": [
      "stay",
      "learn"
    ],
    "size": [
      "체중별 이용 조건 확인",
      "Check weight-based eligibility"
    ],
    "facility": [
      "개별 견사, 실내외 운동, 보호자 교육",
      "Individual kennels, indoor/outdoor activity, owner education"
    ],
    "overnight": [
      "호텔 운영",
      "Boarding offered"
    ],
    "conditions": [
      "훈련 목적·반려견 성향별 상담",
      "Consult on training goals and temperament"
    ]
  },
  {
    "id": "handsdog",
    "name": [
      "핸즈독",
      "Hands Dog"
    ],
    "region": "gyeongnam",
    "address": [
      "경남 양산시 물금읍 야리로 27-31 행복빌딩 4–5층",
      "4–5F, Haengbok Building, 27-31 Yari-ro, Yangsan"
    ],
    "phone": "070-8287-1091",
    "source": "https://www.handsdog.co.kr/24",
    "categories": [
      "stay",
      "learn"
    ],
    "facility": [
      "실내외 활동 공간, 개별 수면공간",
      "Indoor/outdoor activity and individual sleep rooms"
    ],
    "overnight": [
      "호텔 운영",
      "Boarding offered"
    ],
    "hours": [
      "호텔 접수 08:00–20:00, 유치원 평일",
      "Hotel desk 08:00–20:00; weekday daycare"
    ],
    "conditions": [
      "예약·반려견 조건 및 야간 관리 방식 확인",
      "Check booking, eligibility and overnight staffing"
    ]
  },
  {
    "id": "mungsholic",
    "name": [
      "멍쓰홀릭 안산",
      "Mungsholic Ansan"
    ],
    "region": "gyeonggi",
    "address": [
      "경기 안산시 상록구 해양4로 26 12층 1208호",
      "Room 1208, 12F, 26 Haeyang 4-ro, Ansan"
    ],
    "source": "https://mungsholic.com/hotelling",
    "categories": [
      "stay",
      "learn"
    ],
    "size": [
      "호텔 공개 요금 1~10kg 기준; 기타 체중 문의",
      "Published boarding rates for 1–10 kg; ask about other weights"
    ],
    "facility": [
      "실내 유치원 및 호텔",
      "Indoor daycare and boarding"
    ],
    "overnight": [
      "호텔 운영",
      "Boarding offered"
    ],
    "hours": [
      "평일 07:30–20:00, 주말·공휴일 11:30–20:00(입퇴실)",
      "Check-in/out: weekdays 07:30–20:00; weekends & holidays 11:30–20:00"
    ],
    "conditions": [
      "사전 테스트·예약, 사료·간식 지참",
      "Prior assessment and reservation; bring food/snacks"
    ],
    "fee": [
      "호텔 24시간당 1~5kg 미만 40,000원, 5~10kg 50,000원; 데이케어 4,500원/시간",
      "Boarding per 24h: 1–<5 kg ₩40,000; 5–10 kg ₩50,000; daycare ₩4,500/hour"
    ]
  },
  {
    "id": "mungdol",
    "name": [
      "멍돌하우스",
      "Mungdol House"
    ],
    "region": "seoul",
    "address": [
      "서울 송파구 문정로1길 26",
      "26 Munjeong-ro 1-gil, Songpa-gu, Seoul"
    ],
    "phone": "070-7818-3899",
    "source": "https://www.mungdolhouse.com/",
    "categories": [
      "stay",
      "learn"
    ],
    "facility": [
      "실내 교육, 연결된 야외 운동장, 별도 수면공간",
      "Indoor training, adjoining outdoor play area, separate sleep spaces"
    ],
    "overnight": [
      "호텔 운영",
      "Boarding offered"
    ],
    "hours": [
      "평일 07:30–19:30, 주말·공휴일 09:30–19:30",
      "Weekdays 07:30–19:30; weekends/holidays 09:30–19:30"
    ],
    "conditions": [
      "케이지 옵션·반려견 성향 상담",
      "Ask about sleep arrangements and dog temperament"
    ]
  },
  {
    "id": "dogtree",
    "name": [
      "도그앤트리 순천",
      "Dog & Tree Suncheon"
    ],
    "region": "jeonnam",
    "address": [
      "전남 순천시 해룡면 선창길 45",
      "45 Seonchang-gil, Haeryong-myeon, Suncheon"
    ],
    "phone": "0507-1407-0451",
    "source": "https://dogntree.com/bbs/sub/subpage_04_001.php",
    "categories": [
      "play"
    ],
    "size": [
      "체중별 반려견 입장료",
      "Dog admission by weight"
    ],
    "facility": [
      "실내 카페, 야외 잔디 운동장",
      "Indoor cafe and outdoor grass play area"
    ],
    "hours": [
      "11:00–18:00, 주문 마감 17:00",
      "11:00–18:00; last order 17:00"
    ],
    "conditions": [
      "반려인 1인 1음료 또는 음료 미주문 입장료",
      "One drink per person or admission fee if not ordering"
    ],
    "fee": [
      "반려인 음료 미주문 6,000원; 반려견 6,000~11,000원(체중별)",
      "₩6,000/person without a drink; ₩6,000–11,000/dog by weight"
    ]
  },
  {
    "id": "dongjak",
    "name": [
      "동작반려견공원",
      "Dongjak Dog Park"
    ],
    "region": "seoul",
    "address": [
      "서울 동작구 노량진동 24-10",
      "24-10 Noryangjin-dong, Dongjak-gu, Seoul"
    ],
    "source": "https://mediahub.seoul.go.kr/archives/2017402",
    "categories": [
      "play"
    ],
    "size": [
      "대형견과 중소형견 구역 분리",
      "Separate large and small/medium dog zones"
    ],
    "facility": [
      "야외 공원",
      "Outdoor park"
    ],
    "hours": [
      "시 공개 안내 24시간, 방문 전 최신 안내 확인",
      "City guide lists 24 hours; check current notices first"
    ],
    "conditions": [
      "동물등록 및 PetPass QR 안내 확인",
      "Check dog registration and PetPass QR guidance"
    ]
  },
  {
    "id": "wausan",
    "name": [
      "와우산 여가녹지 반려견 놀이터",
      "Wausan Dog Playground"
    ],
    "region": "busan",
    "address": [
      "부산 해운대구 좌동 산133-1",
      "San 133-1 Jwa-dong, Haeundae-gu, Busan"
    ],
    "phone": "051-749-4547",
    "source": "https://www.busan.go.kr/park/pet02",
    "categories": [
      "play"
    ],
    "size": [
      "중소형견",
      "Small/medium dogs"
    ],
    "facility": [
      "야외 공공 놀이터",
      "Outdoor public dog playground"
    ],
    "hours": [
      "시 안내 24시간, 현장 공지 확인",
      "City guide lists 24 hours; check local notices"
    ],
    "conditions": [
      "공공 놀이터 이용 수칙 확인",
      "Check public dog park rules"
    ]
  },
  {
    "id": "donggu",
    "name": [
      "동구 반려견 놀이터",
      "Dong-gu Dog Playground"
    ],
    "region": "busan",
    "address": [
      "부산 동구 수정동 711-1 수정산 가족체육공원",
      "711-1 Sujeong-dong, Dong-gu, Busan"
    ],
    "phone": "051-440-4521",
    "source": "https://www.busan.go.kr/park/pet02",
    "categories": [
      "play"
    ],
    "size": [
      "중소형견",
      "Small/medium dogs"
    ],
    "facility": [
      "야외 공공 놀이터",
      "Outdoor public dog playground"
    ],
    "hours": [
      "시 안내 24시간, 현장 공지 확인",
      "City guide lists 24 hours; check local notices"
    ],
    "conditions": [
      "공공 놀이터 이용 수칙 확인",
      "Check public dog park rules"
    ]
  },
  {
    "id": "dalseo",
    "name": [
      "달서반려견놀이터",
      "Dalseo Pet Playground"
    ],
    "region": "daegu",
    "address": [
      "대구 달서구 성서공단로 287",
      "287 Seongseogongdan-ro, Dalseo-gu, Daegu"
    ],
    "phone": "053-716-1314",
    "source": "https://dalseoppg.com/",
    "categories": [
      "play"
    ],
    "size": [
      "중소형견·대형견 분리",
      "Separate small/medium and large dog zones"
    ],
    "facility": [
      "야외 놀이터, 펫카페, 산책로",
      "Outdoor play areas, pet cafe, walking paths"
    ],
    "hours": [
      "동절기 09:00–17:00, 매표 마감 16:00, 월요일 휴무; 특별 휴장 확인",
      "Winter 09:00–17:00, ticketing until 16:00, Mondays closed; check special closures"
    ],
    "conditions": [
      "동물등록 확인 및 온라인 예약 안내",
      "Dog registration verification and online reservations"
    ]
  },
  {
    "id": "banryeomaru",
    "name": [
      "반려마루 여주 힐링파크",
      "Banryeomaru Yeoju Healing Park"
    ],
    "region": "gyeonggi",
    "address": [
      "경기 여주시 명품1로 1-2",
      "1-2 Myeongpum 1-ro, Yeoju"
    ],
    "phone": "031-881-1800",
    "source": "https://banryeomaru.kr/healing/information",
    "categories": [
      "play"
    ],
    "size": [
      "소형: 체고 40cm 미만 및 12kg 미만, 그 외 중대형",
      "Small: under 40 cm AND under 12 kg; otherwise medium/large"
    ],
    "facility": [
      "야외 운동장, 스포츠 공간, 계절 수영장",
      "Outdoor play and sport areas, seasonal pool"
    ],
    "hours": [
      "10:00–18:00, 월요일·지정 휴일 휴장; 계절·기상 변동",
      "10:00–18:00; Mondays/designated holidays closed; varies by season/weather"
    ],
    "conditions": [
      "구역 기준과 시설별 예약·이용안내 확인",
      "Check size categories, facility rules and reservations"
    ]
  }
];

export default function FacilityFinder({ language }: { language: "ko" | "en" }) {
  const index = language === "ko" ? 0 : 1;
  const t = (ko: string, en: string) => index === 0 ? ko : en;
  const [region, setRegion] = useState<Region | "all">("all");
  const [category, setCategory] = useState<Category | "all">("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [notice,setNotice]=useState("");
 const [purpose,setPurpose]=useState<"stay"|"play"|"learn"|"training">("stay");
 const [units,setUnits]=useState("3");
 const [weight,setWeight]=useState("4");
 const [people,setPeople]=useState("1");
 const u=Number(units),w=Number(weight),p=Number(people);
 const estimate=(item:Facility)=>visitCost(item.id,purpose,u,w,p);
 const estimated=(item:Facility)=>{const q=estimate(item);if(!q)return t("해당 조건의 공개 요금 미확인","No published rate for these conditions");const money=(v:number)=>"₩"+v.toLocaleString("ko-KR");return money(q[0])+(q[0]!==q[1]?"–"+money(q[1]):"");};
  const unknown = t("공개 정보 없음 · 업체 확인", "Not disclosed; confirm with provider");
  const value = (field?: Localized) => field ? field[index] : unknown;
  const names = (item: Facility) => item.categories.map((key) => CATEGORIES[key][index]).join(" · ");
  const results = FACILITIES.filter((item) => {
    if (region !== "all" && item.region !== region) return false;
    if (category !== "all" && !item.categories.includes(category)) return false;
    const needle = query.trim().toLowerCase();
    const haystack = [...item.name, ...item.address, ...REGIONS[item.region], ...item.categories.flatMap((key) => CATEGORIES[key])].join(" ").toLowerCase();
    return !needle || needle.split(/\s+/).every((word) => haystack.includes(word));
  });
  const comparison = FACILITIES.filter((item) => selected.includes(item.id));

  function toggle(id: string) {
    if (!selected.includes(id) && selected.length >= 3) {
      setNotice(t("최대 세 곳까지 비교할 수 있습니다. 기존 선택을 해제해 주세요.", "Compare up to three facilities. Remove one to add another."));
      return;
    }
    setNotice("");
    setSelected((prev) => prev.includes(id) ? prev.filter((key) => key !== id) : [...prev, id]);
  }

  const rows = [
    { label: t("서비스", "Services"), get: (item: Facility) => names(item) },
    { label: t("지역·주소", "Location"), get: (item: Facility) => item.address[index] },
    { label: t("입장·체중 기준", "Eligibility & size"), get: (item: Facility) => value(item.size) },
    { label: t("시설", "Facilities"), get: (item: Facility) => value(item.facility) },
    { label: t("숙박 위탁", "Overnight boarding"), get: (item: Facility) => item.overnight ? value(item.overnight) : t("공개 안내 없음", "Not advertised") },
    { label: t("운영 시간", "Published hours"), get: (item: Facility) => value(item.hours) },
    { label: t("이용 조건", "Service conditions"), get: (item: Facility) => value(item.conditions) },
    { label: t("공개 요금 예시", "Published fee examples"), get: (item: Facility) => value(item.fee) },
    { label: t("입력 조건 비용 참고", "Cost for entered plan"), get: (item: Facility) => estimated(item) },
    { label: t("연락처", "Phone"), get: (item: Facility) => item.phone ?? unknown },
  ];
  const card = "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm";
  const input = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600";
  const link = "inline-flex rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600";

  return (
    <main className="mx-auto max-w-7xl space-y-7 px-5 py-10 text-slate-900 sm:px-8 sm:py-14" aria-label={t("반려동물 여가 시설 찾기", "Pet facility finder")}>
      <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-700 p-6 text-white sm:p-8">
        <p className="mb-2 text-sm font-semibold tracking-wide text-teal-200">{t("포피츠 펫라이프 · 시설 정보", "FOURFEETZ PET LIFE · LOCAL FACILITIES")}</p>
        <h1 className="text-3xl font-black sm:text-4xl">{t("반려동물 시설 찾기", "Pet Facilities & Activities")}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-100">{t("호텔·카페·운동장·유치원·훈련소를 지역과 이용 목적에 맞춰 찾고 실제 공개 조건을 비교하세요. 현재 일부 지역의 공식 공개 시설부터 안내합니다.", "Find boarding, cafes, parks, daycare and training by region and purpose. Compare published service details. This starter directory covers selected regions of Korea only.")}</p>
      </div>

      <div className={card}>
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="space-y-1 text-sm font-semibold">
            <span>{t("지역", "Region")}</span>
            <select className={input} value={region} onChange={(event) => setRegion(event.target.value as Region | "all")}>
              <option value="all">{t("전체 등록 지역", "All listed regions")}</option>
              {(Object.keys(REGIONS) as Region[]).map((key) => <option key={key} value={key}>{REGIONS[key][index]}</option>)}
            </select>
          </label>
          <label className="space-y-1 text-sm font-semibold">
            <span>{t("시설 종류", "Facility type")}</span>
            <select className={input} value={category} onChange={(event) => setCategory(event.target.value as Category | "all")}>
              <option value="all">{t("모든 시설", "All categories")}</option>
              {(Object.keys(CATEGORIES) as Category[]).map((key) => <option key={key} value={key}>{CATEGORIES[key][index]}</option>)}
            </select>
          </label>
          <label className="space-y-1 text-sm font-semibold">
            <span>{t("시설명·주소", "Name or address")}</span>
            <input className={input} type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t("예: 부산 해운대", "e.g. Busan Haeundae")} />
          </label>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <span aria-live="polite" className="text-sm font-semibold">{t(`검색 결과 ${results.length}곳`, `${results.length} matching facilities`)}</span>
          <button type="button" className={link} onClick={() => { setRegion("all"); setCategory("all"); setQuery(""); }}>{t("필터 초기화", "Reset filters")}</button>
        </div>
      </div>

      <section className={card}><p className="text-xs font-bold tracking-widest text-teal-800">FOURFEETZ · TRIP COST</p><h2 className="mt-2 text-xl font-bold">{t("내 이용 조건으로 비용 계산","Calculate a visit based on your plans")}</h2><div className="mt-4 grid gap-3 sm:grid-cols-4">
 <label className="text-sm font-bold">{t("이용 목적","Service")}<select className={input} value={purpose} onChange={e=>{const v=e.target.value as typeof purpose;setPurpose(v);setUnits(v==="training"?"3":"1");}}><option value="stay">{t("호텔 24시간/일","Boarding day / 24h")}</option><option value="play">{t("놀이터·카페 (음료 미주문 입장)","Play/cafe (admission without drinks)")}</option><option value="learn">{t("유치원 시간 단위","Hourly daycare")}</option><option value="training">{t("훈련 위탁 월 단위","Monthly training boarding")}</option></select></label>
 <label className="text-sm font-bold">{purpose==="stay"?t("이용 일수","Days"):purpose==="play"?t("방문 횟수","Visits"):purpose==="training"?t("개월 (3~5개월)","Months (3–5)"):t("이용 시간","Hours")}<input className={input} type="number" min="1" max="365" step="1" value={units} onChange={e=>setUnits(e.target.value)}/></label>
 <label className="text-sm font-bold">{t("반려견 체중 (kg)","Dog weight (kg)")}<input className={input} type="number" min="0.1" max="100" step="0.1" value={weight} onChange={e=>setWeight(e.target.value)}/></label>
 {purpose==="play"&&<label className="text-sm font-bold">{t("보호자 인원","People")}<input className={input} type="number" min="1" max="20" step="1" value={people} onChange={e=>setPeople(e.target.value)}/></label>}
 </div><p className="mt-3 text-sm leading-6 text-slate-600">{t("반려견 1마리의 공개 요금 기준 참고 금액입니다. 세금·추가금·예약 가능 여부 제외. 체중별 정확한 가격이 확인되지 않으면 공개 범위를 표시합니다. 숙박일/24시간 단위와 이용 가능 체중은 시설에 확인하세요.","Reference for one dog using published rates. Excludes taxes, extras and availability. Where exact weight-tier rates are unknown, a published range is shown. Confirm day/24-hour definitions and eligibility with the provider.")}</p>
 <div className="mt-3 grid gap-2 sm:grid-cols-2">{results.filter(item=>estimate(item)!==null).map(item=><div key={item.id} className="rounded-lg bg-teal-50 p-3 text-sm"><b>{item.name[index]}</b><p className="font-bold" aria-live="polite">{estimated(item)}</p><a className="underline" href={item.source} target="_blank" rel="noopener noreferrer">{t("요금 출처","Rate source")} ↗</a></div>)}</div>
 {!results.some(item=>estimate(item)!==null)&&<p className="mt-3 text-sm font-semibold">{t("검색 결과 중 계산 가능한 공개 요금이 없습니다. 직접 견적을 받아 아래 선택표에서 비교하세요.","No calculable published rates in these results. Compare confirmed quotes in the decision sheet below.")}</p>}<a className="mt-3 inline-block text-sm font-bold underline" href={(index===0?"/ko":"")+"/pet-life/local-prices"}>{t("반려생활 지역별 추가 요금 자료","More regional pet service prices")} →</a></section>
 <div className="rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm leading-relaxed text-teal-950">
        <strong>{t("비교 방법", "How to compare")}</strong>{" "}
        {t("최대 3곳을 선택하면 공개 정보가 표로 정리됩니다. 호텔은 숙박 단위, 카페·놀이터는 입장 단위, 교육은 시간·월 단위가 달라 단순 가격 순위로 비교할 수 없습니다.", "Select up to three facilities to compare published details. Overnight, admission, hourly and monthly fees represent different services and are not directly comparable.")}
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span aria-live="polite" className="font-bold">{selected.length}/3 {t("선택", "selected")}</span>
          {selected.length > 0 && <button type="button" className={link} onClick={() => { setSelected([]); setNotice(""); }}>{t("모두 해제", "Clear selection")}</button>}
          {selected.length > 0 && <a className={link} href="#facility-comparison">{t("비교표 보기", "View comparison")}</a>}
        </div>
        {notice && <p role="status" className="mt-2">{notice}</p>}
      </div>

      {results.length === 0 ? (
        <div className={card}>
          <p className="font-semibold">{t("현재 등록 정보에 해당 시설이 없습니다.", "No matching entries in our current directory.")}</p>
          <p className="mt-2 text-sm text-slate-600">{t("검색어와 필터를 바꾸거나 아래 공식 검색처를 이용하세요. 지역 내 시설이 없다는 뜻은 아닙니다.", "Try different filters or the official directories below. This does not mean no facility exists in the area.")}</p>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {results.map((item) => (
            <article key={item.id} className={card + " flex min-w-0 flex-col gap-3"}>
              <div className="flex flex-wrap gap-2">
                {item.categories.map((key) => <span key={key} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">{CATEGORIES[key][index]}</span>)}
                <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">{REGIONS[item.region][index]}</span>
              </div>
              <h3 className="text-xl font-bold">{item.name[index]}</h3>
              <p className="text-sm text-slate-600">{item.address[index]}</p>
              <dl className="grid gap-2 text-sm leading-relaxed">
                {rows.filter((row) => ![t("지역·주소", "Location"),t("서비스", "Services"),t("연락처", "Phone")].includes(row.label)).map((row) => (
                  <div key={row.label} className="border-t border-slate-100 pt-2">
                    <dt className="font-semibold text-slate-700">{row.label}</dt>
                    <dd className="text-slate-600">{row.get(item)}</dd>
                  </div>
                ))}
                <div className="border-t border-slate-100 pt-2"><dt className="font-semibold">{t("공개 연락처", "Published phone")}</dt><dd>{item.phone ?? unknown}</dd></div>
              </dl>
              <div className="mt-auto flex flex-wrap gap-2">
                {item.phone && <a className={link} href={"tel:" + item.phone.replace(/[^0-9+]/g, "")}>{t("전화", "Call")}</a>}
                <a className={link} target="_blank" rel="noopener noreferrer" href={(index===0?"https://map.naver.com/p/search/":"https://www.google.com/maps/search/?api=1&query=") + encodeURIComponent(item.name[0] + " " + item.address[0])}>{t("지도 검색", "Map search")}</a>
                <a className={link} target="_blank" rel="noopener noreferrer" href={item.source}>{t("공식 출처", "Official source")}</a>
              </div>
              <p className="text-xs text-slate-500">{t("공개 자료 확인일", "Public source checked")}: 2027-01-01</p>
              <label className="flex items-center gap-2 rounded-lg bg-slate-50 p-3 text-sm font-semibold">
                <input type="checkbox" checked={selected.includes(item.id)} onChange={() => toggle(item.id)} className="h-4 w-4 accent-teal-700" />
                {t("이 시설 비교에 추가", "Include this facility in comparison")}
              </label>
            </article>
          ))}
        </div>
      )}

      {comparison.length > 0 && <section id="facility-comparison" className={card + " scroll-mt-24"} aria-label={t("시설 비교표", "Facility comparison")}>
        <h3 className="text-xl font-bold">{t("선택 시설 비교", "Compare selected facilities")}</h3>
        <p className="mt-2 text-sm text-slate-600">{t("공개 자료 기준이며 우열·실시간 운영·예약 가능 여부를 보장하지 않습니다.", "Based on published information; not a ranking or a guarantee of current operations or availability.")}</p>
        <div className="mt-4 overflow-x-auto" tabIndex={0} aria-label={t("좌우 스크롤 가능한 비교표", "Horizontally scrollable comparison table")}>
          <table className="min-w-[560px] w-full border-collapse text-left text-sm">
            <thead><tr className="bg-slate-100"><th scope="col" className="p-3">{t("비교 항목", "Criteria")}</th>{comparison.map((item) => <th scope="col" key={item.id} className="min-w-[150px] p-3">{item.name[index]}</th>)}</tr></thead>
            <tbody>
              {rows.map((row) => <tr key={row.label} className="border-b border-slate-200"><th scope="row" className="p-3 align-top font-semibold text-slate-700">{row.label}</th>{comparison.map((item) => <td key={item.id} className="p-3 align-top leading-relaxed">{row.get(item)}</td>)}</tr>)}
              <tr><th scope="row" className="p-3">{t("출처", "Source")}</th>{comparison.map((item) => <td key={item.id} className="p-3"><a className="font-semibold text-teal-800 underline" target="_blank" rel="noopener noreferrer" href={item.source}>{t("공식 안내", "Official listing")}</a><br/><span className="text-xs text-slate-500">2027-01-01</span></td>)}</tr>
            </tbody>
          </table>
        </div>
      </section>}

      <DecisionWorksheet language={language} category="stay"/><div className={card}>
        <h3 className="text-xl font-bold">{t("방문·예약 전에 확인할 것", "Before visiting or booking")}</h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
          <li>{t("호텔·유치원: 동물위탁관리업 등록 여부, 야간 상주 여부, 개별 휴식 공간, 응급 시 이송 계획, 예방접종 및 취소 조건.", "Boarding/daycare: check animal boarding registration, overnight staffing, rest space, emergency procedures, vaccination and cancellation policies.")}</li>
          <li>{t("카페·놀이터: 입장 체중/연령, 동물등록, 목줄 및 맹견 규칙, 실내외 분리 구역, 날씨에 따른 휴장.", "Cafes/playgrounds: weight and age limits, dog registration, leash and regulated-breed rules, separate areas and weather closures.")}</li>
          <li>{t("훈련소: 교육 방식, 보호자 참여, 훈련 과정 공개, 환불 및 중도 종료 조건. 특정 교육 효과는 보장되지 않습니다.", "Training: ask about methods, owner involvement, transparency, refunds and early termination. No training result is guaranteed.")}</li>
          <li>{t("공개 요금은 예시입니다. 견종·체중·시즌·추가 서비스와 세금·할인에 따라 달라질 수 있으니 최종 견적을 확인하세요.", "Rates are examples. Confirm final pricing, including breed/weight, season, optional services, taxes and discounts.")}</li>
        </ul>
        <h4 className="mt-6 font-bold">{t("다른 지역의 시설 찾기", "Find other areas")}</h4>
        <div className="mt-3 flex flex-wrap gap-2">
          <a href="https://www.animal.go.kr/" target="_blank" rel="noopener noreferrer" className={link}>{t("국가동물보호정보시스템", "National Animal Protection Information System")}</a>
          <a href="https://www.eshare.go.kr/" target="_blank" rel="noopener noreferrer" className={link}>{t("공유누리 공공시설", "Eshare public facilities")}</a>
          <a href="https://korean.visitkorea.or.kr/" target="_blank" rel="noopener noreferrer" className={link}>{t("대한민국 구석구석 관광정보", "Korea Tourism Organization")}</a>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-slate-500">{t("포피츠는 시설 운영자 또는 예약 대행사가 아닙니다. 이 목록은 공개 안내에서 선별한 정보이며 전국 전체 목록·인증·추천·협찬 순위가 아닙니다. 실제 운영, 입장 조건 및 비용은 방문 전 공식 안내에 확인하세요.", "FOURFEETZ is not a facility operator or booking agent. This selected directory is not nationwide coverage, certification, endorsement or a sponsored ranking. Confirm actual operations, entry conditions and costs before visiting.")}</p>
      </div>
    </main>
  );
}
