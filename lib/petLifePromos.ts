export type PetLifePromo = {
  slug: string;
  title: { ko: string; en: string };
  description: { ko: string; en: string };
  youtubeId: string;
};

// Korean-language promotional shorts; use verified public upload IDs only.
export const petLifePromos: PetLifePromo[] = [
  {
    slug: "emergency-vets",
    title: { ko: "응급·야간·주말 동물병원 찾기", en: "Find Emergency & Weekend Vets" },
    description: {
      ko: "갑자기 아플 때 가까운 동물병원과 야간·주말 진료 정보를 찾아보세요. 출발 전 병원에 전화해 진료 가능 여부를 확인하세요.",
      en: "Find veterinary contacts and information about night and weekend care. Call the clinic before leaving to confirm availability.",
    },
    youtubeId: "yQ7JgHeEpFs",
  },
  {
    slug: "benefits",
    title: { ko: "우리 지역 반려동물 지원사업 찾기", en: "Find Local Pet Benefits" },
    description: {
      ko: "지원 대상, 신청 기간, 준비 서류 및 공식 공고를 한곳에서 비교하세요. 최신 조건은 해당 기관의 공고를 확인하세요.",
      en: "Compare selected public pet-benefit programs, eligibility, application dates and required documents. Check the official notice for current terms.",
    },
    youtubeId: "3hBei6C9R9Q",
  },
  {
    slug: "facilities",
    title: { ko: "반려동물 호텔·카페·훈련소 찾기", en: "Find Pet Facilities & Activities" },
    description: {
      ko: "우리 아이와 함께 이용할 시설을 찾아보고 공개된 이용 조건, 위치, 연락처를 비교하세요. 실제 이용 가능 여부는 시설에 확인하세요.",
      en: "Explore pet boarding, cafes and training facilities, and compare published details and contacts. Confirm availability directly with each facility.",
    },
    youtubeId: "b3XFi6aT8Mk",
  },
  {
    slug: "funerals",
    title: { ko: "반려동물 장례식장 찾기", en: "Find Pet Funeral & Cremation Services" },
    description: {
      ko: "갑작스러운 이별을 준비할 때 가까운 장례식장, 공개된 비용과 제공 서비스 정보를 찾아볼 수 있습니다. 비용과 이용 조건을 업체에 확인하세요.",
      en: "Find pet funeral and cremation facilities and compare published rates and service information. Confirm the current cost and terms with the provider.",
    },
    youtubeId: "bfajUHh316E",
  },
  {
    slug: "local-prices",
    title: { ko: "우리 동네 반려동물 물가지도", en: "Explore Local Pet Service Prices" },
    description: {
      ko: "일부 국내 지역의 공개된 미용·호텔·유치원 가격 정보를 비교하고 예상 비용을 계획하세요. 최종 견적은 업체에서 확인하세요.",
      en: "Compare published grooming, boarding and daycare rates in selected Korean regions to plan your budget. Get an up-to-date quote from the provider.",
    },
    youtubeId: "-zZBP_hkWCk",
  },
  {
    slug: "life-checklist",
    title: { ko: "반려동물 생애 준비 체크리스트", en: "Explore the Pet Life-stage Checklist" },
    description: {
      ko: "입양 준비부터 일상 관리, 노령기 돌봄과 추억 보관까지 단계별 체크리스트로 정리해 보세요.",
      en: "Prepare for each stage of life, from adoption and daily care to senior care and remembrance, with a practical checklist.",
    },
    youtubeId: "hyNYN09ukag",
  },
];
