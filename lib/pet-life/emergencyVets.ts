export type VetRegion = keyof typeof vetRegions;
export type VetKind = "round" | "emergency" | "weekend" | "confirm";
export type VetFilter = "all" | "night" | "weekend" | "holiday" | "confirm";
type Language = "ko" | "en";
type Vet = {id:string;region:VetRegion;name:string;nameEn:string;address:string;phone:string;kind:VetKind;weekend:boolean;holiday:boolean;hours:string;hoursEn:string;source:string;extraSource:string;note:string;noteEn:string};
export const vetRegions = {
  "seoul": [
    "서울",
    "Seoul"
  ],
  "gyeonggi": [
    "경기",
    "Gyeonggi"
  ],
  "incheon": [
    "인천",
    "Incheon"
  ],
  "busan": [
    "부산",
    "Busan"
  ],
  "gyeongnam": [
    "경남",
    "South Gyeongsang"
  ],
  "ulsan": [
    "울산",
    "Ulsan"
  ],
  "daegu": [
    "대구",
    "Daegu"
  ],
  "gyeongbuk": [
    "경북",
    "North Gyeongsang"
  ],
  "daejeon": [
    "대전",
    "Daejeon"
  ],
  "sejong": [
    "세종",
    "Sejong"
  ],
  "chungnam": [
    "충남",
    "South Chungcheong"
  ],
  "chungbuk": [
    "충북",
    "North Chungcheong"
  ],
  "gwangju": [
    "광주",
    "Gwangju"
  ],
  "jeonnam": [
    "전남",
    "South Jeolla"
  ],
  "jeonbuk": [
    "전북",
    "North Jeolla"
  ],
  "gangwon": [
    "강원",
    "Gangwon"
  ],
  "jeju": [
    "제주",
    "Jeju"
  ]
} as const;
export const vetListings:Vet[] = [
  {
    "id": "seoul-snu",
    "region": "seoul",
    "name": "서울대학교 수의과대학 동물병원",
    "nameEn": "Seoul National University Veterinary Medical Teaching Hospital",
    "address": "서울 관악구 관악로 1",
    "phone": "02-880-8661",
    "kind": "emergency",
    "weekend": true,
    "holiday": true,
    "hours": "평일 일반진료 예약제 09:00–18:00. 응급의료센터 24시간 체계, 휴일은 위급한 경우 진료.",
    "hoursEn": "Routine visits by appointment 09:00–18:00 weekdays. 24-hour emergency system; only emergency care on holidays.",
    "source": "https://vmth.snu.ac.kr/treat/consultationTime.do",
    "extraSource": "https://vmth.snu.ac.kr/subject/emergencyMedicine.do",
    "note": "대표번호. 응급환자는 의뢰서 없이 접수 가능 안내; 특수동물은 별도 확인.",
    "noteEn": "Main number. Emergency cases may attend without referral; confirm exotic-pet availability."
  },
  {
    "id": "seoul-bb",
    "region": "seoul",
    "name": "비비동물병원",
    "nameEn": "BB Animal Hospital",
    "address": "서울 광진구 능동로 21 1층",
    "phone": "02-2039-7770",
    "kind": "weekend",
    "weekend": true,
    "holiday": true,
    "hours": "토요일 10:00–20:00(접수 19:15), 일요일·공휴일 10:00–18:00(접수 17:15).",
    "hoursEn": "Sat 10:00–20:00 (last intake 19:15); Sun/holidays 10:00–18:00 (last intake 17:15).",
    "source": "https://bibianimal.com/abouts/location",
    "extraSource": "",
    "note": "일반 주간 진료. 점심·회진 시간과 임시 휴무 확인.",
    "noteEn": "Routine daytime visits; check lunch, rounds and exceptional closures."
  },
  {
    "id": "gyeonggi-paul",
    "region": "gyeonggi",
    "name": "24시 폴 동물병원",
    "nameEn": "PAUL Animal Hospital",
    "address": "경기 성남시 분당구 성남대로 385 분당클리닉빌딩 1층 102호",
    "phone": "031-717-7558",
    "kind": "round",
    "weekend": true,
    "holiday": true,
    "hours": "365일 24시간 개·고양이 응급 진료 안내.",
    "hoursEn": "24/365 emergency care for dogs and cats.",
    "source": "https://paulah.co.kr/emergency/",
    "extraSource": "",
    "note": "토끼·고슴도치 등 특수동물은 주간 예약만 가능 안내.",
    "noteEn": "Exotic small pets are listed for daytime appointments only."
  },
  {
    "id": "gyeonggi-yes",
    "region": "gyeonggi",
    "name": "24시 서울YES동물병원",
    "nameEn": "Seoul YES Animal Hospital, Yongin",
    "address": "경기 용인시 수지구 현암로 81 벤포스타",
    "phone": "031-272-1313",
    "kind": "round",
    "weekend": true,
    "holiday": true,
    "hours": "야간 응급 21:30–다음 날 09:30, 연중 24시간 응급진료.",
    "hoursEn": "Night emergencies 21:30–09:30 next day; 24/365 emergency care.",
    "source": "https://www.seoulyes24.com/",
    "extraSource": "",
    "note": "일반 진료와 응급 접수 시간이 다름. 전화 확인.",
    "noteEn": "Routine and emergency intake differ. Call first."
  },
  {
    "id": "incheon-lucent",
    "region": "incheon",
    "name": "24시 루센트 동물의료센터",
    "nameEn": "Lucent Animal Medical Center",
    "address": "인천 남동구 소래역남로 20 의성빌딩 1–3층",
    "phone": "032-423-7588",
    "kind": "round",
    "weekend": true,
    "holiday": true,
    "hours": "주간 09:00–21:00, 야간 21:00–09:00. 연중 24시간.",
    "hoursEn": "Day 09:00–21:00; overnight 21:00–09:00; 24/365.",
    "source": "https://lucentamc.co.kr/",
    "extraSource": "",
    "note": "당일 응급 접수 가능 여부 전화 확인.",
    "noteEn": "Confirm current emergency intake by phone."
  },
  {
    "id": "incheon-yeonhui",
    "region": "incheon",
    "name": "24시연희동물의료센터",
    "nameEn": "Yeonhui Animal Medical Center",
    "address": "인천 연수구 청능대로 93 3층 301-1호",
    "phone": "032-821-8088",
    "kind": "round",
    "weekend": true,
    "holiday": true,
    "hours": "주간 09:00–22:00, 야간 22:00–09:00, 공휴일 24시간.",
    "hoursEn": "Day 09:00–22:00; night 22:00–09:00; holidays 24 hours.",
    "source": "https://24yhamc.co.kr/location",
    "extraSource": "",
    "note": "회진 중 응급환자만 접수 가능 안내.",
    "noteEn": "Emergency cases only during rounds."
  },
  {
    "id": "busan-un",
    "region": "busan",
    "name": "24시 UN동물의료센터",
    "nameEn": "UN Animal Medical Center",
    "address": "부산 남구 수영로 221",
    "phone": "051-624-2475",
    "kind": "round",
    "weekend": true,
    "holiday": true,
    "hours": "365일 24시간 응급진료. 심야 응급팀 운영.",
    "hoursEn": "Emergency care 24/365; overnight emergency team.",
    "source": "https://unamc24.com/about/location",
    "extraSource": "https://unamc24.com/center.introduction/night.emergency.center",
    "note": "응급 접수 및 야간 비용은 전화 확인.",
    "noteEn": "Confirm intake and after-hours fees."
  },
  {
    "id": "busan-yeonsan",
    "region": "busan",
    "name": "24시 연산동물의료센터",
    "nameEn": "Yeonsan Animal Medical Center",
    "address": "부산 연제구 연수로 135 1층",
    "phone": "051-791-0175",
    "kind": "round",
    "weekend": true,
    "holiday": true,
    "hours": "주간 10:00–21:30, 야간 21:30–10:00. 24시간 응급 안내.",
    "hoursEn": "Day 10:00–21:30; night 21:30–10:00; 24-hour emergency service.",
    "source": "https://www.ysamc24.co.kr/sub/about/directions.php",
    "extraSource": "",
    "note": "야간·응급 추가 진료비 안내.",
    "noteEn": "Emergency/after-hours surcharge may apply."
  },
  {
    "id": "busan-neuro",
    "region": "busan",
    "name": "뉴로동물의료센터24시",
    "nameEn": "Neuro Animal Medical Center",
    "address": "부산 연제구 중앙대로 1084 진도사옥 2–3층",
    "phone": "051-711-8253",
    "kind": "round",
    "weekend": true,
    "holiday": true,
    "hours": "연중 24시간, 21:00–09:00 야간 진료.",
    "hoursEn": "24/365; night 21:00–09:00.",
    "source": "https://neuroamc.com/place",
    "extraSource": "",
    "note": "2차 병원 응급 접수·대기 여부 전화 확인.",
    "noteEn": "Referral center; confirm intake and wait time."
  },
  {
    "id": "gimhae-reuel",
    "region": "gyeongnam",
    "name": "김해 24시 르엘동물의료센터",
    "nameEn": "Reuel Animal Medical Center, Gimhae",
    "address": "경남 김해시 신문동 (장유로 412 2층 주소는 전화 재확인)",
    "phone": "055-724-0737",
    "kind": "confirm",
    "weekend": false,
    "holiday": false,
    "hours": "국가동물보호정보시스템에 등록된 상호·전화 확인. 최신 진료시간은 직접 확인하지 못함.",
    "hoursEn": "Name and phone found in the national registry; current clinic hours not independently verified.",
    "source": "https://www.animal.go.kr/front/awtis/shop/hospitalList.do?menuNo=5000000026&searchUprCd=6480000&pageSize=500",
    "extraSource": "https://blog.naver.com/lelamc/224424785530",
    "note": "상호에 24시가 있어도 접수 가능을 보장하지 않습니다. 반드시 전화.",
    "noteEn": "A name containing 24h is not proof of current intake. Call before going."
  },
  {
    "id": "gyeongnam-changwon",
    "region": "gyeongnam",
    "name": "24시 창원2차동물의료원",
    "nameEn": "Changwon 24-hour Animal Medical Center",
    "address": "경남 창원시 의창구 명서동 (정확한 도로명 주소 전화 확인)",
    "phone": "055-719-3119",
    "kind": "confirm",
    "weekend": false,
    "holiday": false,
    "hours": "국가동물보호정보시스템 등록 상호·전화. 진료시간 미확인.",
    "hoursEn": "Registry name and phone; hours unverified.",
    "source": "https://www.animal.go.kr/front/awtis/shop/hospitalList.do?menuNo=5000000026&searchUprCd=6480000&pageSize=500",
    "extraSource": "",
    "note": "야간·응급 접수 가능 여부와 주소를 먼저 확인.",
    "noteEn": "Call to confirm emergency intake and exact address."
  },
  {
    "id": "gyeongnam-yangsan",
    "region": "gyeongnam",
    "name": "에스동물메디컬센터 양산점",
    "nameEn": "S Animal Medical Center, Yangsan",
    "address": "경남 양산시 물금읍 증산역로 174 일선프라자 2층",
    "phone": "055-382-2475",
    "kind": "weekend",
    "weekend": true,
    "holiday": false,
    "hours": "10:00–19:30(접수 19:00), 점심 13:30–14:30. 주말 진료 안내, 명절 당일 휴무.",
    "hoursEn": "10:00–19:30, last intake 19:00; break 13:30–14:30. Weekend service listed; closed on major holiday day.",
    "source": "https://www.24samc.co.kr/yangsan",
    "extraSource": "https://www.24samc.co.kr/qna",
    "note": "24시간 센터가 아니므로 심야 응급 이용 전 대안 확인.",
    "noteEn": "Not a 24-hour branch. Confirm alternatives for night emergencies."
  },
  {
    "id": "ulsan-s",
    "region": "ulsan",
    "name": "에스동물메디컬센터 울산점",
    "nameEn": "S Animal Medical Center, Ulsan",
    "address": "울산 남구 삼산로 160 울산타워",
    "phone": "052-707-2475",
    "kind": "round",
    "weekend": true,
    "holiday": true,
    "hours": "연중 24시간. 야간 19:00–22:00, 심야 22:00–10:00.",
    "hoursEn": "24/365; evening 19:00–22:00, overnight 22:00–10:00.",
    "source": "https://24samc.co.kr/main.html",
    "extraSource": "",
    "note": "18:30 일반 접수 마감. 일부 진료·입원 제한을 전화로 확인.",
    "noteEn": "Routine intake ends 18:30; ask about service/inpatient limitations."
  },
  {
    "id": "daegu-gold",
    "region": "daegu",
    "name": "24시 황금동물의료센터",
    "nameEn": "Gold Animal Medical Center",
    "address": "대구 수성구 청수로 135 1층",
    "phone": "053-247-0124",
    "kind": "round",
    "weekend": true,
    "holiday": true,
    "hours": "연중 24시간. 20:00–09:00 야간응급.",
    "hoursEn": "24/365; night emergency 20:00–09:00.",
    "source": "https://24goldamc.com/",
    "extraSource": "",
    "note": "점심 13:00–14:00, 응급 접수 확인.",
    "noteEn": "Lunch 13:00–14:00; confirm emergency intake."
  },
  {
    "id": "daegu-fatima",
    "region": "daegu",
    "name": "24시 파티마동물의료센터",
    "nameEn": "Fatima Animal Medical Center",
    "address": "대구 동구 동대구로 590 301동 101호",
    "phone": "053-710-2475",
    "kind": "round",
    "weekend": true,
    "holiday": true,
    "hours": "24시간 365일, 주말·공휴일 야간 응급진료 안내.",
    "hoursEn": "24/365; emergency treatment including weekends and holidays.",
    "source": "https://24ftma.com/",
    "extraSource": "",
    "note": "진료 가능한 상태·동물 종류 문의.",
    "noteEn": "Ask about condition and species accepted."
  },
  {
    "id": "daejeon-time",
    "region": "daejeon",
    "name": "타임동물메디컬센터",
    "nameEn": "Time Animal Medical Center",
    "address": "대전 서구 둔산로 57",
    "phone": "042-488-2777",
    "kind": "round",
    "weekend": true,
    "holiday": true,
    "hours": "365일 24시간 연중무휴 응급진료.",
    "hoursEn": "24/365 emergency care.",
    "source": "https://www.timeamc.com/lounge/contact",
    "extraSource": "https://www.timeamc.com/about",
    "note": "전화로 증상과 내원 가능 여부 확인.",
    "noteEn": "Confirm intake and describe symptoms by phone."
  },
  {
    "id": "chungbuk-daom",
    "region": "chungbuk",
    "name": "24시 다옴동물의료센터",
    "nameEn": "Daom Animal Medical Center",
    "address": "충북 청주시 흥덕구 송화로116번길 14",
    "phone": "043-715-7759",
    "kind": "round",
    "weekend": true,
    "holiday": true,
    "hours": "365일 24시간. 주간 09:30–21:00, 야간·공휴일 응급 진료.",
    "hoursEn": "24/365; day 09:30–21:00; night/holiday emergencies.",
    "source": "https://www.24daomamc.com/",
    "extraSource": "",
    "note": "회진·휴게시간 진료 지연 가능.",
    "noteEn": "Rounds and breaks may delay treatment."
  },
  {
    "id": "chungnam-now",
    "region": "chungnam",
    "name": "나우동물메디컬센터 신불당점",
    "nameEn": "Now Animal Medical Center, Sinbuldang",
    "address": "충남 천안시 서북구 불당22대로 79 강남타워 1–3층",
    "phone": "041-414-2676",
    "kind": "round",
    "weekend": true,
    "holiday": true,
    "hours": "연중 24시간, 주간 09:00–21:00, 야간 21:00–09:00.",
    "hoursEn": "24/365; day 09:00–21:00; night 21:00–09:00.",
    "source": "https://nowamc.co.kr/",
    "extraSource": "https://nowamc.co.kr/medical",
    "note": "신불당 지점 안내. 다른 지점과 구분.",
    "noteEn": "Sinbuldang branch; distinguish other branches."
  },
  {
    "id": "gwangju-gonggam",
    "region": "gwangju",
    "name": "24시 공감동물메디컬센터",
    "nameEn": "Gonggam Animal Medical Center",
    "address": "광주 광산구 장신로 72 중앙프라자 2층",
    "phone": "062-716-2979",
    "kind": "round",
    "weekend": true,
    "holiday": true,
    "hours": "연중 24시간, 야간·주말·공휴일 응급.",
    "hoursEn": "24/365 emergency, including nights/weekends/holidays.",
    "source": "https://gonggam24.kr/location/",
    "extraSource": "https://gonggam24.kr/emergency/",
    "note": "진료·접수 상황 전화 확인.",
    "noteEn": "Call to confirm intake."
  },
  {
    "id": "gwangju-blooming",
    "region": "gwangju",
    "name": "24시 블루밍동물병원",
    "nameEn": "Blooming Animal Hospital",
    "address": "광주 북구 대자로 36 MVG 빌딩 3층",
    "phone": "062-416-7975",
    "kind": "round",
    "weekend": true,
    "holiday": true,
    "hours": "365일 24시간 안내. 일반 09:30–19:00.",
    "hoursEn": "24/365 listed; routine care 09:30–19:00.",
    "source": "https://bloomingah.imweb.me/contact",
    "extraSource": "",
    "note": "야간에는 전화 후 방문 권장.",
    "noteEn": "Call before night visit."
  },
  {
    "id": "gwangju-jnu",
    "region": "gwangju",
    "name": "전남대학교 동물병원",
    "nameEn": "Chonnam National University Veterinary Hospital",
    "address": "광주 북구 용봉로 77",
    "phone": "062-530-2882",
    "kind": "emergency",
    "weekend": true,
    "holiday": true,
    "hours": "평일 18:00–다음 날 09:00 응급, 토·일·공휴일 24시간 응급.",
    "hoursEn": "Weekday emergency 18:00–09:00; weekend/holiday emergency 24 hours.",
    "source": "https://cnuvmth.jnu.ac.kr/sites/cnuvmth/index.do",
    "extraSource": "",
    "note": "일반 진료 평일 09:00–18:00. 대표번호로 응급 접수 확인.",
    "noteEn": "Routine weekdays 09:00–18:00; confirm emergency reception via main line."
  },
  {
    "id": "jeonbuk-jbnu",
    "region": "jeonbuk",
    "name": "전북대학교 동물의료센터",
    "nameEn": "Jeonbuk National University Animal Medical Center",
    "address": "전북 익산시 고봉로 79 전북대 특성화캠퍼스",
    "phone": "063-850-0970",
    "kind": "emergency",
    "weekend": true,
    "holiday": true,
    "hours": "평일 18:00–다음 날 09:00 응급, 토·일·공휴일 24시간 응급.",
    "hoursEn": "Weekday emergency 18:00–09:00; Sat/Sun/holidays 24-hour emergency.",
    "source": "https://jamc.jbnu.ac.kr/",
    "extraSource": "",
    "note": "야간·휴일 전화 후 내원. 특수동물 진료 가능 시간 문의.",
    "noteEn": "Call before night/holiday arrival; confirm exotic-pet hours."
  },
  {
    "id": "gangwon-sky",
    "region": "gangwon",
    "name": "원주 SKY동물메디컬센터",
    "nameEn": "SKY Animal Medical Center, Wonju",
    "address": "강원 원주시 서원대로 502 골드프라자 1–2층",
    "phone": "033-813-9975",
    "kind": "round",
    "weekend": true,
    "holiday": true,
    "hours": "일반 매일 10:00–22:00, 응급 매일 22:00–다음 날 10:00.",
    "hoursEn": "Routine daily 10:00–22:00; emergency 22:00–10:00.",
    "source": "https://www.skyamg.com/sky/wonju_location.html",
    "extraSource": "",
    "note": "심야 추가 비용 가능, 전화 확인.",
    "noteEn": "Overnight surcharge may apply; call first."
  },
  {
    "id": "jeju-soom",
    "region": "jeju",
    "name": "제주24시숨동물의료센터",
    "nameEn": "Soom Animal Medical Center, Jeju",
    "address": "제주 제주시 연북로 632 1–3층",
    "phone": "064-805-8365",
    "kind": "round",
    "weekend": true,
    "holiday": true,
    "hours": "365일 24시간 응급센터 안내.",
    "hoursEn": "24/365 emergency center listed.",
    "source": "https://jejusamc.com/location/",
    "extraSource": "https://jejusamc.com/medical-treatment-information/",
    "note": "일반 진료·회진 제한 및 응급 접수 전화 확인.",
    "noteEn": "Ask about rounds, routine-care limitations and emergency intake."
  },
  {
    "id": "jeju-v",
    "region": "jeju",
    "name": "브이동물메디컬센터",
    "nameEn": "V Animal Medical Center, Jeju",
    "address": "제주 제주시 수목원서길 3",
    "phone": "064-803-0038",
    "kind": "round",
    "weekend": true,
    "holiday": true,
    "hours": "365일 24시간. 야간응급 19:00–다음 날 10:00.",
    "hoursEn": "24/365; night emergencies 19:00–10:00.",
    "source": "https://www.vamc.co.kr/intro",
    "extraSource": "https://www.vamc.co.kr/schedule2",
    "note": "야간 진료비 및 실제 접수 여부 확인.",
    "noteEn": "Check overnight fees and intake."
  }
];
export const vetChecked = "2027-01-01";
export function filterVets(region:VetRegion|"all",filter:VetFilter,query:string){
 const words=query.toLowerCase().trim().split(/\s+/).filter(Boolean);
 return vetListings.filter(v=>{
  if(region!=="all" && v.region!==region)return false;
  if(filter==="night" && v.kind!=="round" && v.kind!=="emergency")return false;
  if(filter==="weekend" && !v.weekend)return false;
  if(filter==="holiday" && !v.holiday)return false;
  if(filter==="confirm" && v.kind!=="confirm")return false;
  const hay=[v.name,v.nameEn,v.address,vetRegions[v.region].join(" "),v.hours,v.hoursEn].join(" ").toLowerCase();
  return words.every(w=>hay.includes(w));
 });
}
export function dial(phone:string){return "tel:+82"+phone.replace(/[^0-9]/g,"").replace(/^0/,"");}
export function googleMap(query:string){return "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(query);}
export function naverMap(query:string){return "https://map.naver.com/p/search/"+encodeURIComponent(query);}
export function kakaoMap(query:string){return "https://map.kakao.com/?q="+encodeURIComponent(query);}
