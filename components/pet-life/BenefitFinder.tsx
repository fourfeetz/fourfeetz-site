"use client";

import { useCallback, useEffect, useState } from "react";
import { useGuideTransfer } from "@/components/pet-life/useGuideTransfer";
import { directoryCountry, type GuideTransfer } from "@/lib/pet-life/guideTransfer";

type Lang = "ko" | "en";
type Text = Record<Lang, string>;
type Kind = "registration" | "medical" | "adoption" | "education" | "other";
type Country = "kr" | "us" | "uk" | "ca" | "au" | "jp";
type Region = "gyeongnam" | "seoul" | "gyeonggi" | "busan" | "daejeon" | "jeonnam" | "incheon" | "gyeongbuk" | "jeonbuk" | "nationwide" | "us-texas" | "us-california" | "uk-london" | "ca-ontario" | "ca-alberta" | "au-victoria" | "au-nsw" | "jp-tokyo" | "jp-fukushima" | "jp-tottori";
type Stage = "announced" | "preparing" | "archive" | "resource" | "standing" | "paused";
type DateEntry = { date: string; label: Text };
type Notice = {
  id: string; country?: Country; region: Region; kind: Kind; stage: Stage; title: Text; place: Text;
  amount: Text; period: Text; eligible: Text; steps: Text[]; source: string; sourceName: Text; publication: Text;
  start?: string; end?: string; dates?: DateEntry[];
};
const bi = (ko: string, en: string): Text => ({ ko, en });
const VERIFIED = "2027-01-01";
const countryLabels: Record<Country, Text> = {
  kr:bi("대한민국","South Korea"),us:bi("미국","United States"),uk:bi("영국","United Kingdom"),
  ca:bi("캐나다","Canada"),au:bi("호주","Australia"),jp:bi("일본","Japan"),
};
// Existing Korean records retain their IDs and browser-local saved state.
const noticeCountry = (n: Notice): Country => n.country || "kr";
const regionLabels: Record<Region, Text> = {
  gyeongnam: bi("경남", "South Gyeongsang"), seoul: bi("서울", "Seoul"), gyeonggi: bi("경기", "Gyeonggi"),
  busan: bi("부산", "Busan"), daejeon: bi("대전", "Daejeon"), jeonnam: bi("전남", "South Jeolla"),
  incheon: bi("인천", "Incheon"), gyeongbuk: bi("경북", "North Gyeongsang"), jeonbuk: bi("전북", "North Jeolla"), nationwide: bi("전국 · 온라인", "Nationwide / online"),
  "us-texas":bi("미국 · 텍사스주","US · Texas"),"us-california":bi("미국 · 캘리포니아주","US · California"),
  "uk-london":bi("영국 · 런던","UK · London"),"ca-ontario":bi("캐나다 · 온타리오주","Canada · Ontario"),
  "ca-alberta":bi("캐나다 · 앨버타주","Canada · Alberta"),"au-victoria":bi("호주 · 빅토리아주","Australia · Victoria"),
  "au-nsw":bi("호주 · 뉴사우스웨일스주","Australia · New South Wales"),"jp-tokyo":bi("일본 · 도쿄도","Japan · Tokyo"),
  "jp-fukushima":bi("일본 · 후쿠시마현","Japan · Fukushima"),"jp-tottori":bi("일본 · 돗토리현","Japan · Tottori"),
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

  {
    id:"us-san-antonio-spayneuter",country:"us",region:"us-texas",kind:"medical",stage:"standing",
    title:bi("샌안토니오 반려동물 무료 중성화","San Antonio free spay/neuter"),
    place:bi("미국 텍사스주 샌안토니오시","San Antonio, Texas, United States"),
    amount:bi("적격 시 수술비 무료 · 추가 진료 별도","Free qualifying surgery; extra care may cost"),
    period:bi("시 공식 상설 안내 · 예약 필요, 연례 예산 재검토","Standing city listing; appointment required, annual funding review"),
    eligible:bi("시 경계 내 거주자 대상 시 협력 병원. 도시 밖 거주자는 무료 자격이 없을 수 있습니다. 추가 진료나 광견병 접종에는 별도 비용이 발생할 수 있습니다.","City residents can qualify at city-sponsored clinics. Outside-city residents may not qualify for free care. Additional medical care or rabies vaccination can carry a charge."),
    steps:[bi("공식 페이지에서 주소지 관할과 병원 목록을 확인합니다.","Check city jurisdiction and participating clinics."),bi("병원에 예약 가능일·대상 동물·추가 비용을 문의합니다. 예약 없이 방문하지 않습니다.","Ask about available appointments, animal eligibility and extra costs; no walk-ins.")],
    source:"https://www.sa.gov/Directory/Departments/ACS/Caring/Spay-Neuter",sourceName:bi("샌안토니오시 Animal Care Services","City of San Antonio Animal Care Services"),publication:bi("공식 서비스 페이지","Official service page"),
  },
  {
    id:"us-la-county-care",country:"us",region:"us-california",kind:"medical",stage:"standing",
    title:bi("로스앤젤레스 카운티 반려동물 돌봄 바우처","Los Angeles County pet care vouchers"),
    place:bi("미국 캘리포니아주 로스앤젤레스 카운티","Los Angeles County, California, United States"),
    amount:bi("반려동물당 최대 US$300","Up to US$300 per pet"),
    period:bi("공식 신청 안내 · 발급 후 30일 유효","Official program listing; valid for 30 days after issue"),
    eligible:bi("관할 주소와 지원 자격 확인 필요. 연간 가구당 최대 2마리. 비응급 지원이며 사전에 승인받아 지정 제공처에서 사용해야 합니다. 이미 지불한 진료비는 지원하지 않습니다.","Eligible jurisdiction and needs checked by the county. Up to two pets per household per calendar year. This is non-emergency assistance; obtain approval before using an approved provider, not reimbursement for paid veterinary bills."),
    steps:[bi("공식 신청 페이지에서 주소지를 확인합니다.","Check your address on the official portal."),bi("진료나 구매 전에 바우처 승인을 받습니다. 응급 시 지원을 기다리지 말고 즉시 진료를 받으세요.","Obtain the voucher before service; seek emergency veterinary care immediately when needed."),bi("발급 후 30일 내 지정 제공처에서 필요한 비용을 확인합니다.","Confirm covered costs and use approved providers within 30 days of issue.")],
    source:"https://voucher.animalcare.lacounty.gov/",sourceName:bi("LA County Animal Care and Control · ACF","LA County Animal Care and Control · ACF"),publication:bi("공식 바우처 페이지","Official voucher portal"),
  },
  {
    id:"us-la-county-neuter",country:"us",region:"us-california",kind:"medical",stage:"standing",
    title:bi("로스앤젤레스 카운티 개·고양이 중성화 바우처","Los Angeles County spay/neuter vouchers"),
    place:bi("미국 캘리포니아주 로스앤젤레스 카운티","Los Angeles County, California, United States"),
    amount:bi("수술비 일부 지원 · 금액은 발급 시 확인","Partial surgery voucher; confirm value on issue"),
    period:bi("공식 신청 안내 · 승인 후 이용","Official application listing; pre-approval required"),
    eligible:bi("비편입 카운티 지역 또는 카운티 Animal Care 계약 참여 도시 거주자. 개·고양이만 가능, 가구당 최대 4마리. 길고양이 대상은 별도 사업입니다.","Residents of unincorporated LA County or a participating DACC contract city. Owned dogs/cats only, up to four per household; community cats have a separate route."),
    steps:[bi("공식 포털에서 주소지 적격 여부를 확인합니다.","Check your address on the official portal."),bi("주소 검증용 현행 운전면허증과 최근 공공요금 고지서 등 요구 서류를 확인합니다.","Review address-proof requirements, including the driver's licence and a recent utility bill listed by the county."),bi("수술 전 바우처 발급을 받고 지정 기관에 추가 비용을 문의합니다.","Obtain the voucher before surgery and confirm any additional charges with the provider.")],
    source:"https://voucher.animalcare.lacounty.gov/",sourceName:bi("LA County Animal Care and Control · SNVP","LA County Animal Care and Control · SNVP"),publication:bi("공식 바우처 페이지","Official voucher portal"),
  },
  {
    id:"uk-westminster-chip",country:"uk",region:"uk-london",kind:"registration",stage:"standing",
    title:bi("웨스트민스터시 반려견 무료 마이크로칩","Westminster free dog microchipping"),
    place:bi("영국 잉글랜드 런던 웨스트민스터시","Westminster, London, England, UK"),
    amount:bi("반려견 칩 장착 무료","Free dog microchipping"),
    period:bi("시청 동물관리 담당자 방문 예약","Council animal warden appointment"),
    eligible:bi("웨스트민스터시 공식 안내에서 반려견 무료 칩 장착을 제공한다고 명시합니다. 다른 동물 지원 여부와 방문 가능 주소는 사전 문의가 필요합니다.","The council describes a free dog-chipping service via its animal wardens. Confirm local-address eligibility and any other species separately."),
    steps:[bi("공식 안내에 있는 동물관리 담당자 이메일로 예약 및 주소 적격 여부를 문의합니다.","Ask the animal warden, using contact information on the official page, about booking and address eligibility."),bi("시술 후 등록된 연락처가 정확한지 확인합니다.","Check that the database contact details are accurate.")],
    source:"https://www.westminster.gov.uk/leisure-libraries-and-community/dogs-and-animal-welfare/microchipping-your-dog",sourceName:bi("웨스트민스터시 의회","Westminster City Council"),publication:bi("공식 서비스 안내","Official service listing"),
  },
  {
    id:"uk-wandsworth-chip-neuter",country:"uk",region:"uk-london",kind:"medical",stage:"standing",
    title:bi("완즈워스시 공공주택 거주 반려견 칩·중성화 지원","Wandsworth council-housing dog microchip and neuter scheme"),
    place:bi("영국 잉글랜드 런던 완즈워스구","Wandsworth, London, England, UK"),
    amount:bi("해당 공공주택 거주자 칩 무료 · 일부 적격 반려견 중성화 무료","Free chip for qualifying council housing; free neutering for eligible dogs"),
    period:bi("구청 프로그램 · 사전 예약 및 자격 확인","Council scheme; verify eligibility and arrange in advance"),
    eligible:bi("구청 주택 임차인, 일부 임대권자 등은 무료 칩 장착 대상. 타 반려견 소유자에게는 할인 요금 안내. 중성화 무료는 구청 제도로 칩·등록을 완료한 대상 임차인의 반려견에 대해 협력기관에서 안내합니다.","Council tenants, leaseholders and their tenants may qualify for free microchipping; reduced pricing is described for other owners. Free neutering is described for eligible tenants' dogs chipped and registered under the council scheme, in partnership with RSPCA."),
    steps:[bi("구청의 Dog Control 담당자에게 주거 형태와 칩 등록 조건을 확인합니다.","Check housing status and chip registration conditions with Dog Control."),bi("중성화는 별도 자격·예약·추가 비용이 있는지 구청과 협력기관에 확인합니다.","Confirm the separate neutering qualification, appointments and additional costs with the council and provider.")],
    source:"https://www.wandsworth.gov.uk/dog-microchipping-and-neutering-programme",sourceName:bi("완즈워스구 의회","Wandsworth Borough Council"),publication:bi("공식 서비스 안내","Official service listing"),
  },
  {
    id:"uk-croydon-chip",country:"uk",region:"uk-london",kind:"registration",stage:"standing",
    title:bi("크로이던 주민 무료 반려견 마이크로칩","Croydon free dog microchipping"),
    place:bi("영국 잉글랜드 런던 크로이던구","Croydon, London, England, UK"),
    amount:bi("크로이던 주민 반려견 무료 장착","Free chipping for Croydon residents"),
    period:bi("구청 동물관리 서비스 · 일정 문의","Council dog warden service; ask for availability"),
    eligible:bi("구청은 크로이던 주민에게 반려견 무료 마이크로칩 장착을 제공한다고 안내합니다. 실제 예약과 증빙 요건은 담당자에게 확인합니다.","The council advertises free microchipping for Croydon residents. Confirm booking availability and proof-of-residence requirements."),
    steps:[bi("공식 Dog Warden Service에서 연락처를 확인하여 예약합니다.","Use contact information on the official Dog Warden Service page to arrange an appointment."),bi("주소와 소유자 연락처를 최신 상태로 등록합니다.","Keep the registered address and keeper contact details current.")],
    source:"https://www.croydon.gov.uk/dogwarden",sourceName:bi("크로이던구 의회","Croydon Council"),publication:bi("공식 동물관리 서비스","Official dog warden service"),
  },
  {
    id:"ca-calgary-no-cost",country:"ca",region:"ca-alberta",kind:"medical",stage:"standing",
    title:bi("캘거리시 저소득 가구 고양이 무료 중성화","Calgary No Cost Spay and Neuter"),
    place:bi("캐나다 앨버타주 캘거리시","Calgary, Alberta, Canada"),
    amount:bi("적격 고양이 중성화·칩 무료","Free qualifying cat surgery and microchip"),
    period:bi("공식 Fair Entry 신청 안내 · 12개월마다 1회 신청","Fair Entry referral; one application per 12 months"),
    eligible:bi("18세 이상 캘거리 거주 저소득 보호자, 본인 명의 시 등록증을 가진 반려묘. 번식 목적 신청 불가. 이 안내의 무료 수술 지원은 고양이 대상이며 일반 개 중성화 무료를 뜻하지 않습니다.","Low-income Calgary residents aged 18 or over with a companion cat licensed in their own name. Breeders excluded. The free surgery listing currently targets cats, not all dogs."),
    steps:[bi("고양이 등록증이 본인 명의인지 확인합니다.","Verify the cat licence is in the applicant's name."),bi("공식 페이지의 Fair Entry 신청 경로에서 소득 및 거주 증빙 조건을 확인합니다.","Review income and residence documentation via Fair Entry."),bi("수술 외 진료는 포함되지 않으므로 필요한 다른 비용을 확인합니다.","Confirm any other veterinary costs, which are outside this surgery program.")],
    source:"https://www.calgary.ca/pets/no-cost-spay-neuter-program.html",sourceName:bi("캘거리시 No Cost Spay and Neuter","City of Calgary No Cost Spay and Neuter Program"),publication:bi("공식 서비스 안내","Official service listing"),
  },
  {
    id:"ca-toronto-snyp-paused",country:"ca",region:"ca-ontario",kind:"medical",stage:"paused",
    title:bi("토론토 이동 중성화 클리닉 · 신규 신청 중지","Toronto SNYP mobile clinic · new applications paused"),
    place:bi("캐나다 온타리오주 토론토시","Toronto, Ontario, Canada"),
    amount:bi("가구소득 CA$50,000 미만 증빙 시 종전 감면·면제 조건","Prior reduced/waived fee eligibility below CA$50,000 household income"),
    period:bi("신규 신청 중지 표시 · 2026.10.02 이전 요청 처리 중","New requests paused; earlier requests before 2 Oct 2026 being processed"),
    eligible:bi("토론토 거주자 중 수술비 부담이 어려운 소형견·고양이 보호자가 주 대상입니다. 공식 페이지는 신규 요청을 받지 않는다고 명시하므로 현재 신청 가능으로 볼 수 없습니다.","The program serves eligible Toronto residents, mainly those with cats or smaller dogs who cannot afford private surgery. The source explicitly says new applications are not being accepted."),
    steps:[bi("신규 신청 재개 여부를 공식 웹페이지에서 확인합니다.","Watch the official page for reopening updates."),bi("재개 시 등록증·소득 증빙·동물 조건을 확인합니다. 기존 신청자는 대기 시간 안내 및 연락 지침을 따릅니다.","When reopened, review licence, income and animal requirements. Existing applicants should follow the published instructions on waiting and contact.")],
    source:"https://www.toronto.ca/community-people/animals-pets/spay-neuter-services/snyp-spay-neuter-your-pet-mobile-clinic-program/",sourceName:bi("토론토시 Animal Services · SNYP","City of Toronto Animal Services · SNYP"),publication:bi("공식 페이지에서 접수 중지 확인","Official page confirms pause"),
  },
  {
    id:"ca-toronto-shelter-pets",country:"ca",region:"ca-ontario",kind:"medical",stage:"standing",
    title:bi("토론토 노숙인 지원시설 이용자 반려동물 무료 돌봄","Toronto pet services for homeless-shelter clients"),
    place:bi("캐나다 온타리오주 토론토시","Toronto, Ontario, Canada"),
    amount:bi("적격 시설 이용자의 검진·예방접종·칩 등 무료 안내","Free health checks, vaccines, microchip and other listed services"),
    period:bi("시설 담당자 추천 절차 · 가용성 확인","Shelter staff referral; confirm availability"),
    eligible:bi("토론토시 보호시설 또는 24시간 노숙인 지원 서비스를 이용하고 반려동물을 키우는 사람. 일반 시민 대상 전면 무료 진료가 아닙니다.","For clients of Toronto shelters or 24-hour homeless services who have pets. This is not universal free veterinary care for all residents."),
    steps:[bi("이용 중인 시설 직원에게 반려동물 서비스 추천을 요청합니다.","Ask the shelter/service staff for a referral."),bi("직원 안내에 따라 예약 장소·시간과 제공 항목을 확인합니다.","Confirm the service location, appointment and included care with staff.")],
    source:"https://www.toronto.ca/community-people/housing-shelter/homeless-help/pet-services-in-homeless-shelters/",sourceName:bi("토론토시 Homeless Shelter Pet Services","City of Toronto Pet Services for Shelter Clients"),publication:bi("공식 서비스 안내","Official service listing"),
  },
  {
    id:"au-mornington-responsible-paws",country:"au",region:"au-victoria",kind:"medical",stage:"standing",
    title:bi("모닝턴페닌슐라 Responsible Paws 반려동물 지원","Mornington Peninsula Responsible Paws"),
    place:bi("호주 빅토리아주 모닝턴페닌슐라 샤이어","Mornington Peninsula Shire, Victoria, Australia"),
    amount:bi("적격 시 무료 칩·첫해 등록 / 수술비 50% 지원","Eligible free chip/first-year registration; 50% of surgery fee"),
    period:bi("공식 안내상 휴일 기간 신청 가능 · 담당팀 2027.01.11 업무 재개","Applications may be lodged over holiday; team resumes 11 Jan 2027"),
    eligible:bi("샤이어 거주자. 칩·등록 지원은 유효한 pension 또는 health care 카드, 고양이는 일부 예외 외 중성화 필요. 중성화 지원은 pension 카드 대상(health care 카드 제외); 등록 등 별도 조건, 가구당 최대 2마리 제한.","Shire residents. Chip/registration assistance requires a current pension or healthcare card and cats generally must already be desexed. Surgery assistance requires a pension card (not healthcare card), registration and other conditions. Two animals per household."),
    steps:[bi("원문에서 칩·등록 지원과 수술비 지원의 서로 다른 카드 요건을 비교합니다.","Compare the different card requirements of the two programs."),bi("공식 신청 후 승인을 받아 지정 기관을 이용합니다. 수술 전 진찰이나 추가 처치에는 별도 비용이 있을 수 있습니다.","Apply through the official portal, obtain approval and use the participating provider. Pre-surgery checks or extra procedures may cost separately.")],
    source:"https://www.mornpen.vic.gov.au/Services/Pets-and-animals/Responsible-Paws-Project",sourceName:bi("모닝턴페닌슐라 샤이어 의회","Mornington Peninsula Shire Council"),publication:bi("2027.01.11 업무재개 안내 확인","Official January 2027 holiday notice"),
  },
  {
    id:"au-wyndham-voucher",country:"au",region:"au-victoria",kind:"medical",stage:"standing",
    title:bi("윈덤시 반려동물 중성화 바우처","Wyndham City pet desexing voucher"),
    place:bi("호주 빅토리아주 윈덤시","Wyndham City, Victoria, Australia"),
    amount:bi("AU$50 바우처","AU$50 voucher"),
    period:bi("발급일부터 1개월 유효 · 가구당 2개 제한","Valid for one month from issue; two per household"),
    eligible:bi("윈덤시 의회에 등록하고 마이크로칩 정보를 갖춘 반려동물에 대해 바우처 자격이 있을 수 있습니다. 참여 병원에서만 사용합니다.","Pets both registered and microchipped with Wyndham City Council may qualify. Redeem only at participating clinics."),
    steps:[bi("칩 번호와 동물등록 증빙을 준비합니다.","Prepare microchip details and proof of registration."),bi("공식 페이지에 있는 발급 장소·절차를 확인하고, 수술 전 바우처 및 참여 병원을 확인합니다.","Check the issuance location and procedure on the official page; confirm the voucher and participating clinic before surgery.")],
    source:"https://www.wyndham.vic.gov.au/services/pets-animals/rules-having-pets/desexing-your-cat-or-dog",sourceName:bi("윈덤시 의회","Wyndham City Council"),publication:bi("공식 중성화 안내","Official desexing service listing"),
  },
  {
    id:"au-camden-cat-2026-27",country:"au",region:"au-nsw",kind:"medical",stage:"standing",
    title:bi("캠든시 2026/27년 고양이 중성화·칩 지원","Camden Council 2026/27 cat desexing and microchip"),
    place:bi("호주 뉴사우스웨일스주 캠든시","Camden, New South Wales, Australia"),
    amount:bi("중성화비 일부 지원 · 칩 무료","Subsidised desexing and free microchip"),
    period:bi("2026/27 회계연도 프로그램 · 바우처 심사","2026/27 financial-year program; voucher assessment"),
    eligible:bi("캠든 지역의 유효 pension/concession 카드 보유자 또는 유기 고양이를 새로 보호한 주민. 회계연도 내 가구(또는 개인)당 최대 2개, 배정 심사에서 탈락할 수 있습니다.","Eligible Camden residents who hold a valid pension/concession card or have taken in a stray cat. Up to two vouchers per household/person per financial year; allocation is assessed, not guaranteed."),
    steps:[bi("공식 페이지에서 카드 또는 유기묘 보호 조건을 확인합니다.","Check the card or stray-cat eligibility on the official page."),bi("바우처 신청 결과를 기다리고 지정 조건에 맞춰 진행합니다. 신청 자체는 승인 보장이 아닙니다.","Wait for the voucher assessment and follow the approval conditions; applying alone is not approval.")],
    source:"https://www.camden.nsw.gov.au/animals-and-pets/desexing-program",sourceName:bi("캠든시 의회","Camden Council"),publication:bi("2026/27 회계연도 안내","2026/27 program listing"),
  },
  {
    id:"jp-iwaki-cat-2026-27",country:"jp",region:"jp-fukushima",kind:"medical",stage:"announced",
    title:bi("이와키시 반려묘 중성화 비용 일부 지원","Iwaki owned-cat neutering subsidy"),
    place:bi("일본 후쿠시마현 이와키시","Iwaki, Fukushima, Japan"),
    amount:bi("수컷 ¥3,000 · 암컷 ¥4,000","Male ¥3,000; female ¥4,000"),
    period:bi("2026.04.01~2027.03.17 · 예산 소진 시 조기 종료","1 Apr 2026 to 17 Mar 2027; earlier if funds run out"),
    start:"2026-04-01",end:"2027-03-17",dates:[{date:"2027-03-17",label:close}],
    eligible:bi("이와키시 공식 令和8年度(2026 회계연도) 사업으로, 시내 동물병원에서 기간 중 수술받은 반려묘 등의 조건 및 체납·중복 지원 제한을 확인합니다. 한 개체 생애 한 차례 지원.","Iwaki's Reiwa 8 fiscal-year program covers qualifying owned cats operated on at city clinics during the specified period. Tax and duplicate-subsidy exclusions apply; once in the cat's lifetime."),
    steps:[bi("보건소 담당자에게 예산과 현재 적격 조건을 수술 전 재확인합니다.","Reconfirm funds and current eligibility with the health office before surgery."),bi("시내 동물병원 수술 증명서·신청서·시세 납부 증명 등 요구 문서를 확인합니다.","Review the surgical certificate, application and city-tax documentation requirements."),bi("수술 후 담당 창구에 제출합니다. 공식 안내의 연말연시 휴무·접수 시간을 확인합니다.","Apply at the official counter after surgery; check holiday closures and office hours.")],
    source:"https://www.city.iwaki.lg.jp/www/contents/1709512802290/index.html",sourceName:bi("이와키시 보건소 공식 공고","Iwaki City official notice"),publication:bi("令和8年度 공식 공고","Reiwa 8 official notice"),
  },
  {
    id:"jp-shinjuku-cat-neuter",country:"jp",region:"jp-tokyo",kind:"medical",stage:"standing",
    title:bi("신주쿠구 반려묘 중성화 비용 지원","Shinjuku owned-cat neutering subsidy"),
    place:bi("일본 도쿄도 신주쿠구","Shinjuku Ward, Tokyo, Japan"),
    amount:bi("수컷 ¥2,500 · 암컷 ¥4,000 한도","Male up to ¥2,500; female up to ¥4,000"),
    period:bi("수술 전 신청 필수 · 승인 유효기간 확인","Pre-surgery application required; approval expiry applies"),
    eligible:bi("신주쿠구 거주·근무·재학자이면서 신주쿠구 내에서 키우는 고양이. 구 지정 동물병원 이용. 사후 신청 불가, 3월 승인 시 해당 월 말까지 유효합니다.","For those living, working or studying in Shinjuku whose cat is kept within the ward. Designated veterinary hospital required. No retrospective application; March approvals expire at month-end."),
    steps:[bi("수술 전에 구청 창구 또는 원문 온라인 신청으로 승인서를 받습니다.","Obtain approval before surgery via the ward counter or official online route."),bi("승인서의 유효기간과 운영 중인 지정 병원을 확인합니다.","Check approval validity and currently participating clinics."),bi("수술 시 승인서를 병원에 제출하고 할인 후 차액을 지불합니다.","Present the approval to the clinic and pay the remaining surgery cost.")],
    source:"https://www.city.shinjuku.lg.jp/kenkou/eisei01_000001_00027.html",sourceName:bi("신주쿠구 보건소 위생과","Shinjuku City Public Health Center"),publication:bi("2026.10.02 최종 갱신","Official page last updated 2 Oct 2026"),
  },
  {
    id:"jp-tottori-cat-2026-27",country:"jp",region:"jp-tottori",kind:"medical",stage:"announced",
    title:bi("돗토리 반려묘 중성화 장려사업","Tottori owned-cat neutering program"),
    place:bi("일본 돗토리현 · 돗토리시 소개","Tottori Prefecture · listed by Tottori City, Japan"),
    amount:bi("수컷 ¥2,000 · 암컷 ¥4,000","Male ¥2,000; female ¥4,000"),
    period:bi("2026.04.15~2027.02.15 신청 · 2027.03.10까지 수술","Applications 15 Apr 2026–15 Feb 2027; surgery by 10 Mar 2027"),
    start:"2026-04-15",end:"2027-02-15",dates:[{date:"2027-02-15",label:close},{date:"2027-03-10",label:bi("수술 완료 기한","Surgery deadline")}],
    eligible:bi("돗토리현 수의사회 시행 프로그램을 돗토리시 공식 페이지가 소개합니다. 총 400마리 규모, 가구당 연 4마리까지 안내. 참여 병원과 지역 조건 및 잔여 배정 확인이 필요합니다.","Tottori City's official notice lists a Veterinary Association-run program for owned cats. Published capacity 400 cats; up to four per household per year. Confirm local eligibility, participating clinic and remaining slots."),
    steps:[bi("시 공식 안내의 병원 목록을 확인하고 시술 전에 신청서를 작성합니다.","Use the clinic list in the municipal notice and apply before surgery."),bi("병원에서 잔여 배정과 수술 기한을 확인합니다.","Confirm available allocation and the surgery deadline with the clinic."),bi("지원금을 제외한 나머지 비용을 병원에 지불하는 방식과 추가 비용을 확인합니다.","Confirm the arrangement for paying the discounted balance and any extra charges.")],
    source:"https://www.city.tottori.lg.jp/page/39944.html",sourceName:bi("돗토리시 공식 안내 · 돗토리현 수의사회","Tottori City official listing · Prefectural Veterinary Association"),publication:bi("令和8年度 공식 소개","Reiwa 8 official listing"),
  },
];

const filterOptions = {
  all: bi("전체 자료", "All records"), current: bi("일정 공고·사업 준비", "Announced / preparing"), standing:bi("상설 프로그램", "Standing programs"), paused:bi("접수 중지", "Applications paused"), resource: bi("공공 온라인 자료", "Public online resources"), archive: bi("지난 공고", "Past notices"),
};

function seoulDate() {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
  return ["year","month","day"].map(k => parts.find(p => p.type === k)?.value || "00").join("-");
}
function effectiveStage(n: Notice, today: string): Stage { return n.end && today > n.end ? "archive" : n.stage; }
function statusFor(n: Notice, today: string): { label: Text; style: string } {
  if (effectiveStage(n,today) === "archive") return { label: bi("지난 공고 · 재모집 확인 필요", "Past notice · check new call"), style: "bg-[#efede7] text-[#625c52]" };
  if (n.stage === "preparing") return { label: bi("사업 준비 · 주민 모집 미확인", "Preparing · resident call not verified"), style: "bg-[#f6ecd8] text-[#78542d]" };
  if (n.stage === "standing") return {label:bi("상설 안내 · 자격·잔여 확인","Standing listing · confirm eligibility and availability"),style:"bg-[#e4eee5] text-[#305940]"};
  if (n.stage === "paused") return {label:bi("접수 중지 표시 · 재개 확인 필요","Applications paused · check for reopening"),style:"bg-[#fbe1dc] text-[#852f21]"};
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
  const [country, setCountry] = useState<Country | "all">("all");
  const [region, setRegion] = useState<Region | "all">("all");
  const [kind, setKind] = useState<Kind | "all">("all");
  const [group, setGroup] = useState<keyof typeof filterOptions>("all");
  const [onlySaved, setOnlySaved] = useState(false);
  const [query, setQuery] = useState("");
  const [saved, setSaved] = useState<Saved>(empty);
  const [persistFailed, setPersistFailed] = useState(false);
  useEffect(() => { const timer=window.setTimeout(()=>{setToday(seoulDate());setSaved(readSaved());},0); return ()=>window.clearTimeout(timer); }, []);
  const applyGuide=useCallback((data:GuideTransfer)=>{setCountry(directoryCountry(data.country));setRegion("all");setQuery(data.area);},[]);
  useGuideTransfer("benefits",applyGuide);
  const toggle = (field: keyof Saved, value: string) => {
    const next = { ...saved, [field]: saved[field].includes(value) ? saved[field].filter(x => x !== value) : [...saved[field], value] };
    setSaved(next);
    try { window.localStorage.setItem(localKey, JSON.stringify(next)); setPersistFailed(false); } catch { setPersistFailed(true); }
  };
  const normalized = query.trim().toLowerCase();
  const countryRecords = data.filter(n => country === "all" || noticeCountry(n) === country);
  const filtered = countryRecords.filter(n => {
    if (region !== "all" && n.region !== region) return false;
    if (kind !== "all" && n.kind !== kind) return false;
    const stage = effectiveStage(n,today);
    if (group === "current" && !(stage === "announced" || stage === "preparing")) return false;
    if (group === "standing" && stage !== "standing") return false;
    if (group === "paused" && stage !== "paused") return false;
    if (group === "resource" && stage !== "resource") return false;
    if (group === "archive" && stage !== "archive") return false;
    if (onlySaved && !saved.favorites.includes(n.id)) return false;
    const hay = [countryLabels[noticeCountry(n)].ko,countryLabels[noticeCountry(n)].en,n.title.ko, n.title.en, n.place.ko,n.place.en, n.eligible.ko,n.eligible.en, n.amount.ko,n.amount.en, n.period.ko,n.period.en,regionLabels[n.region].ko,regionLabels[n.region].en,kindLabels[n.kind].ko,kindLabels[n.kind].en].join(" ").toLowerCase();
    return !normalized || normalized.split(/\s+/).every(word => hay.includes(word));
  });
  const inputClass = "mt-2 block w-full min-w-0 rounded-xl border border-[#c9d5cd] bg-white px-3 py-3 text-sm text-[#263a31] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#285b43]";
  return <main className="bg-[#fbf7f0] text-[#263a31]">
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
      <p className="text-xs font-black tracking-[.18em] text-[#286142]">FOURFEETZ · {ko ? "반려생활 정보" : "PET LIFE GUIDE"}</p>
      <h1 className="mt-3 break-keep text-4xl font-black tracking-tight sm:text-5xl">{ko ? "국내·해외 반려동물 혜택 찾기" : "Pet benefit finder · Korea & worldwide"}</h1>
      <p className="mt-4 max-w-3xl text-base leading-8 text-[#52655a]">{ko ? "대한민국·미국·영국·캐나다·호주·일본의 지방정부 반려동물 등록비, 중성화·진료비, 입양비 및 교육 공고를 선별해 비교합니다. 국가와 지역별로 찾고, 관심 공고와 준비 체크리스트를 이 기기에 저장하세요." : "Find selected government and municipality-listed pet registration, sterilisation, veterinary-cost, adoption and education programs across South Korea, the US, UK, Canada, Australia and Japan. Filter by country and area, save notices locally and prepare to apply."}</p>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {([["announced",bi("일정 발표", "Dated notices")],["standing",bi("상설 안내", "Standing listings")],["preparing",bi("사업 준비 소식", "Preparing")],["paused",bi("접수 중지", "Paused")],["resource",bi("공공 교육 자료", "Resources")],["archive",bi("지난 공고", "Past notices")]] as const).map(([stage,label]) =>
          <div key={stage} className="rounded-2xl border border-[#d9ded4] bg-white px-4 py-4"><p className="text-3xl font-black text-[#17623d]">{countryRecords.filter(n => effectiveStage(n,today) === stage).length}</p><p className="mt-2 text-sm font-bold leading-5">{t(label)}</p></div>)}
      </div>
      <p className="mt-4 rounded-xl border border-[#e4d4b4] bg-[#fff4df] px-4 py-3 text-sm leading-6 text-[#674a26]">{ko ? "자료 확인일 2027.01.01(KST) · 6개국 선별 자료이며 모든 지자체 혜택을 망라하지 않습니다. 공식 지자체 원문 및 지자체가 소개한 협력기관 사업을 구분해 표시합니다. 접수·예산 실시간 연동이 아니며, 원문에서 최신 자격·잔여 예산·금액·일정을 반드시 확인하세요. 현지 통화 표기입니다." : "Sources checked 1 Jan 2027 (KST). A curated six-country selection, not a complete global directory or live funding feed. Official and municipality-listed partner sources are identified. Reconfirm current eligibility, remaining funds, amounts and dates with the source. Amounts use local currencies."}</p>

      <section aria-labelledby="benefit-search" className="mt-8 rounded-3xl border border-[#dfded4] bg-white p-5 sm:p-7">
        <h2 id="benefit-search" className="text-2xl font-black">{ko ? "지역과 목적에 맞는 공고 찾기" : "Find notices by area and need"}</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <label className="text-sm font-bold">{ko ? "국가" : "Country"}<select className={inputClass} value={country} onChange={e=>{setCountry(e.target.value as Country | "all");setRegion("all");}}><option value="all">{ko ? "전체 6개국" : "All six countries"}</option>{(Object.keys(countryLabels) as Country[]).map(c=><option key={c} value={c}>{t(countryLabels[c])} ({data.filter(n=>noticeCountry(n)===c).length})</option>)}</select></label>
          <label className="text-sm font-bold">{ko ? "지역" : "Area"}<select className={inputClass} value={region} onChange={e=>setRegion(e.target.value as Region | "all")}><option value="all">{ko ? "모든 포함 지역" : "All included areas"}</option>{(Object.keys(regionLabels) as Region[]).filter(r=>countryRecords.some(n=>n.region===r)).map(r=><option key={r} value={r}>{t(regionLabels[r])}</option>)}</select></label>
          <label className="text-sm font-bold">{ko ? "분류" : "Category"}<select className={inputClass} value={kind} onChange={e=>setKind(e.target.value as Kind | "all")}><option value="all">{ko ? "전체 분류" : "All categories"}</option>{(Object.keys(kindLabels) as Kind[]).map(k=><option key={k} value={k}>{t(kindLabels[k])}</option>)}</select></label>
          <label className="text-sm font-bold">{ko ? "자료 상태" : "Record type"}<select className={inputClass} value={group} onChange={e=>setGroup(e.target.value as keyof typeof filterOptions)}>{(Object.keys(filterOptions) as (keyof typeof filterOptions)[]).map(k=><option key={k} value={k}>{t(filterOptions[k])}</option>)}</select></label>
          <label className="text-sm font-bold">{ko ? "검색어" : "Keyword"}<input className={inputClass} type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={ko ? "예: 호주 중성화" : "e.g. UK microchip"} /></label>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={onlySaved} onChange={e=>setOnlySaved(e.target.checked)} className="h-5 w-5 accent-[#286142]"/>{ko ? "내 관심 공고만 보기" : "Only saved notices"}</label>
          <button type="button" onClick={()=>{setCountry("all");setRegion("all");setKind("all");setGroup("all");setQuery("");setOnlySaved(false);}} className="rounded-xl border border-[#c9d5cd] px-3 py-2 text-sm font-bold text-[#285b43]">{ko ? "검색 초기화" : "Reset filters"}</button>
        </div>
        <p className="mt-3 text-xs leading-6 text-[#52655a]">{ko ? "관심 공고·체크표는 사용 중인 브라우저에만 저장됩니다. 회원가입·개인정보 입력·자동 알림은 없습니다. 달력 파일은 직접 다운로드하여 등록할 수 있습니다." : "Saved notices and checkboxes stay in this browser; no account, personal details or automatic alerts. Download and import calendar files manually."}</p>
        {persistFailed && <p role="status" className="mt-2 text-xs text-[#a13d32]">{ko ? "브라우저가 저장을 허용하지 않아 현재 화면에만 남습니다." : "Browser storage unavailable; selections will last only on this screen."}</p>}
      </section>

      <section aria-labelledby="benefit-results" className="mt-9">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="benefit-results" className="text-2xl font-black">{ko ? "검색 결과" : "Matching records"}</h2>
          <p role="status" className="text-sm font-bold text-[#52655a]">{ko ? filtered.length + "개 자료" : filtered.length + " records"}</p>
        </div>
        {!filtered.length && <p className="mt-5 rounded-2xl border border-dashed border-[#b9cabd] bg-white p-6 leading-7">{ko ? "현재 수록 자료 중 해당 조건에 맞는 공고가 없습니다. 지원 사업이 존재하지 않는다는 뜻은 아닙니다. 검색 조건을 완화하거나 아래 국가별 공식 지자체 안내에서 새 지원을 확인하세요." : "No matching notice in this selection. This does not establish that support is unavailable. Broaden your filters or check the country-specific official local-government directories below."}</p>}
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
              <p className="mt-4 text-xs font-bold text-[#52655a]">{t(countryLabels[noticeCountry(n)])} · {t(n.place)} · {t(kindLabels[n.kind])}</p>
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
        <p className="mt-2 text-sm leading-7 text-[#52655a]">{ko ? "해당 국가의 공식 지자체 찾기 또는 동물보호·복지 담당 안내에서 현지 주소의 관할 지역을 확인하세요. '반려동물 지원', 'spay/neuter voucher', 'microchip assistance', 일본어 '飼い猫 不妊 去勢 助成' 등의 키워드로 검색하세요. 지방정부, 협력기관의 최신 원문만 자격 판정 기준입니다." : "Use official local-government directories to identify the correct authority for your address. Search for pet support, spay/neuter voucher, microchip assistance, or local-language terms such as 飼い猫 不妊 去勢 助成 in Japan. Follow the latest official municipal notice and provider conditions."}</p>
        <div className="mt-4 flex flex-wrap gap-3 text-sm font-bold text-[#17623d]">
          <a href="https://www.animal.go.kr/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{ko ? "국가동물보호정보시스템 ↗" : "National Animal Protection Information System ↗"}</a>
          <a href="https://apms.epis.or.kr/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{ko ? "동물사랑배움터 ↗" : "Animal Welfare Learning Portal ↗"}</a>
          <a href="https://animal.gg.go.kr/education" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{ko ? "경기도 교육 일정 ↗" : "Gyeonggi education calendar ↗"}</a>
          <a href="https://yeyak.seoul.go.kr/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{ko ? "서울시 공공서비스예약 ↗" : "Seoul public reservation portal ↗"}</a>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {([
            ["us",bi("USA.gov 지방정부 찾기","USA.gov local governments"),"https://www.usa.gov/local-governments"],
            ["uk",bi("GOV.UK 지방의회 찾기","GOV.UK find local council"),"https://www.gov.uk/find-local-council"],
            ["ca",bi("온타리오주 지자체 목록","Ontario municipality directory"),"https://www.ontario.ca/page/list-ontario-municipalities"],
            ["ca",bi("앨버타주 지자체 담당자","Alberta municipal officials directory"),"https://open.alberta.ca/dataset/alberta-municipal-officials-directory"],
            ["au",bi("빅토리아주 지방의회 찾기","Victoria Know Your Council"),"https://www.vic.gov.au/know-your-council/"],
            ["au",bi("NSW 지방의회 찾기","NSW Find Your Local Council"),"https://www.olg.nsw.gov.au/public/find-your-local-council"],
            ["jp",bi("일본 환경성 지방정부 동물복지 담당 목록","Japan environment ministry local animal welfare directory"),"https://www.env.go.jp/nature/dobutsu/aigo/3_contact/"],
          ] as const).map(([c,label,href])=><a key={href} href={href} target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-[#d9ded4] bg-[#f7faf8] p-4 text-sm font-bold text-[#17623d] hover:underline"><span className="block text-xs font-semibold text-[#52655a]">{t(countryLabels[c])}</span>{t(label)} ↗</a>)}
        </div>
        <p className="mt-5 text-xs leading-6 text-[#52655a]">{ko ? "포피츠는 자료를 선별해 비교하도록 돕는 독립 정보 서비스이며, 정부기관·신청대행기관이 아닙니다. 자격 판정이나 지원금 지급은 담당 기관의 권한입니다." : "FourFeetz is an independent curated guide, not a government agency or application intermediary. Eligibility and payments are determined by the relevant authority."}</p>
      </section>
    </div>
  </main>;
}
