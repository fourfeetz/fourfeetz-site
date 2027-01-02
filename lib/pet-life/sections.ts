export const petLifeSections = [
  {
    "slug": "emergency-vets",
    "ko": "응급·야간·주말 동물병원",
    "en": "Emergency & Weekend Vets",
    "koDesc": "24시간 응급·야간·주말 진료 동물병원 정보, 전화 문의, 국내외 지도 검색을 제공합니다.",
    "enDesc": "Find emergency, night and weekend veterinary care, Korean hospital contacts and worldwide map searches.",
    "tagKo": "응급 · 야간 · 휴일",
    "tagEn": "Emergency · after-hours",
    "icon": "emergency",
    "detailKo": "공개 진료시간과 전화번호, 지도 연결로 가까운 병원의 접수 여부를 확인합니다.",
    "detailEn": "Find published hours, call clinics directly and locate nearby veterinary services on a map."
  },
  {
    "slug": "benefits",
    "ko": "반려동물 혜택·지원사업 찾기",
    "en": "Pet Benefits Finder",
    "koDesc": "한국·미국·영국·캐나다·호주·일본의 선별된 반려동물 지원사업, 대상·기간·준비서류와 공식 공고를 확인하세요.",
    "enDesc": "Explore selected government and local pet benefits across South Korea, the US, UK, Canada, Australia and Japan. Compare eligibility, dates and official notices.",
    "tagKo": "지원사업 · 공식 공고",
    "tagEn": "Benefits · official notices",
    "icon": "calendar",
    "detailKo": "6개국의 국가·지역별 지원금, 신청 자격과 필요한 일정·서류를 확인합니다.",
    "detailEn": "Find selected benefits across six countries and check eligibility, documents and dates."
  },
  {
    "slug": "facilities",
    "ko": "반려동물 시설 찾기",
    "en": "Pet Facilities & Activities",
    "koDesc": "호텔·돌봄·카페·훈련소 등 반려동물 시설의 지역, 수용 조건, 공개 가격, 시설 비교와 지도 검색.",
    "enDesc": "Find pet boarding, dog-friendly cafes, play areas and training, compare published facilities and conditions, and search worldwide maps.",
    "tagKo": "호텔 · 카페 · 훈련소",
    "tagEn": "Boarding · cafes · training",
    "icon": "facility",
    "detailKo": "지역별 시설과 반려동물 동반 가능 조건, 운영 정보와 이용 비용을 비교합니다.",
    "detailEn": "Compare locations, pet admission conditions, facility details and published prices."
  },
  {
    "slug": "funerals",
    "ko": "반려동물 장례식장 찾기",
    "en": "Pet Funeral & Cremation",
    "koDesc": "반려동물 장례식장 지역별 연락처·장례비·개별화장·운구·추모서비스와 공식 인허가 확인을 비교하세요.",
    "enDesc": "Find pet funeral and cremation services, compare published rates, transport and memorial options, and check licensing.",
    "tagKo": "장례 · 운구 · 추모",
    "tagEn": "Funeral · transport · memorial",
    "icon": "memorial",
    "detailKo": "장례식장 공개 요금과 포함 항목을 비교하고 전화·지도·공식 인허가 조회로 확인합니다.",
    "detailEn": "Compare posted rates and inclusions, check official registration and contact providers directly."
  },
  {
    "slug": "local-prices",
    "ko": "우리 동네 반려동물 물가지도",
    "en": "Local Pet Service Prices",
    "koDesc": "지역과 업종별 미용·호텔·유치원 공개 요금을 확인하고 예상 비용을 비교하세요.",
    "enDesc": "Compare published grooming, boarding and daycare prices across selected Korean regions.",
    "tagKo": "미용 · 호텔 · 유치원",
    "tagEn": "Grooming · boarding · daycare",
    "icon": "chart",
    "detailKo": "어떤 항목이 기본 요금에 포함되는지 확인하고 추가 요금을 직접 비교합니다.",
    "detailEn": "Check what is included in listed rates and compare additional fees."
  },
  {
    "slug": "life-checklist",
    "ko": "반려동물 생애 준비센터",
    "en": "Pet Life-stage Checklist",
    "koDesc": "입양 준비부터 일상 돌봄, 노령기와 추모까지 단계별로 할 일을 확인하고 저장하세요.",
    "enDesc": "Keep a practical checklist from adoption and everyday care through senior years and remembrance.",
    "tagKo": "입양 · 돌봄 · 노령기",
    "tagEn": "Adoption · care · senior years",
    "icon": "check",
    "detailKo": "준비할 사항을 한 번에 보고 완료한 항목을 표시해 다음 방문 때 이어갈 수 있습니다.",
    "detailEn": "Review each stage, mark completed tasks and continue on the same device later."
  }
] as const;
export const petLifeGuide = { slug:"guide",ko:"1분 반려생활 맞춤 안내",en:"One-minute Pet Life Guide" } as const;
export const petLifePaths = ["/pet-life", "/pet-life/guide", ...petLifeSections.map(section => "/pet-life/" + section.slug)];
