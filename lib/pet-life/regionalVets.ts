import { vetListings, type VetRegion } from "./emergencyVets.ts";

type Localized = { ko: string; en: string };
type Guide = {
  region: VetRegion;
  title: Localized;
  description: Localized;
  introduction: Localized;
  choice: Localized;
  question: Localized;
  answer: Localized;
};

// Small editorial selection only: each region has multiple source-backed
// emergency listings, not just registry entries or names containing "24시".
export const regionalVetGuides = {
  busan: {
    region: "busan",
    title: { ko: "부산 24시·야간 응급 동물병원 연락처", en: "Busan 24-hour and after-hours emergency vets" },
    description: { ko: "부산 남구·연제구·동래구·해운대구 동물병원의 공개 24시간 진료 안내, 전화번호와 지도를 비교하고 방문 전 응급 접수를 확인하세요.", en: "Compare published 24-hour veterinary schedules, phone numbers and maps across Nam-gu, Yeonje, Dongnae and Haeundae in Busan. Call to confirm emergency intake." },
    introduction: { ko: "남구, 연제구, 동래구, 해운대구의 공개 안내가 확인된 선별 자료입니다. 야간 진료시간과 접수 조건, 추가 비용 안내가 병원마다 다르므로 가까운 후보에 먼저 연락하세요.", en: "This directory covers selected hospitals with published guidance in Nam-gu, Yeonje, Dongnae and Haeundae. Overnight schedules, admission and potential surcharges vary, so call the reachable facility first." },
    choice: { ko: "연제구에서는 연산동물의료센터와 뉴로동물의료센터의 야간 시작 시간을 각각 확인할 수 있습니다. 동래구 리본동물의료센터는 야간 응급 예약 불가 안내가 있으므로 출발 전에 전화하고, 해운대센트럴은 21시 이후 추가비용 확인이 필요합니다.", en: "In Yeonje, compare the published night-service start times at Yeonsan and Neuro. In Dongnae, Reborn states that night-emergency reservations are unavailable; call before departure. Haeundae Central lists extra charges after 21:00." },
    question: { ko: "부산에서 야간 동물병원 진료비는 어떻게 확인하나요?", en: "How can I check after-hours vet fees in Busan?" },
    answer: { ko: "공개 안내에 야간·응급 추가비용이 언급된 병원이 있습니다. 전화로 초진·응급 가산료, 필요한 검사와 입원 가능 여부를 문의하고 현재 접수 가능 여부를 우선 확인하세요. 전화 견적은 최종 진료비와 다를 수 있습니다.", en: "Some facilities publish an after-hours or emergency surcharge. Ask about the initial visit, emergency charge, possible tests and admission; prioritize whether your pet can be accepted now. A phone estimate is not a final bill." },
  },
  seoul: {
    region: "seoul",
    title: { ko: "서울 응급·24시·주말 동물병원 연락처", en: "Seoul emergency, 24-hour and weekend vets" },
    description: { ko: "서울 관악구·강남구의 응급 동물병원 및 광진구 주말 주간 진료 연락처와 공개 운영시간을 확인하세요. 심야 응급과 주간 진료를 구분합니다.", en: "Find published emergency and weekend veterinary contacts in Seoul's Gwanak, Gangnam and Gwangjin districts, with overnight and daytime care clearly separated." },
    introduction: { ko: "관악구 서울대학교 동물병원의 응급의료센터, 강남구의 응급 진료 병원, 광진구의 주말 주간 진료 병원을 구분했습니다. 일반 외래 시간과 응급 접수 시간이 다를 수 있습니다.", en: "This guide separates the SNU emergency center in Gwanak, emergency facilities in Gangnam, and published daytime weekend care in Gwangjin. Routine appointment hours and emergency admission can differ." },
    choice: { ko: "서울대 동물병원은 일반 진료가 예약제이며 응급의료센터 이용은 별도 안내입니다. 강남 VIP 청담점의 시간은 해당 지점 기준입니다. 광진구 비비동물병원은 주말 주간 진료 자료로, 심야 응급 후보와 분리해 확인하세요.", en: "Routine SNU visits require appointments and its emergency center has separate guidance. VIP's listed schedule is specific to the Cheongdam branch. BB Animal Hospital in Gwangjin is a daytime weekend listing, not an overnight option." },
    question: { ko: "서울에서 토끼·조류 같은 특수동물도 응급 진료가 가능한가요?", en: "Can exotic pets receive emergency care in Seoul?" },
    answer: { ko: "서울대학교 동물병원은 특수동물 진료를 별도로 안내하지만, 모든 종의 심야 응급 접수를 보장하지 않습니다. 출발 전 동물의 종류와 해당 시간대 담당 수의사 및 수용 가능 여부를 확인하세요.", en: "SNU publishes a separate exotic-animal service, but that does not guarantee overnight intake for every species. Confirm the species, clinician availability and acceptance before leaving." },
  },
  gyeonggi: {
    region: "gyeonggi",
    title: { ko: "경기도 24시·야간 응급 동물병원 연락처", en: "Gyeonggi 24-hour and after-hours emergency vets" },
    description: { ko: "성남·분당·수원·용인·구리 동물병원의 공개 응급진료시간과 연락처를 비교합니다. 야간 접수 및 특수동물 진료 여부는 전화 확인하세요.", en: "Compare published emergency hours and phone contacts in Seongnam, Bundang, Suwon, Yongin and Guri in Gyeonggi Province; confirm intake and species by phone." },
    introduction: { ko: "성남시 분당구·수정구, 수원시 장안구, 용인시 수지구, 구리시의 선별 공개 자료입니다. 경기도는 넓으므로 한 도시의 가장 가까운 병원이 다른 도시에는 적합하지 않을 수 있습니다. 현 위치에서 이동 경로와 접수를 같이 확인하세요.", en: "The selected contacts cover Seongnam's Bundang and Sujeong districts, Suwon's Jangan district, Yongin's Suji district and Guri. Gyeonggi is extensive: compare the travel route from your actual location and confirm intake, rather than assuming a provincial listing is nearby." },
    choice: { ko: "성남에서는 폴 동물병원과 분당24시, 수정구 휴 동물의료센터의 접수 안내를 비교할 수 있습니다. 폴의 개·고양이 응급 안내와 특수동물 주간 예약 조건은 다릅니다. 구리 더케어는 08:00–09:30 접수 여부를 전화로 확인하는 편이 좋습니다.", en: "In Seongnam, compare PAUL, Bundang 24 and Hue in Sujeong. PAUL distinguishes dog/cat emergency service from daytime exotic appointments. At The Care in Guri, confirm intake during the 08:00–09:30 interval by phone." },
    question: { ko: "경기도에서 다른 시의 응급 동물병원도 찾아볼 수 있나요?", en: "How can I find an emergency vet in another Gyeonggi city?" },
    answer: { ko: "이 페이지의 선별 목록은 경기도 전체 동물병원을 포함하지 않습니다. 전체 병원 찾기에서 지역 및 실제 지도 경로를 확인하고, 현재 응급 접수를 확인한 병원으로 이동하세요.", en: "This selected listing does not cover every clinic in Gyeonggi. Use the full finder and a map to compare your actual route, then confirm that the facility can accept your pet before traveling." },
  },
} satisfies Record<string, Guide>;

export type RegionalVetSlug = keyof typeof regionalVetGuides;
export const regionalVetSlugs = Object.keys(regionalVetGuides) as RegionalVetSlug[];
export function regionalVetPath(region: RegionalVetSlug, language: "ko" | "en" = "en") {
  return (language === "ko" ? "/ko" : "") + "/pet-life/emergency-vets/" + region;
}
export const regionalVetPaths = regionalVetSlugs.map((region) => regionalVetPath(region));
export function isRegionalVetSlug(value: string): value is RegionalVetSlug {
  return Object.hasOwn(regionalVetGuides, value);
}
export function regionalVetRecords(region: RegionalVetSlug) {
  return vetListings.filter((record) => record.region === regionalVetGuides[region].region && record.kind !== "confirm" && record.kind !== "regular" && Boolean(record.source));
}
