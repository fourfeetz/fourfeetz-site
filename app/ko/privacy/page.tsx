import type { Metadata } from "next";
import StaticInfoPage from "@/components/StaticInfoPage";
import { languageAlternates } from "@/lib/localization";
import { koreanPageTypographyClass } from "@/lib/koreanServiceStyles";

export const metadata: Metadata = {
  title: { absolute: "개인정보 처리방침 | FourFeetz" },
  description: "FourFeetz의 개인정보 수집, 이용, Google Analytics, 쿠키 및 고객 사진 처리 원칙을 안내합니다.",
  alternates: languageAlternates("/privacy", "/ko/privacy"),
};

export default function KoreanPrivacyPage() {
  return <StaticInfoPage eyebrow="정책" title="개인정보 처리방침" description="이 정책은 FourFeetz Studios 웹사이트를 방문하거나 스튜디오에 문의할 때 정보가 어떻게 처리되는지 설명합니다." updated="2026년 12월 30일" updatedLabel="최종 수정일" mainClassName={koreanPageTypographyClass} sections={[
    { title: "수집하는 정보", paragraphs: ["문의 시 이름, 이메일 주소, 소속 또는 채널명, 반려동물 사진과 메시지처럼 방문자가 직접 제공하는 정보를 받을 수 있습니다. 제작 및 스토어 문의 양식으로 제출한 이름(선택), 이메일 또는 전화번호, 문의 내용, 문의 종류와 시각은 비공개 서버 저장소에 보관되며 인증된 관리자만 확인합니다. 접수 및 중복 방지에 필요한 보안 해시를 저장할 수 있으며, 원문 IP 주소나 브라우저 정보는 문의 데이터베이스에 저장하지 않습니다. 이 양식에서 사진·결제정보·다운로드 토큰을 받지 않습니다. 이메일 링크를 이용한 직접 문의도 가능합니다. 웹사이트 운영과 보호를 위해 호스팅, 보안, 분석 서비스가 기본적인 기술 정보를 수집할 수도 있습니다."] },
    { title: "정보 이용 방식", items: ["문의에 응답하고 요청한 서비스에 관해 소통합니다.", "웹사이트를 운영·보호·유지하고 개선합니다.", "전체적인 웹사이트 이용 현황과 콘텐츠 성과를 파악합니다.", "법적 의무를 이행하고 오용 또는 부정을 방지합니다."] },
    { title: "쿠키 및 서비스 제공업체", paragraphs: ["FourFeetz는 페이지 방문과 상호작용을 파악하기 위해 Google Analytics를 사용합니다. Google Analytics는 쿠키와 온라인 식별자를 이용하고 브라우저·기기 정보, 유입 경로 등을 수집할 수 있으며, 이 정보를 완전히 익명인 정보로 간주해서는 안 됩니다. 호스팅 및 임베디드 미디어 제공업체도 해당 서비스에 접속할 때 기술 정보를 처리할 수 있습니다.", <span key="google-privacy"><a className="font-bold underline" href="https://policies.google.com/technologies/partner-sites?hl=ko">Google 서비스 사용 사이트에서 수집한 정보의 처리 방식</a>을 확인할 수 있습니다. 브라우저에서 쿠키를 관리하거나 <a className="font-bold underline" href="https://tools.google.com/dlpage/gaoptout?hl=ko">Google Analytics 차단 브라우저 부가기능</a>을 사용할 수 있습니다.</span>] },
    { title: "Google 광고 및 맞춤 광고 선택", paragraphs: ["이 사이트는 Google AdSense 도입을 준비하고 있으며 이 방침을 게시하는 것만으로 광고가 활성화되지는 않습니다. Google 광고가 활성화되면 Google을 포함한 제3자 광고 제공업체가 이 사이트 및 다른 사이트의 이전 방문 기록을 바탕으로 광고를 제공하기 위해 쿠키를 사용할 수 있습니다. Google과 파트너는 광고 쿠키를 이용해 해당 방문 기록에 따른 맞춤 광고를 제공할 수 있습니다. 광고를 활성화하기 전에는 실제 방문자 지역과 선택한 광고 설정에 적용되는 동의 요건을 별도로 확인해야 합니다.", <span key="ad-choices"><a className="font-bold underline" href="https://myadcenter.google.com/">Google 내 광고 센터</a>에서 맞춤 광고를 관리하거나 해제할 수 있습니다. 참여하는 제3자 업체의 광고 쿠키는 <a className="font-bold underline" href="https://optout.aboutads.info/">YourAdChoices</a>에서도 관리할 수 있습니다. 맞춤 광고를 해제해도 광고 자체가 사라지는 것은 아닙니다.</span>] },
    { title: "Infolinks 광고 및 동의", paragraphs: ["Infolinks 연동이 활성화된 경우 FourFeetz는 Infolinks 스크립트를 불러오기 전에 광고 동의를 요청합니다. 광고를 허용하면 Infolinks가 광고 선택·제공·노출 제한·측정을 위해 쿠키, 기기 및 브라우저 정보, IP 기반 위치, 온라인 식별자와 상호작용 정보를 처리할 수 있습니다. 거부하면 Infolinks 스크립트를 불러오지 않습니다.", <span key="infolinks-privacy">선택은 현재 브라우저에 저장되며 ‘광고 개인정보’ 버튼에서 변경할 수 있습니다. 처리 내용과 거부 방법은 <a className="font-bold underline" href="https://www.infolinks.com/privacy-policy/">Infolinks 개인정보처리방침</a>에서 확인할 수 있습니다. 연동을 활성화하더라도 Infolinks의 사이트 심사 승인이나 광고 게재 시작을 의미하지 않습니다.</span>] },
    { title: "고객 사진과 제작 자료", paragraphs: ["고객이 제공한 반려동물 사진, 이야기와 문구는 문의 검토와 합의된 제작을 위해 사용합니다.", "고객 사진이나 제작 결과물을 FourFeetz 포트폴리오 또는 홍보 자료로 공개하려면 별도 동의를 받는 것을 원칙으로 합니다. 구체적인 보관 기간과 삭제 방식은 프로젝트 시작 전 합의 내용에 따릅니다."] },
    { title: "인사이트 질문", paragraphs: ["질문을 제출하면 닉네임, 질문 본문, 제출 시각, IP 주소와 브라우저 정보에서 만든 일방향 보안 해시, 봇 검증 결과가 승인·스팸 방지·중복 제출 및 요청 제한을 위해 처리됩니다. IP 주소와 브라우저 원문은 질문 데이터베이스에 저장하지 않습니다.", "질문은 관리자 승인 전 공개되지 않으며, 승인된 닉네임과 본문만 공개됩니다. 비회원 삭제를 위해 생성된 관리 토큰은 원문 대신 해시로 저장되고 원문 토큰은 제출한 브라우저에 보관됩니다. Cloudflare Turnstile을 사용하는 경우 해당 제공업체가 봇 검증을 위한 기술 정보를 처리할 수 있습니다. 질문 또는 비공개 문의 접수 시 운영자에게 관리자 화면 링크와 접수 사실만 알릴 수 있으며, 질문 본문이나 고객 연락처는 알림 메일에 넣지 않습니다.", "질문에 이름, 이메일, 전화번호, 주소나 민감한 개인정보를 입력하지 마세요. 삭제 토큰을 잃은 경우 fourfeetzstudio@gmail.com으로 삭제를 요청할 수 있습니다."] },
    { title: "제휴 및 추천 링크", paragraphs: ["FourFeetz의 일부 페이지에는 실제 제작 워크플로에서 사용하는 제품과 서비스의 제휴 또는 추천 링크가 포함될 수 있습니다.", "방문자가 이 링크를 통해 등록하거나 구매하면 방문자에게 추가 비용 없이 FourFeetz가 수수료, 추천 보상 또는 프로모션 크레딧을 받을 수 있습니다.", "이러한 관계는 FourFeetz의 편집 의견이나 추천에 영향을 주지 않습니다."] },
    { title: "국제 개인정보 보호 권리", paragraphs: ["유럽경제지역(EEA), 영국, 스위스 또는 적용 가능한 개인정보 보호법이 있는 기타 지역에 거주하는 경우, 개인정보의 열람, 정정, 삭제 또는 처리 제한과 관련한 추가 권리가 있을 수 있습니다."] },
    { title: "보유 기간 및 선택권", paragraphs: ["현재 모든 문의와 제작 자료에 공통으로 적용하는 고정 보관 기간은 정해져 있지 않습니다. FourFeetz는 수집 목적, 법적 의무 또는 분쟁 해결에 합리적으로 필요한 범위에서 정보를 보유하며, 프로젝트별 보관·삭제 조건은 제작 시작 전에 확인해야 합니다. 적용 법령에 따라 fourfeetzstudio@gmail.com으로 열람, 정정 또는 삭제를 요청할 수 있습니다."] },
    { title: "사업자 정보", paragraphs: ["상호: 포피츠(FourFeetz) · 대표자: 박민식 · 사업자등록번호: 865-16-02920 · 이메일: fourfeetzstudio@gmail.com"] },
    { title: "정책 변경", paragraphs: ["웹사이트와 스튜디오 서비스가 발전함에 따라 이 정책을 업데이트할 수 있습니다. 상단 날짜는 최신 수정일을 나타내며, 업데이트 후 웹사이트를 계속 이용하면 수정된 정책이 적용됩니다."] },
  ]} />;
}
