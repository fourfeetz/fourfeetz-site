import type { ToolSlug } from "@/lib/creator-tools/calculations";

const formats = [
  ["유튜브 쇼츠 · 릴스 · 틱톡", "9:16", "1080 × 1920", "오른쪽 버튼과 하단 설명을 피해 얼굴과 앞발 배치"],
  ["유튜브 일반 영상 · 웹 포트폴리오", "16:9", "1920 × 1080", "두 동물 사이의 거리와 주변 풍경을 함께 담기"],
  ["인스타그램 정사각 피드", "1:1", "1080 × 1080", "표지 중심에 눈과 표정이 들어오는지 확인"],
  ["인스타그램 세로 피드", "4:5", "1080 × 1350", "세로로 앉은 동물의 귀와 발끝에 여백 남기기"],
];

const steps = [
  ["기준 이미지를 먼저 확정하세요", "첫 화면에서 얼굴, 목줄 색, 발의 위치와 배경을 확인합니다. 사진부터 수정하면 같은 오류가 있는 장면을 여러 번 생성하는 일을 줄일 수 있습니다."],
  ["한 장면에 한 가지 행동만 담으세요", "모모가 담요를 누르는 장면과 지안을 올려다보는 장면을 나눠 보세요. 앞발은 자연스러운데 시선만 어색하다면 두 번째 장면만 다시 만들 수 있습니다."],
  ["짧은 미리보기로 동작을 확인하세요", "짧은 길이나 낮은 해상도에 더 적은 크레딧이 드는지 먼저 확인하세요. 미리보기에서는 동작과 카메라를 살피고, 최종 출력에서는 털과 눈 주변이 달라지지 않았는지 다시 봅니다."],
  ["재생성 상한선을 정하세요", "예를 들어 세 번째 시도에도 같은 앞발이 미끄러지면 생성을 멈춥니다. 기준 사진에서 발이 가려졌는지 살핀 뒤 구도와 동작 중 한 가지만 바꿔 차이를 확인합니다."],
];

export default function KoreanQuickGuide({ slug }: { slug: ToolSlug }) {
  if (slug === "video-file-size-calculator") return null;
  return <div className="mx-auto max-w-6xl space-y-10 px-5 pb-12 leading-8 text-[#574637] sm:px-6 [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:font-black [&_h2]:text-[#2b2119] [&_h3]:font-bold [&_h3]:text-[#503520]">
    {slug === "ai-video-cost-calculator" ? <>
      <section>
        <h2>AI 영상 제작 비용, 왜 예상보다 더 나올까요?</h2>
        <p className="max-w-4xl">편집에 쓸 다섯 장면을 각각 한 번씩 만들면 생성은 5회입니다. 원하는 표정과 움직임을 얻으려고 장면마다 두 번씩 더 시도하면 총 15회가 됩니다. 한 번에 드는 크레딧이 같다면 처음 예산의 세 배입니다. FourFeetz AI 영상 제작 비용 계산기에서 장면 수를 그대로 두고 시도 횟수만 바꿔 보세요.</p>
      </section>
      <section>
        <h2>비용 계산 시 구분해야 할 두 가지 기준</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-[#eadfce] bg-white p-5">
            <h3>사용량 환산 비용</h3>
            <p>이번 영상에 쓴 크레딧의 금액입니다. 묶음 가격을 크레딧 수로 나눠 단가를 구한 뒤 사용량을 곱합니다. 영상별 생성 원가를 비교할 때 유용합니다.</p>
          </div>
          <div className="rounded-2xl border border-[#eadfce] bg-white p-5">
            <h3>크레딧 묶음 구매 금액</h3>
            <p>직접 입력 모드에서 잔액이 없다고 가정하고 필요한 묶음 전체를 구매할 때의 금액입니다. 기존 잔액과 다음 달 이월 조건을 확인한 뒤 실제 충전 예산을 잡으세요.</p>
          </div>
        </div>
      </section>
      <section>
        <h2>재생성 횟수와 제작 비용을 줄이는 실무 기준 4가지</h2>
        <ol className="max-w-4xl list-decimal space-y-4 pl-5 marker:font-black">
          {steps.map(([heading, body]) => <li key={heading}><h3>{heading}</h3><p>{body}</p></li>)}
        </ol>
      </section>
    </> : <>
      <section>
        <h2>16:9 가로 영상을 9:16 쇼츠로 바꿀 때 생기는 일</h2>
        <p className="max-w-4xl">가로 영상의 높이를 유지한 채 세로 화면을 가득 채우면 <strong>원본 가로 폭의 약 68.4%가 잘리고 31.6%만 남습니다.</strong> 가운데로 자르면 양쪽에서 각각 약 34.2%가 빠집니다. FourFeetz 화면비·해상도 계산기로 남는 폭을 구한 뒤 양끝의 자막과 피사체가 그 안에 들어오는지 확인하세요.</p>
      </section>
      <section>
        <h2>주요 플랫폼별 화면비와 해상도 기준</h2>
        <div className="overflow-x-auto rounded-2xl border border-[#eadfce] bg-white" tabIndex={0} role="region" aria-label="플랫폼별 해상도 비교">
          <table className="w-full min-w-[620px] text-left text-sm leading-6 [&_th]:p-4 [&_td]:p-4">
            <caption className="p-4 text-left">편집 프로젝트를 시작할 때 참고할 예시입니다. 게시 전에는 앱의 미리보기로 실제 표시 영역을 확인하세요.</caption>
            <thead className="bg-[#f2e8dc]"><tr>{["용도와 플랫폼", "화면비", "해상도(px)", "활용 팁"].map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
            <tbody>{formats.map(([use, ratio, size, tip]) => <tr key={ratio} className="border-t border-[#eadfce]"><th scope="row">{use}</th><td>{ratio}</td><td className="whitespace-nowrap">{size}</td><td>{tip}</td></tr>)}</tbody>
          </table>
        </div>
      </section>
      <section className="max-w-4xl space-y-4">
        <h2>화질 저하와 잘림을 줄이는 편집 원칙</h2>
        <div><h3>세로로 자른 뒤의 픽셀 수를 확인하세요</h3><p>가로 1080p 원본은 세로로 자르면 약 608 × 1080픽셀이 남습니다. 가로와 세로 버전이 모두 필요하다면 4K 원본을 확보하거나 세로 컷을 따로 만들어 비교하세요. 확대할 때에는 수염과 눈의 경계부터 확인합니다.</p></div>
        <div><h3>촬영 전 세로 구도를 겹쳐 보세요</h3><p>가로 화면 중앙 약 3분의 1에 세로 가이드를 두고 동물이 움직이는 범위를 확인하세요. 화면 끝의 장난감이 잘리면 카메라를 조금 뒤로 빼거나 장난감을 따로 보여 주는 컷을 계획합니다.</p></div>
        <div><h3>자막과 로고를 실제 화면에서 확인하세요</h3><p>세로 1920픽셀이라면 하단에서 20~25% 위인 384~480픽셀 부근에 자막을 놓고 시작해 보세요. 오른쪽 조작 버튼과 하단 설명, 채널 로고를 함께 켜고 두 줄 자막까지 확인해 위치를 조정합니다. 이 여백은 기기마다 달라질 수 있습니다.</p></div>
      </section>
    </>}
  </div>;
}
