"use client";

import { useCallback, useState } from "react";
import { useGuideTransfer } from "@/components/pet-life/useGuideTransfer";
import { overseasCountryLabel, type GuideTransfer } from "@/lib/pet-life/guideTransfer";
import DecisionWorksheet from "@/components/pet-life/DecisionWorksheet";
import {visitCost} from "@/lib/pet-life/decisionCosts";

type Localized = readonly [string, string];
type Category = "stay" | "play" | "learn";
type Region = "seoul" | "gyeonggi" | "busan" | "daegu" | "chungnam" | "gyeongnam" | "jeonnam" | "incheon" | "daejeon" | "gyeongbuk" | "chungbuk" | "jeju" | "gangwon" | "jeonbuk";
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
  incheon: ["인천", "Incheon"], daejeon: ["대전", "Daejeon"],
  gyeongbuk: ["경북", "North Gyeongsang"], chungbuk: ["충북", "North Chungcheong"],
  jeju: ["제주", "Jeju"], gangwon: ["강원", "Gangwon"], jeonbuk: ["전북", "North Jeolla"],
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
  },
  {
    "id": "incheon-grand",
    "name": [
      "인천대공원 반려동물 놀이터",
      "Incheon Grand Park Dog Playground"
    ],
    "region": "incheon",
    "address": [
      "인천 남동구 무네미로 236 인천대공원 제1주차장 축구장 뒤편",
      "Incheon Grand Park, 236 Munemi-ro, Namdong-gu"
    ],
    "phone": "070-8877-2500",
    "source": "https://www.incheon.go.kr/park/park010218",
    "categories": [
      "play"
    ],
    "size": [
      "대형견·중소형견 분리",
      "Separate large and small/medium zones"
    ],
    "facility": [
      "야외 놀이기구, 쉼터",
      "Outdoor play equipment and rest spaces"
    ],
    "hours": [
      "동절기 10:00–17:30, 하절기 10:00–20:00; 월요일·명절 당일·우천 휴장",
      "Winter 10:00–17:30, summer 10:00–20:00; Mondays, major holidays and rain closures"
    ],
    "conditions": [
      "보호자 동반; 동물등록 및 발정기 등 입장 규정 확인",
      "Owner accompaniment; check registration and heat-cycle restrictions"
    ],
    "fee": [
      "입장 무료",
      "Free admission"
    ]
  },
  {
    "id": "songdo",
    "name": [
      "송도 도그파크",
      "Songdo Dog Park"
    ],
    "region": "incheon",
    "address": [
      "인천 연수구 센트럴로 350 달빛축제공원",
      "Moonlight Festival Park, 350 Central-ro, Yeonsu-gu"
    ],
    "source": "https://itour.incheon.go.kr/ssst/ssst/detail.do?cotId=APD21112710001541157",
    "categories": [
      "play"
    ],
    "size": [
      "대형견·중소형견·혼합 구역",
      "Large, small/medium and mixed zones"
    ],
    "facility": [
      "야외 놀이터, 벤치·그늘막",
      "Outdoor play area, benches and shade"
    ],
    "hours": [
      "화~금 11:00–20:00, 토·일·공휴일 10:00–20:00(시 관광 안내)",
      "Tue–Fri 11:00–20:00, weekends/holidays 10:00–20:00 (city tourism guide)"
    ],
    "conditions": [
      "동물등록 및 입장 절차 확인",
      "Registration and admission checks"
    ],
    "fee": [
      "입장 무료",
      "Free admission"
    ]
  },
  {
    "id": "daejeon-park",
    "name": [
      "대전반려동물공원",
      "Daejeon Pet Park"
    ],
    "region": "daejeon",
    "address": [
      "대전 유성구 금고길 7",
      "7 Geumgo-gil, Yuseong-gu, Daejeon"
    ],
    "phone": "042-933-8111",
    "source": "https://www.daejeon.go.kr/ani/AniContentsHtmlView.do?menuSeq=5861",
    "categories": [
      "play",
      "learn"
    ],
    "size": [
      "중소형견·대형견 구역 분리",
      "Separate small/medium and large dog zones"
    ],
    "facility": [
      "문화센터, 실내 놀이터, 카페, 펫샤워실, 야외 훈련장",
      "Culture centre, indoor play, cafe, pet showers and outdoor training"
    ],
    "hours": [
      "문화센터 10:00–18:00; 야외시설 계절별 상이, 월요일·지정 휴일 휴무",
      "Culture centre 10:00–18:00; outdoor hours vary by season; Monday/designated holidays closed"
    ],
    "conditions": [
      "실내 매너밴드, 놀이터 외 목줄 2m 이내, 교육 일정 별도 확인",
      "Indoor dog hygiene bands; leads up to 2m outside playground; check course schedules"
    ],
    "fee": [
      "기본 이용 무료, 카페·펫샤워 별도 유료",
      "General admission free; cafe and pet showers charged separately"
    ]
  },
  {
    "id": "daejeon-donggu",
    "name": [
      "대전 동구 반려동물 놀이터",
      "Daejeon Dong-gu Dog Playground"
    ],
    "region": "daejeon",
    "address": [
      "대전 동구 동대전로 171 우송대 서캠퍼스",
      "171 Dongdaejeon-ro, Woosong University West Campus"
    ],
    "phone": "042-251-6723",
    "source": "https://www.daejeon.go.kr/drh/DrhContentsHtmlView.do?menuSeq=7710",
    "categories": [
      "play"
    ],
    "size": [
      "대형견: 체고 40cm 또는 체중 25kg 초과 기준; 구역 분리",
      "Large-dog threshold over 40cm or 25kg as published; separated areas"
    ],
    "facility": [
      "야외 허들·시소·터널·쉼터",
      "Outdoor hurdles, seesaws, tunnels and shelters"
    ],
    "hours": [
      "3~6월·9~12월 10:00–18:00(12~13시 휴게); 목요일·공휴일·임시 휴장",
      "Mar–Jun and Sep–Dec 10:00–18:00 (break noon–13:00); Thu, holidays and temporary closures"
    ],
    "conditions": [
      "동물등록 QR 확인 및 보호자 동행",
      "Dog registration QR and owner accompaniment"
    ],
    "fee": [
      "놀이터 무료, 주차 별도 유료",
      "Free playground; parking charged separately"
    ]
  },
  {
    "id": "daejeon-yuseong",
    "name": [
      "유성구 반려동물 놀이터",
      "Yuseong Dog Playground"
    ],
    "region": "daejeon",
    "address": [
      "대전 유성구 자운로 62 자운동",
      "62 Jaun-ro, Yuseong-gu, Daejeon"
    ],
    "phone": "042-611-2785",
    "source": "https://www.daejeon.go.kr/drh/DrhContentsHtmlView.do?menuSeq=7986",
    "categories": [
      "play"
    ],
    "size": [
      "체고 40cm 기준 체급별 이용 일정 구분",
      "Size-based schedules using the 40cm threshold"
    ],
    "facility": [
      "야외 오프리쉬 공간, 놀이기구, 피크닉 테이블",
      "Outdoor off-leash space, play equipment and picnic tables"
    ],
    "hours": [
      "평시 10:00–18:00, 월요일·공휴일 휴무; 12~2월 휴장",
      "Usually 10:00–18:00; Mondays and holidays closed; Dec–Feb winter closure"
    ],
    "conditions": [
      "등록 완료, 보호자 동행, 최대 2시간",
      "Registered dog, owner present; max two hours"
    ]
  },
  {
    "id": "gyeongju-expo",
    "name": [
      "경주엑스포대공원 반려견 놀이터",
      "Gyeongju Expo Dog Playground"
    ],
    "region": "gyeongbuk",
    "address": [
      "경북 경주시 경감로 614",
      "614 Gyeonggam-ro, Gyeongju"
    ],
    "source": "https://www.gyeongju.go.kr/hwangridan/article/view.nm?article_id=664&bbsId=6",
    "categories": [
      "play"
    ],
    "size": [
      "중소형견 25kg 미만, 대형견 25kg 이상",
      "Small/medium under 25kg; large 25kg and over"
    ],
    "facility": [
      "야외 놀이터, 순환 산책로, 쉼터",
      "Outdoor play areas, loop paths and shelters"
    ],
    "hours": [
      "10:00–18:00, 계절별 변경",
      "10:00–18:00; varies seasonally"
    ],
    "conditions": [
      "반려견은 전시·체험 시설 동반 불가",
      "Dogs not allowed inside exhibition/experience facilities"
    ]
  },
  {
    "id": "cdtc",
    "name": [
      "고쳐줄개 청주애견훈련소",
      "CDTC Cheongju Dog Training Centre"
    ],
    "region": "chungbuk",
    "address": [
      "충북 청주시 흥덕구 옥산면 옥산산단4로 19",
      "19 Oksansandan 4-ro, Oksan-myeon, Cheongju"
    ],
    "phone": "0504-250-4854",
    "source": "https://www.cdtc180.com/",
    "categories": [
      "learn"
    ],
    "facility": [
      "실내외 운동장, 개별 실, 보호자 교육",
      "Indoor/outdoor exercise areas, individual rooms, owner training"
    ],
    "conditions": [
      "훈련·유치원 사전 상담; 업체는 입소견 상주 훈련사 안내",
      "Prior consultation for training/daycare; operator describes on-site boarding trainers"
    ]
  },
  {
    "id": "jeju-petschool",
    "name": [
      "제주펫스쿨",
      "Jeju Pet School"
    ],
    "region": "jeju",
    "address": [
      "제주 서귀포시 대정읍 칠전로 438",
      "438 Chiljeon-ro, Daejeong-eup, Seogwipo"
    ],
    "phone": "0507-1365-4504",
    "source": "https://www.visitjeju.net/kr/detail/view?contentsid=CNTS_300000000012728",
    "categories": [
      "stay",
      "learn"
    ],
    "size": [
      "소·중·대형견, 맹견·강한 공격성 제한",
      "Small, medium and large dogs; restricted breeds/aggression excluded"
    ],
    "facility": [
      "행동교육·유치원·호텔링",
      "Behaviour training, daycare and boarding"
    ],
    "overnight": [
      "호텔 운영",
      "Boarding offered"
    ],
    "hours": [
      "금요일 정기휴무",
      "Fridays closed"
    ],
    "conditions": [
      "기본 5차 예방접종, 연 1회 접종 안내; 전염성 질환 불가",
      "Five initial vaccinations, annual vaccination guidance; contagious illness excluded"
    ]
  },
  {
    "id": "happy-jeju",
    "name": [
      "제주 해피애견",
      "Happy Dog Jeju"
    ],
    "region": "jeju",
    "address": [
      "제주 제주시 오라로1길 20-9",
      "20-9 Oraro 1-gil, Jeju City"
    ],
    "phone": "064-744-2702",
    "source": "https://www.visitjeju.net/kr/detail/view?contentsid=CNTS_300000000012725",
    "categories": [
      "stay",
      "learn",
      "play"
    ],
    "size": [
      "7kg 이하, 10세 이상 상담",
      "Up to 7kg; consultation for age 10+"
    ],
    "facility": [
      "애견 카페, 유치원, 호텔",
      "Dog cafe, daycare and boarding"
    ],
    "overnight": [
      "호텔 운영",
      "Boarding offered"
    ],
    "hours": [
      "호텔·유치원 07:30–19:30; 카페 09:00–19:00, 월요일 휴무",
      "Boarding/daycare 07:30–19:30; cafe 09:00–19:00, Mondays closed"
    ],
    "conditions": [
      "예방접종·중성화 완료, 건강 및 성향 조건",
      "Vaccinations, neutering, health and temperament conditions"
    ]
  },
  {
    "id": "jejupet",
    "name": [
      "제주펫",
      "Jeju Pet"
    ],
    "region": "jeju",
    "address": [
      "제주 서귀포시 남원읍 한신로531번길 22-3",
      "22-3 Hansin-ro 531beon-gil, Namwon-eup, Seogwipo"
    ],
    "phone": "064-764-7888",
    "source": "https://www.visitjeju.net/kr/detail/view?contentsid=CNTS_200000000013566",
    "categories": [
      "play"
    ],
    "size": [
      "관광 안내상 체급·품종 구분 없이 이용; 최신 입장 기준 확인",
      "Tourism guide welcomes all sizes/breeds; confirm current eligibility"
    ],
    "facility": [
      "카페, 천연잔디 운동장",
      "Cafe and natural-grass play area"
    ],
    "conditions": [
      "공식 관광 안내에 유료 시설로 표기, 방문·예약 및 주말 운영 확인",
      "Tourism guide lists paid access; check bookings and weekend operations"
    ]
  },
  {
    "id": "pawsome-jeju",
    "name": [
      "포썸도그 센터",
      "Pawsome Dog Center"
    ],
    "region": "jeju",
    "address": [
      "제주 영어교육도시",
      "Jeju Global Education City"
    ],
    "source": "https://pawsomedogcenter.com/",
    "categories": [
      "stay",
      "learn"
    ],
    "size": [
      "10kg 이상 사전 방문·성향 테스트",
      "Dogs 10kg or over require a prior visit and temperament assessment"
    ],
    "facility": [
      "유치원, 개별 숙박 객실, 이용견 대상 위생미용",
      "Daycare, private boarding rooms and hygiene grooming for enrolled dogs"
    ],
    "overnight": [
      "호텔 운영",
      "Boarding offered"
    ],
    "hours": [
      "유치원 월~금, 주말·공휴일 휴무; 호텔 별도 상담",
      "Daycare Mon–Fri, closed weekends/holidays; boarding by consultation"
    ],
    "conditions": [
      "사료 지참, 객실·요금·예약 및 성향 상담",
      "Bring usual food; confirm rooms, fees, booking and temperament"
    ]
  },
  {
    "id": "playdog-gangneung",
    "name": [
      "플레이독 강릉",
      "Playdog Gangneung"
    ],
    "region": "gangwon",
    "address": [
      "강원 강릉시 교동",
      "Gyo-dong, Gangneung"
    ],
    "source": "https://korean.visitkorea.or.kr/detail/ms_detail.do?cotid=5934f8fe-e8d2-4a0a-ae2d-ba33cef07d7d",
    "categories": [
      "play",
      "stay",
      "learn"
    ],
    "facility": [
      "애견카페, 놀이방, 유치원, 호텔, 셀프목욕·미용",
      "Dog cafe, playroom, daycare, boarding, self-wash and grooming"
    ],
    "overnight": [
      "호텔 운영",
      "Boarding offered"
    ],
    "conditions": [
      "서비스별 예약·입장 기준 확인",
      "Check service-specific reservations and eligibility"
    ]
  },
  {
    "id": "dog-forest",
    "name": [
      "강아지숲",
      "Dog Forest"
    ],
    "region": "gangwon",
    "address": [
      "강원 춘천시 남산면 충효로 437",
      "437 Chunghyo-ro, Namsan-myeon, Chuncheon"
    ],
    "source": "https://www.chuncheon.go.kr/tour/destination/all-tour/detail/?tourId=174",
    "categories": [
      "play"
    ],
    "size": [
      "운동장별 체급 제한 및 일정 확인",
      "Check playground size limits and schedules"
    ],
    "facility": [
      "전시실, 식음료 시설, 야외 운동장, 산책로",
      "Exhibits, refreshments, outdoor play and trails"
    ],
    "hours": [
      "관광 안내에 10:00–18:00, 계절별 휴무와 발권 마감 확인",
      "Tourism guide lists 10:00–18:00; confirm seasonal closures and ticket cutoff"
    ],
    "conditions": [
      "반려견 입장 규정 및 계절별 운영 확인",
      "Check dog admission rules and seasonal operations"
    ],
    "fee": [
      "성인 17,000원, 청소년 15,000원, 어린이 12,000원, 반려견 8,000원",
      "Adult ₩17,000, youth ₩15,000, child ₩12,000, dog ₩8,000"
    ]
  },
  {
    "id": "osu-pet",
    "name": [
      "오수 반려누리",
      "Osu Pet Culture Centre"
    ],
    "region": "jeonbuk",
    "address": [
      "전북 임실군 오수면 오수의견 관광지",
      "Osu Dog Heritage Tourism Area, Imsil"
    ],
    "phone": "063-640-4481",
    "source": "https://www.imsil.go.kr/tour/index.imsil?menuCd=DOM_000000202009002000",
    "categories": [
      "play"
    ],
    "facility": [
      "야외 어질리티 놀이터, 반려문화 전시, 무인 펫카페, 셀프 목욕실",
      "Outdoor agility area, pet culture exhibits, self-service cafe and wash"
    ],
    "hours": [
      "공식 안내 09:00–18:00, 연중무휴",
      "Published hours 09:00–18:00, year-round"
    ],
    "conditions": [
      "교육시설 및 목욕실 별도 요금/이용 안내",
      "Check separately priced education and wash facilities"
    ],
    "fee": [
      "기본 입장 무료, 교육·셀프목욕 별도",
      "Free general admission; education/wash fees separate"
    ]
  },
  {
    "id": "yeled-daejeon",
    "name": [
      "옐레드 대전선화점",
      "Yeled Daejeon Seonhwa"
    ],
    "region": "daejeon",
    "address": [
      "대전 중구 선화동",
      "Seonhwa-dong, Jung-gu, Daejeon"
    ],
    "source": "https://www.yeled.co.kr/notice/61",
    "categories": [
      "stay",
      "learn"
    ],
    "size": [
      "유치원 10kg 미만 소형견 정원제",
      "Daycare: capacity-limited, small dogs under 10kg"
    ],
    "facility": [
      "2~3층 실내 유치원, 옥상 테라스, 개별 호텔 객실",
      "Indoor daycare on floors 2–3, roof terrace and private boarding rooms"
    ],
    "overnight": [
      "호텔 운영",
      "Boarding offered"
    ],
    "conditions": [
      "입학 전 테스트; 호텔 입실 조건 별도 확인",
      "Pre-enrolment assessment; confirm boarding criteria"
    ]
  },
  {
    "id": "fourseason-anseong",
    "name": [
      "포시즌애견테마파크",
      "Four Season Dog Theme Park"
    ],
    "region": "gyeonggi",
    "address": [
      "경기 안성시",
      "Anseong, Gyeonggi"
    ],
    "source": "https://korean.visitkorea.or.kr/detail/ms_detail.do?cotid=0274cd81-d1c6-4a6a-be2f-4a1701356157",
    "categories": [
      "play"
    ],
    "facility": [
      "야외 카페, 잔디 운동장, 수영장, 셀프 목욕",
      "Outdoor cafe, grass play area, pool and self-service wash"
    ],
    "conditions": [
      "계절 운영 및 체급별 규정 확인",
      "Check seasonal operation and size-based rules"
    ],
    "fee": [
      "입장료 견주 7,000원 · 반려견 8,000원",
      "Admission: owner ₩7,000; dog ₩8,000"
    ]
  }
];

const OVERSEAS = [
  {
    "name": "Camp Bow Wow Denver Southeast",
    "country": [
      "미국",
      "United States"
    ],
    "area": "Denver, Colorado",
    "source": "https://www.campbowwow.com/denver-southeast/services-pricing/dog-daycare/",
    "service": [
      "유치원·돌봄",
      "Daycare"
    ],
    "criteria": [
      "놀이 구역 체급·성향별 분리 안내",
      "Play areas grouped by size, temperament and activity"
    ],
    "rate": [
      "반일(5시간 이하) USD 36/마리",
      "Half-day (up to 5h) USD 36 per dog"
    ]
  },
  {
    "name": "Doggy Dorchester",
    "country": [
      "영국",
      "United Kingdom"
    ],
    "area": "Sewardstone Road, London",
    "source": "https://www.doggydorchester.co.uk/daycareandboarding",
    "service": [
      "유치원·호텔",
      "Daycare & boarding"
    ],
    "criteria": [
      "예약 보증금, 식사 습관 공유; 추가시간 조건 확인",
      "Deposit and feeding details required; check extended-hour rules"
    ],
    "rate": [
      "유치원 종일 09:00–17:00 GBP 38",
      "Full-day daycare (09:00–17:00) GBP 38"
    ]
  },
  {
    "name": "Dogtopia Liberty Village",
    "country": [
      "캐나다",
      "Canada"
    ],
    "area": "120 Lynn Williams Street, Toronto, Ontario",
    "source": "https://www.dogtopia.com/toronto-liberty-village/pricing/",
    "service": [
      "유치원·호텔·교육",
      "Daycare, boarding and training"
    ],
    "criteria": [
      "일일 이용·주간 회원권·회차권 요금 구분",
      "Daily, weekly plan and prepaid pass pricing"
    ],
    "rate": [
      "일회 유치원 종일 CAD 60, 반일 CAD 40",
      "Drop-in daycare full day CAD 60, half day CAD 40"
    ]
  },
  {
    "name": "Lyndhurst Lodge Pet Resort",
    "country": [
      "호주",
      "Australia"
    ],
    "area": "Melbourne, Victoria",
    "source": "https://lyndhurstlodge.com.au/admissions/",
    "service": [
      "반려견 숙박 위탁",
      "Dog boarding"
    ],
    "criteria": [
      "공용 객실 2마리 이용 기준; 개별 객실·추가 목욕비 확인",
      "Twin-share room basis; confirm private-room and added bathing charges"
    ],
    "rate": [
      "실내 온도 조절 2마리 공유 객실 AUD 59/마리/일 (2025-05-01 이후 요금 안내)",
      "Climate-controlled twin-share kennel AUD 59 per dog/day (rate stated effective 2025-05-01)"
    ]
  },
  {
    "name": "JARVIS Tokyo",
    "country": [
      "일본",
      "Japan"
    ],
    "area": "Tokyo",
    "source": "https://jarvis.anicom-med.co.jp/pethotel/pet-hotel/",
    "service": [
      "호텔·시간제 돌봄",
      "Boarding and day care"
    ],
    "criteria": [
      "객실별 5·18·40kg 기준; 첫 이용 연령 및 예방접종 제한, 야간 21:00~08:00 직원 비상주 안내",
      "Room limits 5/18/40kg; first-visit age and vaccine restrictions; staff not on-site 21:00–08:00"
    ],
    "rate": [
      "숙박 이코노미 JPY 6,000/박, 디럭스 JPY 10,000/박, VIP JPY 18,000/박(세금 포함)",
      "Boarding: economy JPY 6,000/night, deluxe JPY 10,000/night, VIP JPY 18,000/night (tax included)"
    ]
  }
];

export default function FacilityFinder({ language }: { language: "ko" | "en" }) {
  const index = language === "ko" ? 0 : 1;
  const t = (ko: string, en: string) => index === 0 ? ko : en;
  const [overseasCountry,setOverseasCountry]=useState("all");
  const [overseasArea,setOverseasArea]=useState("");
  const [region, setRegion] = useState<Region | "all">("all");
  const [category, setCategory] = useState<Category | "all">("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [notice,setNotice]=useState("");
 const [purpose,setPurpose]=useState<"stay"|"play"|"learn"|"training">("stay");
 const [units,setUnits]=useState("3");
 const [weight,setWeight]=useState("4");
 const [people,setPeople]=useState("1");
  const applyGuide=useCallback((data:GuideTransfer)=>{if(data.country==="kr"){setQuery(data.area);}else{setOverseasCountry(overseasCountryLabel(data.country));setOverseasArea(data.area);}},[]);
  useGuideTransfer("facilities",applyGuide);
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
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-100">{t("호텔·카페·운동장·유치원·훈련소를 지역과 이용 목적에 맞춰 찾고 실제 공개 조건을 비교하세요. 국내 주요 지역의 공식 공개 시설을 안내하고, 해외 사례는 하단에서 별도로 확인할 수 있습니다.", "Find boarding, cafes, parks, daycare and training by region and purpose. Compare published service details. The main directory covers selected regions of Korea; separate overseas examples are listed below.")}</p>
      </div>

      <a className="text-sm font-bold text-teal-800 underline" href="#international-facilities">{t("해외 시설 정보 바로 보기","View international facilities")} ↓</a><div className={card}>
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

      <section id="international-facilities" className={card+" scroll-mt-20"} aria-label={t("해외 반려동물 시설","International pet facilities")}>
        <p className="text-xs font-bold tracking-widest text-teal-800">FOURFEETZ · INTERNATIONAL</p>
        <h2 className="mt-2 text-xl font-bold">{t("해외 시설 정보 · 5개국 사례","International facilities · five countries")}</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{t("국내 검색·비용 계산과 분리된 실제 해외 시설입니다. 현지 통화 및 서비스별 공개 요금이며, 환율 환산·가격 순위·예약 가능 여부는 제공하지 않습니다.","Separate real overseas examples, not included in the Korean filters or calculator. Rates are published in local currencies and service units; no conversion, ranking or booking availability is implied.")}</p>
        <label className="mt-4 block max-w-sm text-sm font-bold">{t("해외 국가","International country")}<select className={input+" mt-1"} value={overseasCountry} onChange={e=>setOverseasCountry(e.target.value)}><option value="all">{t("모든 포함 국가","All included countries")}</option>{OVERSEAS.map(item=><option key={item.country[1]} value={item.country[1]}>{item.country[index]}</option>)}</select></label><label className="mt-3 block max-w-sm text-sm font-bold">{t("해외 도시·지역","International city or area")}<input type="search" className={input+" mt-1"} value={overseasArea} onChange={e=>setOverseasArea(e.target.value)} /></label><p className="mt-2 text-xs text-slate-600">{t("수록 시설이 없으면 상단 지도 검색을 이용하세요.","If no examples match, use the map search above.")}</p><div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {OVERSEAS.filter(item=>(overseasCountry==="all"||item.country[1]===overseasCountry)&&(!overseasArea.trim()||[item.area,item.name,...item.country].join(" ").toLowerCase().includes(overseasArea.trim().toLowerCase()))).map(item => <article key={item.name} className="min-w-0 rounded-xl border border-slate-200 p-4">
            <p className="text-xs font-bold text-teal-800">{item.country[index]} · {item.area}</p>
            <h3 className="mt-2 text-base font-bold">{item.name}</h3>
            <dl className="mt-3 space-y-2 text-sm leading-relaxed">
              <div><dt className="font-semibold">{t("서비스","Service")}</dt><dd>{item.service[index]}</dd></div>
              <div><dt className="font-semibold">{t("이용 조건","Criteria")}</dt><dd>{item.criteria[index]}</dd></div>
              <div><dt className="font-semibold">{t("공개 요금","Published rates")}</dt><dd>{item.rate[index]}</dd></div>
            </dl>
            <div className="mt-3 flex flex-wrap gap-2">
              <a className={link} href={item.source} target="_blank" rel="noopener noreferrer">{t("공식 출처","Official source")}</a>
              <a className={link} href={"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(item.name+" "+item.area)} target="_blank" rel="noopener noreferrer">{t("지도 검색","Map search")}</a>
            </div>
            <p className="mt-2 text-xs text-slate-500">{t("공개 자료 확인일","Public source checked")}: 2027-01-01</p>
          </article>)}
        </div>
      </section>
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
