export const petServiceSlugs = [
  "personal-pet-video",
  "pet-video",
  "pet-products",
  "veterinary",
  "pet-funeral",
] as const;

export type PetServiceSlug = (typeof petServiceSlugs)[number];
export type PetIndustrySlug = Exclude<PetServiceSlug, "pet-video" | "personal-pet-video"> | "grooming-hotel";

export const videoPricingPackages = [
  {
    name: "STANDARD",
    price: "99,000원",
    rootFeatures: ["AI 맞춤 영상 1장면", "1장면 중심의 최대 15초 영상", "16:9 또는 9:16 중 한 가지", "배경음악", "간단한 문구", "Full HD", "제공 개수 1개", "작업일 2일", "수정 1회"],
    detailFeatures: ["1장면", "최대 15초", "9:16 또는 16:9 중 한 가지", "배경음악·간단한 문구", "수정 1회", "작업일 2일"],
  },
  {
    name: "DELUXE",
    price: "199,000원",
    rootFeatures: ["AI 스토리 영상 2장면", "2장면 구성의 최대 30초 영상", "16:9 또는 9:16 중 한 가지", "배경음악", "간단한 문구", "Full HD", "제공 개수 1개", "작업일 4일", "수정 2회"],
    detailFeatures: ["2장면", "최대 30초", "9:16 또는 16:9 중 한 가지", "배경음악·간단한 문구", "수정 2회", "작업일 4일"],
  },
  {
    name: "PREMIUM",
    price: "299,000원",
    rootFeatures: ["AI 스토리 영상 최대 5장면", "최대 5장면 구성의 최대 45초 영상", "16:9 또는 9:16 중 한 가지", "배경음악", "간단한 문구", "Full HD", "제공 개수 1개", "작업일 6일", "수정 3회"],
    detailFeatures: ["최대 5장면", "최대 45초", "9:16 또는 16:9 중 한 가지", "배경음악·간단한 문구", "수정 3회", "작업일 6일"],
  },
] as const;

export type PetIndustryService = {
  slug: PetIndustrySlug;
  cardTitle: string;
  cardDescription: string;
  cardBadge: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imageLabel: string;
  eyebrow: string;
  intro: string;
  reasonTitle: string;
  reason: string[];
  recommended: { title: string; description: string }[];
  trustTitle: string;
  trust: string[];
  channels: string[];
  deliverables: string[];
  process: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
  finalTitle: string;
  finalDescription: string;
  video?: {
    src: string;
    poster: string;
    label: string;
    note: string;
    duration: string;
    durationLabel: string;
    uploadDate: string;
  };
  additionalVideos?: {
    src: string;
    poster: string;
    label: string;
    note: string;
    duration: string;
    durationLabel: string;
    uploadDate: string;
  }[];
};

export const petIndustryServices: PetIndustryService[] = [
  {
    slug: "grooming-hotel",
    cardTitle: "애견미용실·호텔",
    cardDescription: "매장의 분위기, 미용 전후의 인상과 돌봄 서비스를 짧은 세로 영상으로 소개합니다.",
    cardBadge: "실제 영상 예시",
    title: "애견미용실·호텔을 위한 AI 홍보영상",
    description: "매장의 분위기와 서비스를 짧고 인상적인 세로 영상으로 소개해 보세요.",
    image: "/images/services/pet-grooming-hotel-cover.webp",
    imageAlt: "밝고 따뜻한 애견미용실에서 편안하게 쉬는 갈색 푸들",
    imageLabel: "애견미용실·호텔 SNS 홍보영상 예시",
    eyebrow: "Pet Grooming & Hotel",
    intro: "첫 방문 전 고객은 사진 몇 장만으로 매장의 청결함, 반려견이 머무는 분위기와 서비스의 차이를 판단하기 어렵습니다. 세로형 홍보영상은 공간의 인상, 예약 포인트와 핵심 서비스를 한 흐름으로 보여 주어 릴스·쇼츠·네이버 클립처럼 짧은 채널에서도 매장의 장점을 빠르게 이해하게 합니다.",
    reasonTitle: "짧은 영상으로 안심과 예약 이유를 함께 전합니다",
    reason: [
      "미용실은 스타일과 세심한 케어를, 호텔은 편안한 공간과 돌봄 방식을 보여 주는 것이 중요합니다. 실제 매장 사진이나 제공 자료가 있다면 이를 우선 활용하고, 자료가 부족한 경우에는 매장 분위기에 맞는 AI 장면을 구성해 핵심 메시지를 보완할 수 있습니다.",
      "상호, 로고, 연락처와 예약 유도 문구를 영상 안에 자연스럽게 배치해 시청이 문의로 이어지도록 설계합니다. 실제 제공 서비스와 시설 범위를 상담 단계에서 확인하여 과장된 장면이나 사실과 다른 표현은 사용하지 않습니다.",
    ],
    recommended: [
      { title: "첫인상", description: "외관이나 밝은 실내 분위기로 매장의 성격을 빠르게 전달합니다." },
      { title: "서비스 포인트", description: "미용, 목욕, 호텔링 등 실제 제공 항목을 짧은 장면과 자막으로 정리합니다." },
      { title: "안심 정보", description: "운영 시간, 예약 방식, 상담 연락처처럼 방문 결정에 필요한 정보를 보여 줍니다." },
      { title: "예약 유도", description: "마지막 화면에 상호·로고·연락처와 행동 문구를 명확히 배치합니다." },
    ],
    trustTitle: "고객이 확인하고 싶은 신뢰 요소",
    trust: ["청결하고 정돈된 공간", "반려견을 편안하게 대하는 분위기", "실제 제공 서비스와 이용 조건", "찾기 쉬운 연락처와 예약 방법"],
    channels: ["인스타그램 릴스", "네이버 클립·플레이스", "유튜브 쇼츠", "틱톡", "카카오톡·문자 홍보"],
    deliverables: ["9:16 세로형 홍보영상", "업체 상호·로고·연락처 적용", "매장 분위기에 맞춘 문구와 음악", "자막 및 예약 유도 화면", "16:9 가로형 영상 추가 선택 가능"],
    process: [
      { title: "상담 및 자료 전달", description: "매장 정보, 사진·영상, 로고와 원하는 분위기를 확인합니다." },
      { title: "견적·계약 및 계약금", description: "길이, 장면 수, 사용 채널과 수정 범위를 정한 뒤 진행합니다." },
      { title: "영상 제작", description: "합의한 구성에 따라 장면 생성, 편집, 자막과 음악 작업을 진행합니다." },
      { title: "시안 확인 및 수정", description: "시안을 공유하고 계약에 포함된 범위에서 필요한 수정을 반영합니다." },
      { title: "잔금 결제 후 납품", description: "최종 확인과 잔금 결제 후 게시 가능한 파일을 전달합니다." },
    ],
    faqs: [
      { question: "업체 사진이 없어도 제작 가능한가요?", answer: "가능합니다. 매장의 실제 정보와 원하는 분위기를 바탕으로 AI 장면을 구성할 수 있습니다. 다만 실제 시설로 오해할 수 있는 표현은 피하고, 보유한 로고나 공간 사진이 있다면 함께 사용하는 편이 매장 고유성을 높이는 데 도움이 됩니다." },
      { question: "상호·로고·전화번호를 넣을 수 있나요?", answer: "네. 상호, 로고, 전화번호, 주소, 예약 링크 등 필요한 정보를 영상의 시작·중간·마지막 화면에 맞춰 배치할 수 있습니다." },
      { question: "인스타그램과 네이버 클립에 바로 올릴 수 있나요?", answer: "기본 결과물은 9:16 세로형으로 제작해 릴스, 쇼츠, 네이버 클립 등 주요 숏폼 채널에 게시하기 좋게 전달합니다. 플랫폼별 길이 제한이나 문구 차이는 상담 시 확인합니다." },
      { question: "수정은 어떻게 진행되나요?", answer: "초기 견적과 계약에서 시안 확인 단계, 포함 수정 횟수와 범위를 안내합니다. 확정된 기획을 크게 바꾸는 추가 장면이나 전면 재제작은 별도 협의가 필요할 수 있습니다." },
      { question: "가로형 영상도 제작 가능한가요?", answer: "네. 홈페이지, 유튜브 일반 영상이나 매장 디스플레이를 위한 16:9 가로형 결과물을 추가로 선택할 수 있습니다." },
    ],
    finalTitle: "우리 매장만의 홍보영상을 만들어 보세요.",
    finalDescription: "업종과 매장 분위기에 맞는 영상 구성을 상담해 드립니다.",
    video: {
      src: "/videos/services/pet-grooming-hotel-promo.mp4",
      poster: "/images/services/pet-grooming-hotel-cover.webp",
      label: "애견미용실·호텔 SNS 홍보영상 예시",
      note: "본 영상은 AI를 활용해 제작한 포트폴리오 샘플입니다.",
      duration: "PT24.45S",
      durationLabel: "24.45초",
      uploadDate: "2026-08-17",
    },
    additionalVideos: [
      {
        src: "/videos/services/pet-hotel-promo-0907.mp4",
        poster: "/images/services/pet-hotel-promo-0907-poster.webp",
        label: "펫호텔 SNS 홍보영상",
        note: "따뜻하고 편안한 돌봄 분위기를 세로형 숏폼으로 구성한 AI 포트폴리오 샘플입니다.",
        duration: "PT24.87S",
        durationLabel: "24.87초",
        uploadDate: "2026-09-07",
      },
    ],
  },
  {
    slug: "pet-products",
    cardTitle: "애견용품 브랜드·쇼핑몰",
    cardDescription: "제품의 쓰임, 차별점과 구매 포인트가 한눈에 보이는 숏폼 광고를 기획합니다.",
    cardBadge: "서비스 안내",
    title: "애견용품 브랜드·쇼핑몰 AI 홍보영상",
    description: "제품의 특징을 반려생활의 장면과 연결해 이해하기 쉬운 구매 콘텐츠로 만듭니다.",
    image: "/images/resources/character-consistency-prompt-pack-detail.png",
    imageAlt: "중립적인 색상의 카드와 소재 견본을 정돈해 놓은 FourFeetz 디자인 예시",
    imageLabel: "서비스 예시 이미지",
    eyebrow: "Pet Products & Commerce",
    intro: "온라인 쇼핑에서 고객은 짧은 시간 안에 제품이 무엇인지, 어떤 상황에 쓰는지, 기존 선택지와 무엇이 다른지를 판단합니다. 정지 이미지 중심의 상세페이지에 짧은 영상이 더해지면 소재의 인상, 사용 순서, 크기감과 핵심 혜택을 순서 있게 보여 줄 수 있어 광고와 상품 페이지 사이의 메시지도 일관되게 유지할 수 있습니다.",
    reasonTitle: "제품 설명을 반려생활의 사용 장면으로 바꿉니다",
    reason: [
      "사료, 간식, 산책용품, 의류, 장난감과 생활용품은 강조할 정보가 서로 다릅니다. 제품 사진과 패키지, 로고, 필수 표기 문구를 먼저 확인한 뒤 문제 상황, 제품 등장, 사용 이점, 구매 유도의 흐름으로 영상을 설계합니다. 실물 자료가 충분하면 실제 이미지를 중심에 두고 AI는 배경이나 전환처럼 보조적인 범위에서 활용합니다.",
      "효능이나 안전성을 입증되지 않은 방식으로 단정하지 않으며, 원료·규격·인증·배송 조건처럼 사실 확인이 가능한 정보만 자막에 반영합니다. 현재 페이지의 이미지는 특정 상품이나 고객 사례가 아닌 FourFeetz의 기존 디자인 자산을 활용한 서비스 예시입니다.",
    ],
    recommended: [
      { title: "고객 상황 제시", description: "산책, 급여, 놀이, 휴식 등 제품이 필요한 순간을 짧게 보여 줍니다." },
      { title: "제품 집중 화면", description: "패키지, 형태, 색상과 사용 방법이 잘 보이도록 시선을 모읍니다." },
      { title: "구매 근거 정리", description: "소재, 규격, 관리법과 검증 가능한 장점을 읽기 쉬운 자막으로 구성합니다." },
      { title: "판매 채널 연결", description: "브랜드명, 쇼핑몰 주소, 검색어 또는 프로모션 정보를 마지막에 안내합니다." },
    ],
    trustTitle: "구매 전환을 돕는 신뢰 요소",
    trust: ["실제 제품과 일치하는 패키지·색상", "검증 가능한 소재·규격 정보", "과장하지 않은 사용 장면", "명확한 구매처·배송·문의 안내"],
    channels: ["인스타그램 릴스·광고", "유튜브 쇼츠", "틱톡", "스마트스토어·자사몰 상세페이지", "카카오톡 채널·라이브커머스 예고"],
    deliverables: ["9:16 제품 홍보영상", "브랜드 로고·패키지·구매 문구 적용", "제품별 핵심 메시지와 자막", "쇼핑몰 링크 유도용 엔드카드", "캠페인별 짧은 변형본 별도 협의"],
    process: [
      { title: "제품 자료 검토", description: "제품 사진, 상세 정보, 타깃 고객과 금지 표현을 함께 확인합니다." },
      { title: "콘셉트와 견적 확정", description: "판매 채널과 광고 목적에 맞춰 길이, 장면, 납품 규격을 정합니다." },
      { title: "스토리보드·문구 확인", description: "제작 전에 핵심 장면과 사실 표기 문구를 브랜드와 맞춥니다." },
      { title: "제작 및 시안 검수", description: "영상, 편집, 음악과 자막을 구성하고 제품 표현의 정확성을 검수합니다." },
      { title: "수정·채널별 납품", description: "합의한 수정을 반영한 뒤 게시 채널에 맞는 최종 파일을 전달합니다." },
    ],
    faqs: [
      { question: "제품을 보내야 하나요?", answer: "고해상도 제품 사진과 패키지 자료만으로 가능한 구성도 있습니다. 질감, 사용 과정이나 실제 크기를 정밀하게 보여 줘야 한다면 촬영 자료 또는 제품 제공 방식이 필요한지 상담에서 안내합니다." },
      { question: "상세페이지에도 영상을 넣을 수 있나요?", answer: "가능합니다. 쇼핑몰이 지원하는 파일 형식과 용량을 확인해 세로형 또는 가로형 결과물을 협의할 수 있습니다." },
      { question: "제품 효능 문구도 만들어 주나요?", answer: "제공된 공식 자료를 바탕으로 읽기 쉬운 문구를 제안하지만, 확인되지 않은 효능이나 의학적 표현은 만들지 않습니다. 최종 표기 책임과 검수 절차도 제작 전에 협의합니다." },
      { question: "여러 상품을 한 영상에 넣을 수 있나요?", answer: "가능하지만 짧은 영상에서 정보가 과해질 수 있습니다. 대표 제품 중심의 브랜드 영상 또는 제품별 시리즈 중 목적에 맞는 구성을 제안합니다." },
      { question: "광고용 짧은 버전도 필요한데 가능한가요?", answer: "기본 영상에서 핵심 장면을 추려 6초·10초 등 짧은 변형본을 만드는 방식은 원본 기획과 함께 별도 견적할 수 있습니다." },
    ],
    finalTitle: "제품의 장점을 스크롤 안에서 이해시키세요.",
    finalDescription: "판매 채널, 제품 자료와 광고 목적에 맞는 영상 구성을 함께 설계합니다.",
  },
  {
    slug: "veterinary",
    cardTitle: "동물병원",
    cardDescription: "진료 범위를 과장하지 않고 병원의 안내, 청결과 보호자 안심 요소를 차분하게 전합니다.",
    cardBadge: "서비스 안내",
    title: "동물병원을 위한 AI 홍보영상 제작",
    description: "보호자가 방문 전에 확인해야 할 정보를 정확하고 차분한 영상으로 안내합니다.",
    image: "/images/insights/production/character-consistency-family.png",
    imageAlt: "밝고 정돈된 스튜디오에서 여러 동물 캐릭터가 나란히 있는 FourFeetz 제작 장면",
    imageLabel: "서비스 예시 이미지",
    eyebrow: "Veterinary Communication",
    intro: "동물병원을 찾는 보호자는 화려한 광고보다 진료 범위, 위치, 운영 시간, 예약 방법과 반려동물을 대하는 태도를 먼저 확인합니다. 짧은 안내 영상은 홈페이지와 플레이스에 흩어진 정보를 한 번에 정리하고, 처음 방문하는 보호자가 어디로 연락하고 무엇을 준비해야 하는지 이해하도록 도울 수 있습니다.",
    reasonTitle: "의료 광고가 아니라 정확한 방문 안내에서 시작합니다",
    reason: [
      "병원 영상은 실제 시설, 의료진과 제공 진료에 근거해야 합니다. 대기 공간, 접수 흐름, 진료 시간, 주차와 예약 안내처럼 확인 가능한 내용을 중심으로 구성하고, AI 이미지는 실제 병원이나 의료행위로 오인되지 않는 설명용 장면과 그래픽에 한정합니다. 치료 결과를 보장하거나 불안을 자극하는 연출은 사용하지 않습니다.",
      "현재 사용한 이미지는 병원 사진이 아니라 밝음, 정돈, 다양한 반려동물을 존중하는 태도를 표현하기 위해 선택한 FourFeetz의 기존 제작 이미지입니다. 페이지와 결과물에서는 이를 ‘서비스 예시 이미지’로 명확히 구분하고 실제 고객 사례처럼 소개하지 않습니다.",
    ],
    recommended: [
      { title: "병원 기본 안내", description: "진료 동물, 진료 과목, 운영 시간과 위치를 간결하게 정리합니다." },
      { title: "방문 준비 정보", description: "예약 여부, 내원 시 준비물, 주차·접수 방법처럼 실용적인 정보를 안내합니다." },
      { title: "공간과 응대 원칙", description: "실제 제공 자료를 바탕으로 청결 관리와 보호자 소통 방식을 보여 줍니다." },
      { title: "문의 연결", description: "응급·야간 진료 여부를 정확히 구분하고 대표 전화나 예약 채널로 연결합니다." },
    ],
    trustTitle: "의료 정보에서 지켜야 할 신뢰 요소",
    trust: ["실제 진료 범위와 운영 정보", "의료진·시설 자료의 정확한 출처", "치료 효과를 단정하지 않는 문구", "응급·야간·예약 조건의 명확한 구분"],
    channels: ["병원 홈페이지", "네이버 플레이스·클립", "인스타그램 릴스", "유튜브 쇼츠", "카카오톡 채널·내원 안내 메시지"],
    deliverables: ["9:16 병원 안내영상", "병원명·로고·대표 연락처 적용", "진료·운영 정보 자막 구성", "차분한 배경음과 읽기 쉬운 화면", "홈페이지용 16:9 버전 추가 협의"],
    process: [
      { title: "사실 자료 확인", description: "진료 범위, 의료진, 운영 시간과 광고상 주의 문구를 병원 자료로 확인합니다." },
      { title: "보호자 동선 기획", description: "검색부터 예약·내원까지 보호자가 필요한 정보 순서로 장면을 설계합니다." },
      { title: "표현·견적 승인", description: "사용할 실제 사진, 설명용 이미지, 자막과 납품 범위를 확정합니다." },
      { title: "영상 제작과 의료 정보 검수", description: "초안 제작 후 병원 측이 명칭, 수치와 오인 가능성을 직접 확인합니다." },
      { title: "수정 후 최종 전달", description: "승인된 수정 사항을 반영하고 채널별 게시 파일을 전달합니다." },
    ],
    faqs: [
      { question: "실제 병원 사진이 꼭 필요한가요?", answer: "실제 공간과 의료진을 소개하려면 병원에서 제공하고 사용 권한을 확인한 사진이 필요합니다. 사진이 부족한 경우에는 로고, 텍스트와 중립적인 설명 그래픽 중심으로 구성하며 AI 장면을 실제 시설처럼 표현하지 않습니다." },
      { question: "수술이나 치료 장면도 만들 수 있나요?", answer: "실제 의료행위로 오해할 수 있는 AI 재현은 권장하지 않습니다. 필요한 경우 병원이 권리를 가진 실제 자료의 사용 가능성과 관련 규정을 먼저 검토해야 합니다." },
      { question: "진료 과목을 모두 넣을 수 있나요?", answer: "가능하지만 짧은 영상에서는 핵심 진료와 보호자가 자주 찾는 정보를 우선하는 편이 이해하기 쉽습니다. 전체 목록은 홈페이지나 플레이스 링크로 이어지게 구성할 수 있습니다." },
      { question: "의료 광고 관련 문구는 누가 확인하나요?", answer: "FourFeetz는 제공된 자료를 바탕으로 표현을 정리하고 과장 문구를 피하지만, 최종 의료 정보와 광고 규정 준수 여부는 병원 측 확인·승인을 거쳐야 합니다." },
      { question: "정기적인 안내 영상도 만들 수 있나요?", answer: "휴진, 예방 일정, 계절별 주의사항처럼 반복 안내가 필요하다면 공통 디자인을 정하고 주제별 시리즈로 운영하는 방식을 상담할 수 있습니다." },
    ],
    finalTitle: "보호자가 안심하고 방문할 수 있는 정보를 전하세요.",
    finalDescription: "병원의 실제 진료와 운영 원칙에 맞는 정확한 영상 구성을 상담합니다.",
  },
  {
    slug: "pet-funeral",
    cardTitle: "반려동물 장례식장",
    cardDescription: "따뜻한 추억, 존중과 위로를 중심으로 절차와 상담 정보를 절제해 안내합니다.",
    cardBadge: "서비스 안내",
    title: "반려동물 장례식장 AI 안내영상",
    description: "보호자의 마음을 존중하며 필요한 절차와 공간의 태도를 차분하게 전달합니다.",
    image: "/images/insights/haru-luna-rainy-window-02-rain-watching.webp",
    imageAlt: "비 오는 창가에서 강아지와 고양이가 조용히 함께 머무는 따뜻한 실내 장면",
    imageLabel: "서비스 예시 이미지",
    eyebrow: "Pet Memorial & Care",
    intro: "반려동물과의 이별을 준비하는 보호자는 자극적인 홍보보다 장례 절차, 이용 시간, 이동 지원, 개별 추모 방식과 상담 창구를 조용히 확인하고 싶어 합니다. 잘 구성된 안내영상은 복잡한 정보를 서두르지 않는 속도로 전달하고, 시설이 생명을 존중하는 방식과 보호자를 대하는 태도를 보여 주는 역할을 합니다.",
    reasonTitle: "설득보다 존중과 명확한 안내가 먼저입니다",
    reason: [
      "영상은 직접적인 죽음이나 장례 장면을 재현하지 않고, 따뜻한 빛, 창가, 손글씨 메시지, 추억을 떠올리는 사물처럼 간접적인 상징을 사용합니다. 귀엽거나 장난스러운 캐릭터 연출, 공포나 슬픔을 과도하게 자극하는 음악과 문구는 배제하고 차분한 화면 전환과 충분한 읽기 시간을 둡니다.",
      "실제 시설의 위치, 허가·등록 정보, 장례 절차, 유골 인도 방식, 비용 안내 원칙과 상담 가능 시간은 업체가 제공한 자료로만 표시합니다. 현재 이미지는 특정 장례식장이나 실제 고객 사례가 아니라 위로와 동행의 정서를 표현한 FourFeetz의 서비스 예시 이미지입니다.",
    ],
    recommended: [
      { title: "조용한 시작", description: "따뜻한 추억과 존중을 연상시키는 차분한 장면으로 보호자의 감정을 배려합니다." },
      { title: "절차 안내", description: "상담, 이동, 추모, 장례와 인도까지 실제 제공 절차를 쉬운 순서로 설명합니다." },
      { title: "확인 가능한 정보", description: "시설 위치, 운영 시간, 개별 진행 여부와 비용 안내 방식을 정확히 표기합니다." },
      { title: "상담 연결", description: "급하게 결정하도록 재촉하지 않고 전화·메시지 상담 방법을 마지막에 안내합니다." },
    ],
    trustTitle: "보호자가 필요로 하는 신뢰 요소",
    trust: ["허가·등록과 실제 시설 정보", "절차·비용·인도 방식의 투명한 안내", "개별 추모와 유골 관리 원칙", "과장·공포·감정 압박이 없는 표현"],
    channels: ["업체 홈페이지 안내 페이지", "네이버 플레이스", "유튜브 안내영상", "인스타그램의 차분한 정보 콘텐츠", "카카오톡 상담 전 안내"],
    deliverables: ["9:16 차분한 안내영상", "업체명·로고·상담 연락처 적용", "절차와 운영 정보 자막", "절제된 음악과 부드러운 화면 전환", "홈페이지용 가로형 안내영상 추가 협의"],
    process: [
      { title: "운영 원칙과 표현 기준 상담", description: "시설 정보, 절차, 보호자 응대 원칙과 사용하지 않을 표현을 먼저 확인합니다." },
      { title: "안내 순서·견적 제안", description: "보호자가 실제로 묻는 순서에 따라 영상 길이와 장면 구성을 제안합니다." },
      { title: "문구와 정서 톤 사전 승인", description: "사실 정보와 위로 문구, 음악 방향을 제작 전에 세심하게 맞춥니다." },
      { title: "제작 및 전체 흐름 검수", description: "장면의 속도, 자막 가독성과 감정적으로 불편한 요소가 없는지 확인합니다." },
      { title: "수정·최종 납품", description: "업체의 사실 확인과 피드백을 반영한 뒤 게시 파일을 전달합니다." },
    ],
    faqs: [
      { question: "실제 장례 장면 없이도 안내가 가능한가요?", answer: "가능합니다. 공간의 일부, 추모 소품, 차분한 자연과 텍스트 중심으로 절차를 설명할 수 있습니다. 직접적인 장면을 보여 주지 않아도 필요한 정보와 운영 태도를 충분히 전달하도록 구성합니다." },
      { question: "AI 동물 캐릭터를 사용하나요?", answer: "이 업종에서는 귀엽거나 장난스러운 캐릭터 연출을 기본적으로 사용하지 않습니다. 필요하더라도 특정 반려동물의 죽음을 재현하지 않고, 보호자의 동의와 서비스의 정서적 맥락을 우선해 매우 제한적으로 검토합니다." },
      { question: "비용 정보를 영상에 넣을 수 있나요?", answer: "업체가 공식적으로 제공하고 변동 조건을 명확히 설명할 수 있는 정보라면 가능합니다. 오해가 없도록 포함 항목과 별도 비용, 최신 확인 경로를 함께 안내하는 방식을 권합니다." },
      { question: "24시간 상담 여부도 표시할 수 있나요?", answer: "실제로 운영되는 상담 시간과 연락 방식을 정확히 확인한 뒤 표시합니다. 상시 대응이 아닌 경우에는 가능한 시간대를 분명히 안내합니다." },
      { question: "홈페이지 첫 화면에 사용할 수 있나요?", answer: "가능합니다. 자동 재생 여부와 소리 사용, 접근성, 페이지 로딩을 고려해 짧은 가로형 또는 무음 배경용 별도 편집이 필요한지 상담에서 구분합니다." },
    ],
    finalTitle: "따뜻한 기억을 존중하는 안내를 준비하세요.",
    finalDescription: "시설의 실제 운영 원칙과 보호자의 마음을 함께 고려한 영상을 상담해 드립니다.",
  },
];

export function getPetIndustryService(slug: string) {
  return petIndustryServices.find((service) => service.slug === slug);
}

export const petVideoLandingMetadata = {
  title: "펫호텔·애견미용실 홍보영상 제작 | 반려동물 업체 | FourFeetz",
  description: "펫호텔·애견미용실 홍보영상의 제작 비용 99,000원부터, 실제 AI 포트폴리오 예시와 예약 홍보 구성 확인. 업체별 맞춤 견적을 상담합니다.",
  path: "/ko/services/pet-video",
  image: "/images/services/pet-hotel-promo-0907-poster.webp",
};
