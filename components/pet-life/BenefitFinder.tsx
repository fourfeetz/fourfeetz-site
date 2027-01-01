"use client";

import { useEffect, useState } from "react";

type Lang = "ko" | "en";
type Text = Record<Lang, string>;
type Kind = "registration" | "medical" | "adoption" | "education" | "other";
type Region = "gyeongnam" | "seoul" | "gyeonggi" | "busan" | "daejeon" | "jeonnam" | "incheon" | "gyeongbuk" | "jeonbuk" | "nationwide";
type Stage = "announced" | "preparing" | "archive" | "resource";
type DateEntry = { date: string; label: Text };
type Notice = {
  id: string; region: Region; kind: Kind; stage: Stage; title: Text; place: Text;
  amount: Text; period: Text; eligible: Text; steps: Text[]; source: string; sourceName: Text; publication: Text;
  start?: string; end?: string; dates?: DateEntry[];
};
const bi = (ko: string, en: string): Text => ({ ko, en });
const VERIFIED = "2027-01-01";
const regionLabels: Record<Region, Text> = {
  gyeongnam: bi("경남", "South Gyeongsang"), seoul: bi("서울", "Seoul"), gyeonggi: bi("경기", "Gyeonggi"),
  busan: bi("부산", "Busan"), daejeon: bi("대전", "Daejeon"), jeonnam: bi("전남", "South Jeolla"),
  incheon: bi("인천", "Incheon"), gyeongbuk: bi("경북", "North Gyeongsang"), jeonbuk: bi("전북", "North Jeolla"), nationwide: bi("전국 · 온라인", "Nationwide / online"),
};
const kindLabels: Record<Kind, Text> = {
  registration: bi("동물등록", "Registration"), medical: bi("진료·돌봄", "Care & treatment"), adoption: bi("입양", "Adoption"),
  education: bi("교육·행사", "Education & events"), other: bi("기타 복지", "Other support"),
};
const open = bi("접수 시작일", "Application opening");
const close = bi("접수 마감일", "Application deadline");
const data: Notice[] = [
  {
    id: "gimhae-chip-2027", region: "gyeongnam", kind: "registration", stage: "announced",
    title: bi("김해시 안심 내장칩 등록 지원", "Gimhae microchip registration support"), place: bi("경남 김해시", "Gimhae, South Gyeongsang"),
    amount: bi("마리당 최대 3만원", "Up to ₩30,000 per animal"),
    period: bi("2027.01.04부터 · 예산 소진 시 종료", "From 4 Jan 2027; until funds run out"), start: "2027-01-04", end: "2027-12-31", dates: [{ date: "2027-01-04", label: open }],
    eligible: bi("김해시민이 키우는 개·고양이. 내장형 등록비 4만원 기준 최대 3만원, 가구당 최대 2마리. 선착순 1,000마리 규모.", "Dogs and cats owned by Gimhae residents. Up to ₩30,000 of a ₩40,000 registration cost; up to two animals per household. The announced volume is 1,000 animals, first come first served."),
    steps: [bi("주소지 읍·면·동 행정복지센터에 신청·잔여 예산·서류를 확인하세요.", "Confirm remaining funds, documents and application procedure with your local community office."),
      bi("내장형 등록 비용과 지원 방식, 시술 전 신청이 필요한지 먼저 확인하세요.", "Confirm microchip costs, reimbursement and any pre-approval before registration."),
      bi("등록증과 비용 증빙을 보관하세요.", "Keep proof of registration and the receipt.")],
    source: "https://gimhae.go.kr/04217.web", sourceName: bi("김해시 대동면 공지사항 목록 (내장칩 등록 지원 안내)", "Gimhae Daedong-myeon notices (microchip support)"), publication: bi("2026.12.29 게시", "Posted 29 Dec 2026"),
  },
  {
    id: "gimhae-medical-2027", region: "gyeongnam", kind: "medical", stage: "announced",
    title: bi("김해시 사회적 약자 반려동물 진료비 지원", "Gimhae veterinary-cost support for vulnerable households"), place: bi("경남 김해시", "Gimhae, South Gyeongsang"),
    amount: bi("가구당 최대 12만원", "Up to ₩120,000 per household"),
    period: bi("2027.01.04부터 · 예산 소진 시 종료", "From 4 Jan 2027; until funds run out"), start: "2027-01-04", end: "2027-12-31", dates: [{ date: "2027-01-04", label: open }],
    eligible: bi("김해시에 주민등록된 기초수급자·차상위계층·지원대상 한부모가족·중증장애인 및 장애인 보조견 소유자 등. 내장형 등록 필요. 2027년 진료·장례비 증빙만 인정, 미용 제외. 약 100가구 선착순.", "Gimhae residents in the specified low-income, single-parent or disability groups, including eligible service-dog owners. Microchip registration required; eligible 2027 treatment/funeral receipts only, no grooming. About 100 households, first come first served."),
    steps: [bi("관할 읍·면·동 행정복지센터 또는 김해시 축산과(055-350-4135)에 신청 순서와 예산을 확인하세요.", "Check the process and budget with your local community office or the city livestock department (055-350-4135)."),
      bi("대상자 증명·내장형 등록 여부와 김해시 내 진료기관 조건을 먼저 확인하세요.", "Check eligibility evidence, microchip status and the requirement to use a local clinic."),
      bi("2027년 발행 영수증과 공고 첨부 신청서류를 준비하세요.", "Prepare receipts issued in 2027 and the forms attached to the official notice.")],
    source: "https://gimhae.go.kr/00024.web?amode=view&idx=2600372", sourceName: bi("김해시 2027년 진료비 지원 공고", "Gimhae 2027 veterinary-cost notice"), publication: bi("2026.12.29 게시 · 진영읍 공지에서 접수 시작일 확인", "Posted 29 Dec 2026; opening checked in Jinyeong-eup notices"),
  },
  {
    id: "seocho-health-2027", region: "seoul", kind: "education", stage: "announced",
    title: bi("서초동물사랑센터 반려견 기초 건강관리 교육", "Seocho introductory canine health class"), place: bi("서울 서초구", "Seocho, Seoul"),
    amount: bi("수강료 5,000원", "₩5,000 class fee"),
    period: bi("접수 2027.01.05 10:00 ~ 01.10 16:00 · 교육 01.16 10:00~12:00", "Apply 5 Jan 10:00 to 10 Jan 16:00; class 16 Jan 10:00–12:00 (KST)"),
    start: "2027-01-05", end: "2027-01-10", dates: [{date: "2027-01-05", label: open}, {date: "2027-01-10", label: close}],
    eligible: bi("반려견 보호자 대상 이론교육, 반려견 동반 불가. 서초구민 우선, 타 지역은 잔여석 있을 때 신청순 선정. 정원 6명.", "A theory class for dog guardians; dogs do not attend. Seocho residents have priority; others may be accepted if seats remain. Six places stated."),
    steps: [bi("원문에서 최신 모집상태와 교육일을 다시 확인하세요.", "Check the latest enrollment status and class date on the official page."),
      bi("서초구민은 거주 증빙을 준비하세요.", "Seocho residents should prepare proof of residence."),
      bi("참가비·환불 조건을 확인하고 센터에서 직접 신청하세요. 개별 진료나 처방은 하지 않습니다.", "Check payment and refund conditions and apply directly with the center; individual diagnosis and prescriptions are not provided.")],
    source: "https://www.seocho.go.kr/site/animal/ex/animal/AnimalLectureFView.do?alIdx=AL00000019", sourceName: bi("서초동물사랑센터 프로그램 신청", "Seocho Animal Welfare Center course listing"), publication: bi("2027년 1월 일정 · 01.01 접수대기 표시", "January 2027 schedule; pending on 1 Jan"),
  },
  {
    id: "gyeongju-neuter-2027", region: "gyeongbuk", kind: "other", stage: "preparing",
    title: bi("경주시 실외사육견 중성화 지원사업 준비 소식", "Gyeongju outdoor-dog neutering: program preparation"), place: bi("경북 경주시", "Gyeongju, North Gyeongsang"),
    amount: bi("주민 지원금·신청일 확인 전", "Resident amount and dates not confirmed"),
    period: bi("2027년도 참여 동물병원 모집 공고 확인", "2027 participating-clinic recruitment published"),
    eligible: bi("확인된 공고는 시행 동물병원 대상입니다. 보호자 접수 시작을 뜻하지 않습니다.", "The notice was for participating veterinary hospitals, not an invitation for pet owners to apply."),
    steps: [bi("시청에서 보호자 대상 별도 공고가 나오는지 확인하세요.", "Look for a separate resident-facing notice."),
      bi("지원 대상·지역·지정 병원·자부담·신청일을 확인한 뒤 예약하세요.", "Confirm eligibility, geographic area, designated clinics, co-pay and dates before booking.")],
    source: "https://www.gyeongju.go.kr/open_content/ko/page.do?mnu_uid=423&parm_bod_uid=343889&step=258", sourceName: bi("경주시 시행 동물병원 모집 공고", "Gyeongju participating-clinic notice"), publication: bi("2026년 12월 공고", "December 2026 notice"),
  },
  {
    id: "paju-neuter-2027", region: "gyeonggi", kind: "other", stage: "preparing",
    title: bi("파주시 실외사육견 중성화 지원사업 준비 소식", "Paju outdoor-dog neutering: program preparation"), place: bi("경기 파주시", "Paju, Gyeonggi"),
    amount: bi("주민 지원금·신청일 확인 전", "Resident amount and dates not confirmed"),
    period: bi("2027년도 협력 동물병원 모집 공고 확인", "2027 partner-clinic recruitment published"),
    eligible: bi("협력 병원 모집 자료로, 보호자 지원 자격이나 접수 여부는 별도 공고로 확인해야 합니다.", "A partner-clinic recruitment notice; pet-owner eligibility and applications need a separate official announcement."),
    steps: [bi("관할 파주시 동물관리과의 주민 대상 공고를 확인하세요.", "Check the Paju animal management department for resident-facing information."),
      bi("등록 여부, 사육 환경과 비용 조건은 새 공고 기준으로 확인하세요.", "Confirm registration, keeping environment and cost requirements under the new notice.")],
    source: "https://mayor.paju.go.kr/user/board/BD_board.view.do?bbsCd=1022&q_ctgCd=4063&seq=20261209163824750", sourceName: bi("파주시 협력동물병원 모집 공고", "Paju partner-clinic recruitment"), publication: bi("2026.12.09 게시", "Posted 9 Dec 2026"),
  },
  {
    id: "epis-dog-learning", region: "nationwide", kind: "education", stage: "resource",
    title: bi("동물사랑배움터 반려견 입양 전 교육", "EPIS online pre-adoption education for dog guardians"), place: bi("전국 온라인", "Nationwide online"),
    amount: bi("공공 교육 자료 · 과정 조건 확인", "Public education; check course terms"), period: bi("공식 교육 과정 페이지 확인", "See current official course page"),
    eligible: bi("반려견 입양 준비 시 참고할 수 있는 공식 교육. 입양 전 고려사항, 사회화, 건강관리 기초 과정.", "Official preparation course covering adoption considerations, socialization and basic health management."),
    steps: [bi("원문에서 수강신청·현재 과정 조건을 확인하세요.", "Review enrollment and current course terms on the original site."),
      bi("수료증이 필요하면 수강신청 후 이수 기준에 맞춰 완료하세요.", "If you need a certificate, enroll and meet the published completion requirements.")],
    source: "https://apms.epis.or.kr/home/kor/learn/online/view.do?act=&idx=304&menuPos=5&searchVa=", sourceName: bi("농림수산식품교육문화정보원 동물사랑배움터", "EPIS Animal Welfare Learning Portal"), publication: bi("2026년 강의 목록", "2026 course listing"),
  },
  {
    id: "epis-cat-learning", region: "nationwide", kind: "education", stage: "resource",
    title: bi("동물사랑배움터 반려묘 입양 전 교육", "EPIS online pre-adoption education for cat guardians"), place: bi("전국 온라인", "Nationwide online"),
    amount: bi("공공 교육 자료 · 과정 조건 확인", "Public education; check course terms"), period: bi("공식 교육 과정 페이지 확인", "See current official course page"),
    eligible: bi("반려묘 입양 준비를 위한 공식 교육. 고양이의 특징, 사회화, 건강관리의 기본을 안내합니다.", "Official preparation course explaining cat characteristics, socialization and basic health management."),
    steps: [bi("원문에서 수강신청·현재 과정 조건을 확인하세요.", "Review enrollment and current course terms on the original site."),
      bi("입양처에서 지정한 수료 과정과 일치하는지 확인하세요.", "Confirm that the course matches any certificate required by your adoption agency.")],
    source: "https://apms.epis.or.kr/home/kor/learn/online/view.do?idx=91&menuPos=5", sourceName: bi("농림수산식품교육문화정보원 동물사랑배움터", "EPIS Animal Welfare Learning Portal"), publication: bi("공식 온라인 과정", "Official online course"),
  },
  {
    id: "gimpo-registration-2026", region: "gyeonggi", kind: "registration", stage: "archive",
    title: bi("김포시 2026년 동물 내장칩 등록비 지원 사례", "Gimpo 2026 microchip registration precedent"), place: bi("경기 김포시", "Gimpo, Gyeonggi"),
    amount: bi("당시 신청자 부담 1만원", "Applicant paid ₩10,000 in 2026"), period: bi("2026년 연중 · 예산 소진 시 종료", "2026; until funds ran out"),
    eligible: bi("2026년에는 경기도민 소유 2개월 이상 개 또는 고양이 대상이었으며 700마리 규모였습니다. 2027년 조건은 별도 확인이 필요합니다.", "The prior program covered dogs aged two months and older or cats owned by Gyeonggi residents, 700 animals. 2027 terms need separate verification."),
    steps: [bi("2027년도 신규 공고 및 신청 가능한 참여 병원 목록을 확인하세요.", "Check a new 2027 notice and current participating clinics."),
      bi("신규 등록·변경 등록 등 해당 범위를 확인 후 이용하세요.", "Confirm whether initial registration or changes qualify before use.")],
    source: "https://www.gimpo.go.kr/petcare/contents.do?key=10694", sourceName: bi("김포시 반려문화팀 사업안내", "Gimpo public pet-care center program listing"), publication: bi("2026년도 사업안내", "2026 program listing"),
  },
  {
    id: "gimpo-medical-2026", region: "gyeonggi", kind: "medical", stage: "archive",
    title: bi("김포시 2026년 돌봄 취약가구 지원 사례", "Gimpo 2026 support for vulnerable pet households"), place: bi("경기 김포시", "Gimpo, Gyeonggi"),
    amount: bi("당시 의료·돌봄·장례비 최대 16만원", "Prior care support up to ₩160,000"), period: bi("2026.11.30까지 · 조기 소진 가능", "Ended by 30 Nov 2026; earlier if exhausted"),
    eligible: bi("김포 실거주·주민등록, 소득·가구 형태 기준과 본인 명의 동물등록이 필요했던 사업. 노령 동물 건강검진 지원 선택지도 있었습니다.", "Prior program required Gimpo residence, household/income criteria and pet registration in the recipient's name. A senior-pet checkup option was also available."),
    steps: [bi("새 연도 공고를 확인하고 소득·동물등록 요건을 비교하세요.", "Check the new year's notice for income and pet registration conditions."),
      bi("진료비 영수증 및 세부내역 등 증빙을 관리하세요.", "Keep receipts and itemized bills.")],
    source: "https://www.gimpo.go.kr/petcare/contents.do?key=10694", sourceName: bi("김포시 반려문화팀 사업안내", "Gimpo public pet-care center program listing"), publication: bi("2026년도 사업안내", "2026 program listing"),
  },
  {
    id: "anyang-medical-2026", region: "gyeonggi", kind: "medical", stage: "archive",
    title: bi("안양시 2026년 취약가구 의료·돌봄 지원 사례", "Anyang 2026 veterinary and care support"), place: bi("경기 안양시", "Anyang, Gyeonggi"),
    amount: bi("당시 의료·돌봄·장례 최대 16만원, 미용 최대 8만원", "Previously up to ₩160,000 care; grooming up to ₩80,000"), period: bi("2026년 예산 소진으로 종료 표시 확인", "Official page marked 2026 funds exhausted"),
    eligible: bi("당시 기준중위소득 120% 미만의 돌봄 취약가구 등, 등록된 반려동물에 대한 지원 항목별 조건이 있었습니다.", "Previous requirements included eligible vulnerable households below 120% of the median income, registered pets and item-specific conditions."),
    steps: [bi("2027년 모집 여부, 지원기관과 소득 기준부터 새로 확인하세요.", "Check 2027 recruitment, eligible providers and income criteria."),
      bi("소득·거주·등록 관련 증빙과 영수증 발급 방법을 확인하세요.", "Confirm the required income, residence, registration and receipt evidence.")],
    source: "https://anyang.go.kr/animal/contents.do?key=4920", sourceName: bi("안양시 동물복지사업", "Anyang animal welfare programs"), publication: bi("2026 사업종료 표시", "2026 closure marked"),
  },
  {
    id: "gangnam-adoption-2026", region: "seoul", kind: "adoption", stage: "archive",
    title: bi("강남구 2026년 유실·유기동물 입양비 사례", "Gangnam 2026 shelter adoption-cost support"), place: bi("서울 강남구", "Gangnam, Seoul"),
    amount: bi("당시 마리당 최대 25만원", "Previously up to ₩250,000 per animal"), period: bi("2026년 1월부터 예산 소진 시까지", "From Jan 2026 until funds ran out"),
    eligible: bi("강남구 공고 개체를 지정 보호센터에서 입양한 소유자에게 내장형 등록, 입양 전 교육 이수 등을 요구했던 사업입니다. 당시 타 구민도 지원 대상이었습니다.", "Previously available to owners adopting a Gangnam-listed animal from a designated center, with microchip registration and pre-adoption education. Other-district residents were eligible under those terms."),
    steps: [bi("올해의 입양 공고·지원금과 신청 가능 기간을 확인하세요.", "Check the current adoption notice, support amount and application window."),
      bi("입양 확인서, 등록증 사본, 교육 수료증, 비용 영수증 등 필요 자료를 확인하세요.", "Confirm required adoption evidence, registration, training certificate and receipts.")],
    source: "https://gangnam.go.kr/contents/adopt_pet/1/view.do?mid=ID04_041114", sourceName: bi("강남구 유기동물 입양비 안내", "Gangnam adoption subsidy information"), publication: bi("2026년도 신청안내", "2026 applications"),
  },
  {
    id: "busan-medical-2026", region: "busan", kind: "medical", stage: "archive",
    title: bi("부산시 2026년 사회적 약자 반려동물 진료비 사례", "Busan 2026 support for vulnerable pet households"), place: bi("부산광역시", "Busan"),
    amount: bi("당시 연 진료비 기준 20만원 (자부담 5만원 포함)", "Prior annual ₩200,000 cap including ₩50,000 self-pay"), period: bi("2026년 1~12월 · 예산 소진 시 종료", "Jan–Dec 2026; until funds ran out"),
    eligible: bi("중증장애인, 기초수급자, 차상위계층 등 부산시민과 동물등록을 완료한 반려동물을 위한 당시 사업입니다.", "Previous program for registered pets owned by Busan residents from specified low-income and disability groups."),
    steps: [bi("주소지 구·군의 2027년 사업 공고를 확인하세요.", "Check your local district's 2027 notice."),
      bi("대상자 증명, 진료 영수증 세부내역, 지원 신청서 조건을 확인하세요.", "Confirm eligibility evidence, itemized treatment receipts and application forms.")],
    source: "https://www.busan.go.kr/nbnews/1744541", sourceName: bi("부산광역시 2026년 지원 안내", "Busan Metropolitan City 2026 announcement"), publication: bi("2026.07.28 게시", "Posted 28 Jul 2026"),
  },
  {
    id: "daejeon-medical-2026", region: "daejeon", kind: "medical", stage: "archive",
    title: bi("대전시 2026년 사회적 약자 의료비 지원 사례", "Daejeon 2026 veterinary-cost precedent"), place: bi("대전광역시", "Daejeon"),
    amount: bi("당시 1인 최대 20만원", "Previously up to ₩200,000 per recipient"), period: bi("2026년도 모집 공고", "2026 recruitment announcement"),
    eligible: bi("대전 거주·주민등록과 중증장애인·기초수급자·차상위계층·한부모가족 요건, 등록된 개 또는 고양이를 요구한 사업입니다.", "Previously required Daejeon residence and registration, an eligible disability, low-income or single-parent status, and a registered dog or cat."),
    steps: [bi("2027년 공고에서 모집 일자와 가구별 요건을 먼저 확인하세요.", "Confirm 2027 application dates and household qualifications."),
      bi("선정 전에 발생한 진료비의 인정 여부를 확인하세요.", "Check whether costs incurred before selection qualify.")],
    source: "https://www.daejeon.go.kr/drh/board/boardNormalView.do?boardId=normal_0189&menuSeq=1632&ntatcSeq=1505610230&pageIndex=1", sourceName: bi("대전광역시 2026년 의료비 보도자료", "Daejeon 2026 official release"), publication: bi("2026.01.22 게시", "Posted 22 Jan 2026"),
  },
  {
    id: "jindo-registration-2026", region: "jeonnam", kind: "registration", stage: "archive",
    title: bi("진도군 2026년 동물등록비 지원 사례", "Jindo 2026 pet registration support"), place: bi("전남 진도군", "Jindo, South Jeolla"),
    amount: bi("당시 마리당 최대 4만원", "Previously up to ₩40,000 per animal"), period: bi("2026년 연중 · 예산 소진 시 조기 종료", "2026; subject to budget"),
    eligible: bi("진도군 주소지 소유자 및 내장형칩 등록 반려동물 대상, 70마리 규모로 안내했던 사업입니다.", "Previously for Jindo residents with microchipped pets; 70 animals announced."),
    steps: [bi("주소지 읍·면사무소에서 새 연도 신청 여부를 확인하세요.", "Contact your local township office about the new year's program."),
      bi("새 공고에서 비용 기준, 등록 시점과 필요한 서류를 확인하세요.", "Confirm cost limits, registration timing and documents in the new announcement.")],
    source: "https://www.jindo.go.kr/tour/board/B0052/19.cs?act=read&articleId=180258&m=115", sourceName: bi("진도군 2026년 등록비 지원 공지", "Jindo 2026 registration support notice"), publication: bi("2026.01.19 게시", "Posted 19 Jan 2026"),
  },
  {
    id: "yangsan-medical-2026", region: "gyeongnam", kind: "medical", stage: "archive",
    title: bi("양산시 2026년 저소득계층 진료비 지원 사례", "Yangsan 2026 low-income veterinary-cost program"), place: bi("경남 양산시", "Yangsan, South Gyeongsang"),
    amount: bi("당시 진료비 75% · 가구당 최대 18만원", "Previously 75%, up to ₩180,000 per household"), period: bi("2026년 2~12월 · 예산 소진 시 종료", "Feb–Dec 2026; until funds ran out"),
    eligible: bi("양산 거주 수급자·차상위·한부모가족, 해당 보조견 소유자 등과 내장형 등록 조건이 있던 사업입니다.", "Prior program for eligible low-income and single-parent Yangsan residents and assistance-dog owners, with microchip registration conditions."),
    steps: [bi("2027년도 공고로 지원 대상, 선결제 조건, 소급 인정 기간을 확인하세요.", "Check 2027 rules for eligibility, prepayment and retroactive expenses."),
      bi("주소지 행정복지센터 또는 동물보호과에 필요 서류를 확인하세요.", "Confirm documents with the local community office or animal protection department.")],
    source: "https://www.yangsan.go.kr/portal/saeol/gosi/view.do?mid=0102010000&notAncmtMgtNo=75662", sourceName: bi("양산시 2026년 시행 공고", "Yangsan 2026 implementation notice"), publication: bi("2026.01.30 게시", "Posted 30 Jan 2026"),
  },
  {
    id: "seoul-school-2026", region: "seoul", kind: "education", stage: "archive",
    title: bi("서울시 2026년 반려동물 시민학교 사례", "Seoul 2026 companion-animal school"), place: bi("서울특별시", "Seoul"),
    amount: bi("당시 전 과정 무료", "Previously free"), period: bi("2026년 봄·여름학기 공고", "2026 spring/summer announcement"),
    eligible: bi("보호자를 위한 사회화·문제행동 교정 등 교육과 체험. 지난 교육 안내이므로 새 학기 일정과 수강 모집을 따로 확인해야 합니다.", "Training and experiences for guardians, including socialization and behavior education. Check new semester dates and enrollment separately."),
    steps: [bi("서울시 공공서비스예약에서 올해 교육을 검색하세요.", "Search the Seoul public reservation portal for this year's courses."),
      bi("연령·동반 여부·횟수·선착순 등 강좌별 조건을 확인하세요.", "Check age, attendance, pet accompaniment and booking requirements for each course.")],
    source: "https://news.seoul.go.kr/env/archives/567808", sourceName: bi("서울시 반려동물 시민학교 보도자료", "Seoul 2026 public animal school release"), publication: bi("2026.03.12 게시", "Posted 12 Mar 2026"),
  },
];

const filterOptions = {
  all: bi("전체 자료", "All records"), current: bi("2027년 발표", "2027 announcements"), resource: bi("공공 온라인 자료", "Public online resources"), archive: bi("2026년 참고 사례", "2026 precedents"),
};

function seoulDate() {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
  return ["year","month","day"].map(k => parts.find(p => p.type === k)?.value || "00").join("-");
}
function statusFor(n: Notice, today: string): { label: Text; style: string } {
  if (n.stage === "archive" || (n.end && today > n.end)) return { label: bi("지난 공고 · 재모집 확인 필요", "Past notice · check new call"), style: "bg-[#efede7] text-[#625c52]" };
  if (n.stage === "preparing") return { label: bi("사업 준비 · 주민 모집 미확인", "Preparing · resident call not verified"), style: "bg-[#f6ecd8] text-[#78542d]" };
  if (n.stage === "resource") return { label: bi("공공 교육 자료", "Public course resource"), style: "bg-[#e4edf3] text-[#35566a]" };
  if (n.start && today < n.start) return { label: bi("발표됨 · 접수 예정", "Announced · scheduled opening"), style: "bg-[#e4eee5] text-[#305940]" };
  return { label: bi("공고상 기간 · 잔여·접수 재확인", "Announced window · confirm availability"), style: "bg-[#f6ecd8] text-[#78542d]" };
}

const localKey = "fourfeetz-pet-benefits-v1";
type Saved = { favorites: string[]; checked: string[] };
const empty: Saved = { favorites: [], checked: [] };
function readSaved(): Saved {
  try {
    const stored = JSON.parse(window.localStorage.getItem(localKey) || "null");
    if (!stored || !Array.isArray(stored.favorites) || !Array.isArray(stored.checked)) return empty;
    return { favorites: stored.favorites.filter((x: unknown): x is string => typeof x === "string"), checked: stored.checked.filter((x: unknown): x is string => typeof x === "string") };
  } catch { return empty; }
}
function calendarFile(n: Notice, language: Lang, today: string) {
  const dates = (n.dates || []).filter(x => x.date >= today);
  if (!dates.length) return;
  const esc = (v: string) => v.replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/;/g, "\\;").replace(/,/g, "\\,");
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
  const lines: string[] = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//FourFeetz//Pet Benefits//EN","CALSCALE:GREGORIAN"];
  dates.forEach(d => {
    const next = new Date(d.date + "T00:00:00Z");
    next.setUTCDate(next.getUTCDate() + 1);
    lines.push("BEGIN:VEVENT","UID:" + n.id + "-" + d.date + "@fourfeetz.com","DTSTAMP:" + stamp,"DTSTART;VALUE=DATE:" + d.date.replace(/-/g,""),"DTEND;VALUE=DATE:" + next.toISOString().slice(0,10).replace(/-/g,""),
      "SUMMARY:" + esc(n.title[language] + " · " + d.label[language]), "DESCRIPTION:" + esc(n.period[language] + "\n" + (language === "ko" ? "공고상 일정입니다. 접수 전 원문과 남은 예산/좌석을 확인하세요. " : "Published schedule only; reconfirm dates and availability. ") + n.source),
      "URL:" + n.source,"TRANSP:TRANSPARENT","END:VEVENT");
  });
  lines.push("END:VCALENDAR");
  const encoder = new TextEncoder();
  const folded = lines.map(line => {
    let result = "", current = "", bytes = 0;
    for (const ch of line) {
      const size = encoder.encode(ch).length;
      if (bytes + size > 73 && current) { result += current + "\r\n"; current = " "; bytes = 1; }
      current += ch; bytes += size;
    }
    return result + current;
  }).join("\r\n") + "\r\n";
  const url = URL.createObjectURL(new Blob([folded], { type: "text/calendar;charset=utf-8" }));
  const a = document.createElement("a"); a.href = url; a.download = n.id + ".ics"; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function BenefitFinder({ language }: { language: Lang }) {
  const ko = language === "ko";
  const t = (v: Text) => v[language];
  const [today, setToday] = useState(VERIFIED);
  const [region, setRegion] = useState<Region | "all">("all");
  const [kind, setKind] = useState<Kind | "all">("all");
  const [group, setGroup] = useState<keyof typeof filterOptions>("all");
  const [onlySaved, setOnlySaved] = useState(false);
  const [query, setQuery] = useState("");
  const [saved, setSaved] = useState<Saved>(empty);
  const [persistFailed, setPersistFailed] = useState(false);
  useEffect(() => { setToday(seoulDate()); setSaved(readSaved()); }, []);
  const toggle = (field: keyof Saved, value: string) => {
    const next = { ...saved, [field]: saved[field].includes(value) ? saved[field].filter(x => x !== value) : [...saved[field], value] };
    setSaved(next);
    try { window.localStorage.setItem(localKey, JSON.stringify(next)); setPersistFailed(false); } catch { setPersistFailed(true); }
  };
  const normalized = query.trim().toLowerCase();
  const filtered = data.filter(n => {
    if (region !== "all" && n.region !== region) return false;
    if (kind !== "all" && n.kind !== kind) return false;
    if (group === "current" && !(n.stage === "announced" || n.stage === "preparing")) return false;
    if (group === "resource" && n.stage !== "resource") return false;
    if (group === "archive" && n.stage !== "archive") return false;
    if (onlySaved && !saved.favorites.includes(n.id)) return false;
    const hay = [n.title.ko, n.title.en, n.place.ko,n.place.en, n.eligible.ko,n.eligible.en, n.amount.ko,n.amount.en, n.period.ko,n.period.en,regionLabels[n.region].ko,regionLabels[n.region].en,kindLabels[n.kind].ko,kindLabels[n.kind].en].join(" ").toLowerCase();
    return !normalized || normalized.split(/\s+/).every(word => hay.includes(word));
  });
  const inputClass = "mt-2 block w-full min-w-0 rounded-xl border border-[#c9d5cd] bg-white px-3 py-3 text-sm text-[#263a31] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#285b43]";
  return <main className="bg-[#fbf7f0] text-[#263a31]">
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
      <p className="text-xs font-black tracking-[.18em] text-[#286142]">FOURFEETZ · {ko ? "반려생활 정보" : "PET LIFE GUIDE"}</p>
      <h1 className="mt-3 break-keep text-4xl font-black tracking-tight sm:text-5xl">{ko ? "반려동물 혜택 찾기" : "Pet benefit finder · South Korea"}</h1>
      <p className="mt-4 max-w-3xl text-base leading-8 text-[#52655a]">{ko ? "반려동물 등록비, 진료비, 입양비 및 보호자 교육의 공식 공고를 한곳에서 찾아보세요. 지역별로 검색하고, 신청에 필요한 준비를 체크하거나 관심 공고를 이 기기에 저장할 수 있습니다." : "Find selected official South Korean pet registration, veterinary-cost, adoption and education notices. Filter by region, save notices on this device and track the steps to prepare."}</p>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {([["announced",bi("2027년 일정 발표", "2027 dates announced")],["preparing",bi("사업 준비 소식", "Program preparation")],["resource",bi("공공 교육 자료", "Public resources")],["archive",bi("2026년 참고 사례", "2026 precedents")]] as const).map(([stage,label]) =>
          <div key={stage} className="rounded-2xl border border-[#d9ded4] bg-white px-4 py-4"><p className="text-3xl font-black text-[#17623d]">{data.filter(n => n.stage === stage).length}</p><p className="mt-2 text-sm font-bold leading-5">{t(label)}</p></div>)}
      </div>
      <p className="mt-4 rounded-xl border border-[#e4d4b4] bg-[#fff4df] px-4 py-3 text-sm leading-6 text-[#674a26]">{ko ? "자료 확인일 2027.01.01 · 선별 수록된 자료이며 전국 모든 지원을 포함하지 않습니다. 접수·예산·좌석 실시간 연동이 아닙니다. 과거 공고는 현재 수혜 가능성을 의미하지 않으니 반드시 원문에서 새 모집 여부를 확인하세요." : "Sources checked 1 Jan 2027. A selected directory, not an exhaustive nationwide listing or live funding/enrollment feed. Past notices are precedents, not current entitlements. Confirm the latest call with the official source."}</p>

      <section aria-labelledby="benefit-search" className="mt-8 rounded-3xl border border-[#dfded4] bg-white p-5 sm:p-7">
        <h2 id="benefit-search" className="text-2xl font-black">{ko ? "지역과 목적에 맞는 공고 찾기" : "Find notices by area and need"}</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="text-sm font-bold">{ko ? "지역" : "Area"}<select className={inputClass} value={region} onChange={e=>setRegion(e.target.value as Region | "all")}><option value="all">{ko ? "모든 포함 지역" : "All included areas"}</option>{(Object.keys(regionLabels) as Region[]).filter(r=>data.some(n=>n.region===r)).map(r=><option key={r} value={r}>{t(regionLabels[r])}</option>)}</select></label>
          <label className="text-sm font-bold">{ko ? "분류" : "Category"}<select className={inputClass} value={kind} onChange={e=>setKind(e.target.value as Kind | "all")}><option value="all">{ko ? "전체 분류" : "All categories"}</option>{(Object.keys(kindLabels) as Kind[]).map(k=><option key={k} value={k}>{t(kindLabels[k])}</option>)}</select></label>
          <label className="text-sm font-bold">{ko ? "자료 상태" : "Record type"}<select className={inputClass} value={group} onChange={e=>setGroup(e.target.value as keyof typeof filterOptions)}>{(Object.keys(filterOptions) as (keyof typeof filterOptions)[]).map(k=><option key={k} value={k}>{t(filterOptions[k])}</option>)}</select></label>
          <label className="text-sm font-bold">{ko ? "검색어" : "Keyword"}<input className={inputClass} type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={ko ? "예: 김해 내장칩" : "e.g. Gimhae microchip"} /></label>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={onlySaved} onChange={e=>setOnlySaved(e.target.checked)} className="h-5 w-5 accent-[#286142]"/>{ko ? "내 관심 공고만 보기" : "Only saved notices"}</label>
          <button type="button" onClick={()=>{setRegion("all");setKind("all");setGroup("all");setQuery("");setOnlySaved(false);}} className="rounded-xl border border-[#c9d5cd] px-3 py-2 text-sm font-bold text-[#285b43]">{ko ? "검색 초기화" : "Reset filters"}</button>
        </div>
        <p className="mt-3 text-xs leading-6 text-[#52655a]">{ko ? "관심 공고·체크표는 사용 중인 브라우저에만 저장됩니다. 회원가입·개인정보 입력·자동 알림은 없습니다. 달력 파일은 직접 다운로드하여 등록할 수 있습니다." : "Saved notices and checkboxes stay in this browser; no account, personal details or automatic alerts. Download and import calendar files manually."}</p>
        {persistFailed && <p role="status" className="mt-2 text-xs text-[#a13d32]">{ko ? "브라우저가 저장을 허용하지 않아 현재 화면에만 남습니다." : "Browser storage unavailable; selections will last only on this screen."}</p>}
      </section>

      <section aria-labelledby="benefit-results" className="mt-9">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="benefit-results" className="text-2xl font-black">{ko ? "검색 결과" : "Matching records"}</h2>
          <p role="status" className="text-sm font-bold text-[#52655a]">{ko ? filtered.length + "개 자료" : filtered.length + " records"}</p>
        </div>
        {!filtered.length && <p className="mt-5 rounded-2xl border border-dashed border-[#b9cabd] bg-white p-6 leading-7">{ko ? "현재 수록 자료 중 해당 조건에 맞는 공고가 없습니다. 지원 사업이 존재하지 않는다는 뜻은 아닙니다. 검색 조건을 완화하거나 관할 지자체 공지에서 새 지원을 찾아보세요." : "No matching notice in this selection. This does not establish that support is unavailable. Broaden your filters or consult your local government's notices."}</p>}
        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {filtered.map(n => {
            const status = statusFor(n,today);
            const isSaved = saved.favorites.includes(n.id);
            const done = n.steps.filter((_,i)=>saved.checked.includes(n.id + ":" + i)).length;
            const canCalendar = (n.dates || []).some(x=>x.date>=today);
            return <article key={n.id} className="min-w-0 rounded-3xl border border-[#dfded4] bg-white p-5 shadow-sm sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <span className={"rounded-full px-3 py-1.5 text-xs font-bold " + status.style}>{t(status.label)}</span>
                <button type="button" aria-pressed={isSaved} onClick={()=>toggle("favorites",n.id)} className={"rounded-xl border px-3 py-2 text-xs font-black " + (isSaved ? "border-[#285b43] bg-[#e9f3ea] text-[#285b43]" : "border-[#d9ded4] text-[#52655a]")}>{isSaved ? (ko ? "★ 저장됨" : "★ Saved") : (ko ? "☆ 관심 공고 저장" : "☆ Save notice")}</button>
              </div>
              <p className="mt-4 text-xs font-bold text-[#52655a]">{t(n.place)} · {t(kindLabels[n.kind])}</p>
              <h3 className="mt-2 break-keep text-xl font-black leading-8">{t(n.title)}</h3>
              <p className="mt-4 break-keep text-lg font-black text-[#17623d]">{t(n.amount)}</p>
              <p className="mt-1 text-sm font-semibold leading-6">{t(n.period)}</p>
              <p className="mt-4 break-keep text-sm leading-7 text-[#52655a]">{t(n.eligible)}</p>
              <details className="mt-4 rounded-2xl border border-[#d9ded4] bg-[#f7faf8] p-4">
                <summary className="cursor-pointer text-sm font-black text-[#285b43]">{ko ? "준비 체크 " : "Preparation checklist "}{done}/{n.steps.length}</summary>
                <div className="mt-3 space-y-3">{n.steps.map((s,i)=><label key={i} className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-[#52655a]"><input type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-[#286142]" checked={saved.checked.includes(n.id + ":" + i)} onChange={()=>toggle("checked",n.id + ":" + i)} /><span>{t(s)}</span></label>)}</div>
              </details>
              <div className="mt-5 border-t border-[#e8e9e4] pt-4">
                <p className="text-xs leading-5 text-[#52655a]">{t(n.publication)} · {ko ? "확인" : "Checked"} {VERIFIED}</p>
                <p className="mt-1 text-sm font-semibold leading-6 text-[#52655a]">{t(n.sourceName)}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a href={n.source} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-xl bg-[#17623d] px-4 py-3 text-sm font-bold text-white">{ko ? "공식 원문 확인 ↗" : "Official source ↗"}</a>
                  {canCalendar && <button type="button" onClick={()=>calendarFile(n,language,today)} className="inline-flex rounded-xl border border-[#9cb6a7] px-4 py-3 text-sm font-bold text-[#285b43]">{ko ? "공고 일정 달력 파일" : "Download calendar file"}</button>}
                </div>
              </div>
            </article>;
          })}
        </div>
      </section>
      <section className="mt-11 rounded-3xl border border-[#dfded4] bg-white p-6 sm:p-8">
        <h2 className="text-2xl font-black">{ko ? "지원사업을 놓치지 않는 방법" : "How not to miss local pet support"}</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {[bi("① 지역부터 확인하기","1 · Check your jurisdiction"),bi("② 결제 전 조건 확인","2 · Check before paying"),bi("③ 일정·자료 보관","3 · Save dates and evidence")].map((x,i)=><article className="rounded-2xl bg-[#f4f7f3] p-5" key={i}><h3 className="font-black">{t(x)}</h3><p className="mt-2 text-sm leading-7 text-[#52655a]">{t([bi("주민등록상 주소지와 실제 거주 조건이 다를 수 있습니다. 입양비라면 거주지보다 공고한 보호센터가 관할 기준일 수 있습니다.","Eligibility may depend on registered and actual residence. Adoption subsidies may depend instead on the relevant shelter."),bi("지원금은 할인 쿠폰이 아닙니다. 먼저 선정되어야 하는지, 지정 기관에서 이용해야 하는지, 선결제와 증빙이 필요한지 확인합니다.","A grant is not a coupon. Verify pre-approval, designated providers, payment order and required evidence before incurring costs."),bi("공고 시작·마감일을 달력에 등록하고, 접수 직전에 공식 원문에서 변경이나 예산 소진을 확인하세요.","Import the announced dates to your calendar, and recheck the source for changes or exhausted funds just before applying.")][i])}</p></article>)}
        </div>
        <h3 className="mt-7 text-lg font-black">{ko ? "추가 확인할 곳" : "Where to check further"}</h3>
        <p className="mt-2 text-sm leading-7 text-[#52655a]">{ko ? "관할 지자체 홈페이지에서 '반려동물 지원', '동물등록비', '유기동물 입양비', '반려동물 교육'처럼 검색해 보세요. 복지사업 자격 판정은 시·군·구의 최신 공고가 기준입니다." : "Search your local government site for pet support, registration costs, adoption costs or pet-owner education. The latest official municipal notice determines eligibility."}</p>
        <div className="mt-4 flex flex-wrap gap-3 text-sm font-bold text-[#17623d]">
          <a href="https://www.animal.go.kr/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{ko ? "국가동물보호정보시스템 ↗" : "National Animal Protection Information System ↗"}</a>
          <a href="https://apms.epis.or.kr/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{ko ? "동물사랑배움터 ↗" : "Animal Welfare Learning Portal ↗"}</a>
          <a href="https://animal.gg.go.kr/education" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{ko ? "경기도 교육 일정 ↗" : "Gyeonggi education calendar ↗"}</a>
          <a href="https://yeyak.seoul.go.kr/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{ko ? "서울시 공공서비스예약 ↗" : "Seoul public reservation portal ↗"}</a>
        </div>
      </section>
    </div>
  </main>;
}
