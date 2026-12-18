export default function PetMindShop() {
  return (
    <aside
      id="pick"
      aria-labelledby="pet-mind-pick"
      className="mt-12 flex scroll-mt-24 flex-col gap-5 rounded-3xl border border-[#cadfcf] bg-[#f1f8f2] p-6 text-[#213e30] md:flex-row md:items-center md:justify-between md:p-9"
    >
      <div className="max-w-2xl break-keep">
        <p className="text-sm font-bold text-[#286142]">제휴 광고 · 네이버 쇼핑 커넥트</p>
        <h2 id="pet-mind-pick" className="mt-2 text-2xl font-extrabold">멍냥마음 PICK</h2>
        <p className="mt-2 leading-relaxed">루루와 모모처럼 포근한 자리를 좋아하는 강아지와 고양이를 위해 FourFeetz Studio가 고른 반려용품을 만나보세요.</p>
        <p id="shop-disclosure" className="mt-3 text-sm leading-relaxed">
          이 포스팅은 네이버 쇼핑 커넥트 활동의 일환으로, 판매 발생 시 수수료를 제공받습니다.
        </p>
      </div>
      <a
        href="https://naver.me/Gzdv6kFN"
        target="_blank"
        rel="sponsored nofollow noopener noreferrer"
        aria-describedby="shop-disclosure"
        className="shrink-0 rounded-full bg-[#17623d] px-5 py-3 text-center font-bold text-white hover:bg-[#104c30]"
      >
        네이버 크리에이터샵 보기 <span aria-hidden="true">↗</span>
        <span className="sr-only"> (새 창)</span>
      </a>
    </aside>
  );
}
