type Copy = { ko: string; en: string };
export type PetPick = {
  slug: string;
  name: Copy;
  category: "walk" | "care" | "play" | "rest";
  check: Copy;
  reason: Copy;
  directUrl: string;
  source: string;
};

export const petPicks: PetPick[] = [
  {
    slug: "biteme-jelly-bear-led",
    name: { ko: "바잇미 젤리곰 LED 블링커", en: "BITE ME Jelly Bear LED blinker" },
    category: "walk",
    reason: { ko: "저녁 산책 때 반려견의 위치를 쉽게 확인하기 위한 보조 조명입니다.", en: "A small secondary light for keeping your dog visible on evening walks." },
    check: { ko: "고정 방식, 충전 방식, 생활방수 여부를 확인하세요. 안전을 보장하는 장비는 아닙니다.", en: "Check attachment, charging and water resistance. It does not guarantee safety." },
    directUrl: "https://www.coupang.com/vp/products/7469700672?itemId=19488821239&vendorItemId=86847742882",
    source: "https://pages.coupang.com/p/170853",
  },
  {
    slug: "biteme-bosom-pads",
    name: { ko: "바잇미 보솜 배변패드 표준형 무향", en: "BITE ME Bosom standard unscented training pads" },
    category: "care",
    reason: { ko: "실내 배변 공간을 관리할 때 사용하는 무향 패드입니다.", en: "Unscented pads for maintaining an indoor toilet area." },
    check: { ko: "반려견 크기, 패드 실측 크기와 매수를 비교하고 교체 빈도를 고려하세요.", en: "Compare pad dimensions and count against your dog's size and replacement needs." },
    directUrl: "https://www.coupang.com/vp/products/7655778690?itemId=28075866728&vendorItemId=95032408835",
    source: "https://pages.coupang.com/p/170853",
  },
  {
    slug: "dr-felis-magic-tunnel",
    name: { ko: "닥터펠리스 캣트리스 매직터널 스크래쳐", en: "Dr. Felis Cattris Magic Tunnel scratcher" },
    category: "play",
    reason: { ko: "고양이가 긁고 탐색할 수 있는 실내 공간을 마련할 때 살펴볼 제품입니다.", en: "An option when creating an indoor scratching and exploring area for your cat." },
    check: { ko: "입구 크기, 설치 면적, 흔들림 여부를 확인하고 고양이가 안전하게 드나드는지 관찰하세요.", en: "Check openings, floor space and stability, and supervise your cat's access." },
    directUrl: "https://www.coupang.com/vp/products/7755860356?itemId=20903344032&vendorItemId=87970363109",
    source: "https://pages.coupang.com/p/127312",
  },
  {
    slug: "dr-felis-pocat-nest",
    name: { ko: "닥터펠리스 포캣네스트 고양이 방석", en: "Dr. Felis Pocat Nest cat cushion" },
    category: "rest",
    reason: { ko: "고양이가 자주 쉬는 장소에 마련할 휴식 용품입니다.", en: "A resting accessory for the places your cat already likes to nap." },
    check: { ko: "내부 치수 및 소재, 세탁 방법을 확인하세요. 반려동물마다 선호하는 형태가 다릅니다.", en: "Check inner dimensions, materials and cleaning instructions. Individual preferences vary." },
    directUrl: "https://www.coupang.com/vp/products/7048272730?itemId=17974472221&vendorItemId=85287181235",
    source: "https://pages.coupang.com/p/127312",
  },
];

export function validCoupangAffiliateLink(value: string | undefined): boolean {
  if (!value) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.host === "link.coupang.com"
      && !url.username && !url.password && !url.search && !url.hash
      && /^\/a\/[A-Za-z0-9]+\/?$/.test(url.pathname);
  } catch { return false; }
}

export function resolvePetPickLink(pick: PetPick, affiliateUrl?: string): { href: string; affiliate: boolean } {
  return affiliateUrl && validCoupangAffiliateLink(affiliateUrl)
    ? { href: affiliateUrl, affiliate: true }
    : { href: pick.directUrl, affiliate: false };
}


/** Owner-generated links, matched in the order of the owner's product screenshots. */
export const verifiedCoupangLinks = [
  {
    slug: "coupang-8321608024", href: "https://link.coupang.com/a/jWQEjU7wbc",
    name: { ko: "하웃 강아지 두꺼운 배변패드 71g", en: "HOUT thick dog training pads, 71 g" },
    option: { ko: "60 × 75cm · 4팩", en: "60 × 75 cm · 4 packs" },
    check: { ko: "반려견 크기와 배변 공간에 맞는지 확인하세요.", en: "Check the dimensions against your dog's size and toilet area." },
    category: "care",
  },
  {
    slug: "coupang-7299719601", href: "https://link.coupang.com/a/jWQQNY1Gsm",
    name: { ko: "탐사 실속형 배변패드", en: "Tamsa value training pads" },
    option: { ko: "76 × 60cm · 50개입 · 1팩", en: "76 × 60 cm · 50 pads · 1 pack" },
    check: { ko: "패드 크기와 매수, 교체 빈도를 확인하세요.", en: "Check pad dimensions, count and replacement frequency." },
    category: "care",
  },
  {
    slug: "coupang-8482755750", href: "https://link.coupang.com/a/jWQTPBSE6m",
    name: { ko: "독스랩 강아지 패딩 하네스 산책 조끼", en: "DOGSLAB padded dog harness walking vest" },
    option: { ko: "L · 카키 · 1개", en: "L · Khaki · 1 item" },
    check: { ko: "가슴둘레와 등길이, 하네스 착용 상태를 확인하세요.", en: "Check chest girth, back length and harness fit." },
    category: "walk",
  },
  {
    slug: "coupang-8423144896", href: "https://link.coupang.com/a/jWQV3gHuE0",
    name: { ko: "리카리카 강아지 커들리 히트 패딩", en: "LIKALIKA Cuddly Heat dog padded coat" },
    option: { ko: "크림 · 2XL · 1개", en: "Cream · 2XL · 1 item" },
    check: { ko: "가슴둘레, 등길이와 세탁 방법을 확인하세요.", en: "Check chest girth, back length and care instructions." },
    category: "walk",
  },
  {
    slug: "coupang-9267624246", href: "https://link.coupang.com/a/jWQXadGzYq",
    name: { ko: "티파스펫 VPetBr 강아지 디자이너 하네스 패딩 롱코트", en: "VPetBr designer padded dog harness long coat" },
    option: { ko: "베이지 · 2XL · 1개", en: "Beige · 2XL · 1 item" },
    check: { ko: "등길이와 가슴둘레, 움직임에 불편함이 없는지 확인하세요.", en: "Check back length, chest girth and freedom of movement." },
    category: "walk",
  },
].filter(link => validCoupangAffiliateLink(link.href));
