import type { Metadata } from "next";
import Link from "next/link";
import { PetLifeNav } from "@/components/pet-life/PetLifeHub";
import ListingRequest from "@/components/pet-life/ListingRequest";
import { dial, googleMap, kakaoMap, naverMap, vetChecked, vetRegions } from "@/lib/pet-life/emergencyVets";
import { regionalVetGuides, regionalVetPath, regionalVetRecords, regionalVetSlugs, type RegionalVetSlug } from "@/lib/pet-life/regionalVets";
import { languageAlternates, englishLanguageAlternates } from "@/lib/localization";

type Lang = "ko" | "en";

const emergencyPath = "/pet-life/emergency-vets";
const badges = {
  round: { ko: "24시간 응급 안내", en: "24-hour emergency listed" },
  emergency: { ko: "응급의료센터", en: "Emergency center listed" },
  weekend: { ko: "주말 주간 진료", en: "Weekend daytime care" },
  regular: { ko: "일반 진료", en: "Routine care" },
  confirm: { ko: "시간 미확인", en: "Hours unverified" },
};
const action = "inline-flex min-h-11 items-center justify-center rounded-xl border border-[#c8d6c9] bg-white px-4 py-2 text-sm font-bold text-[#286142] hover:bg-[#edf4ed] focus-visible:ring-2 focus-visible:ring-[#286142]";

export function regionalVetMetadata(region: RegionalVetSlug, language: Lang): Metadata {
  const guide = regionalVetGuides[region], enPath = regionalVetPath(region), koPath = regionalVetPath(region, "ko");
  const title = guide.title[language], description = guide.description[language];
  const path = regionalVetPath(region, language);
  return {
    title,
    description,
    alternates: language === "ko" ? languageAlternates(enPath, koPath) : englishLanguageAlternates(enPath, koPath),
    openGraph: { title, description, url: path, type: "website" },
    twitter: { card: "summary", title, description },
  };
}

export function RegionalVetLinks({ language, current }: { language: Lang; current?: RegionalVetSlug }) {
  const ko = language === "ko";
  return (
    <section aria-label={ko ? "지역별 응급 동물병원 안내" : "Regional emergency vet guides"} className="mx-auto max-w-7xl px-5 pb-8 sm:px-8">
      <div className="rounded-2xl border border-[#d8e3d6] bg-[#f1f6ee] p-5 sm:p-6">
        <h2 className="text-xl font-black text-[#223b2a]">{ko ? "지역별 응급 동물병원 안내" : "Emergency vet guides by region"}</h2>
        <p className="mt-2 text-sm leading-6 text-[#536656]">{ko ? "공식 병원 안내와 지역별 진료시간, 전화 연락처를 비교하세요. 선별 목록이며 실시간 접수 현황은 제공하지 않습니다." : "Compare selected regional contacts and published clinic schedules. This is not a live admission-status service."}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {regionalVetSlugs.filter((region) => region !== current).map((region) => <Link key={region} className={action} href={regionalVetPath(region, language)}>{regionalVetGuides[region].title[language]} →</Link>)}
          {current && <Link className={action} href={(ko ? "/ko" : "") + emergencyPath}>{ko ? "전체 지역 병원 찾기" : "All-region vet finder"} →</Link>}
        </div>
      </div>
    </section>
  );
}

export default function RegionalVetGuide({ region, language }: { region: RegionalVetSlug; language: Lang }) {
  const ko = language === "ko";
  const info = regionalVetGuides[region];
  const records = regionalVetRecords(region);
  const emergency = records.filter((record) => record.kind === "round" || record.kind === "emergency");
  const daytime = records.filter((record) => record.kind === "weekend");
  const regionName = vetRegions[info.region][ko ? 0 : 1];
  const groups = [
    { records: emergency, title: ko ? "응급·심야 진료 안내" : "Published overnight and emergency care", detail: ko ? "응급센터 또는 24시간 응급 안내를 공개한 병원입니다. 지금 진료 가능한지는 전화로 확인해야 합니다." : "These hospitals publish overnight or emergency services; call for current acceptance." },
    { records: daytime, title: ko ? "주말 주간 진료 안내 — 심야 진료 아님" : "Weekend daytime care — not overnight care", detail: ko ? "공개된 주말 시간대에 일반 진료를 안내하는 별도 목록입니다." : "These listings publish daytime weekend schedules and are kept separate from emergency centers." },
  ].filter((group) => group.records.length > 0);
  return (
    <>
      <PetLifeNav current="emergency-vets" language={language} />
      <main className="bg-[#fffdf8] text-[#223b2a]">
        <section className="border-b border-[#e7d9ce] bg-[#fff5ee] px-5 py-8 sm:px-8 sm:py-14">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-black tracking-[.2em] text-[#9a4b3d]">FOURFEETZ · {ko ? "지역별 동물병원" : "REGIONAL VETERINARY GUIDE"}</p>
            <h1 className="mt-3 text-3xl font-black leading-tight tracking-tight sm:text-5xl">{info.title[language]}</h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-[#655144] sm:text-lg">{info.introduction[language]}</p>
            <div className="mt-5 flex flex-wrap gap-2 text-sm font-bold">
              <span className="rounded-full bg-white px-4 py-2">{ko ? "공개 응급 안내" : "Emergency listings"}: {emergency.length}</span>
              {daytime.length > 0 && <span className="rounded-full bg-white px-4 py-2">{ko ? "주말 주간 진료" : "Weekend daytime"}: {daytime.length}</span>}
              <span className="rounded-full bg-white px-4 py-2">{ko ? "기존 자료 확인일" : "Directory reviewed"}: {vetChecked}</span>
            </div>
            <aside className="mt-5 rounded-2xl border border-[#e1b7a9] bg-white p-5 text-sm leading-7 text-[#753c31]">
              <p className="font-black">{ko ? "응급 상황에서는 병원에 바로 전화하세요." : "If you need emergency care, call a veterinary hospital now."}</p>
              <p className="mt-2">{ko ? "이 자료는 선별된 공개 안내이며 실시간 진료·대기·입원 가능 여부를 제공하지 않습니다. 주말·공휴일과 명절 시간은 달라질 수 있습니다. 진료 판단을 대신하지 않습니다." : "This is a selected directory of published information, not real-time availability, waits or admission. Holiday schedules may differ. It is not veterinary advice."}</p>
            </aside>
          </div>
        </section>
        <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
          {groups.map((group) => <section key={group.title} className="mb-10">
            <h2 className="text-2xl font-black sm:text-3xl">{group.title}</h2>
            <p className="mt-2 text-sm leading-7 text-[#536656]">{group.detail}</p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {group.records.map((record) => {
                const query = record.name + " " + record.address;
                return <article key={record.id} className="min-w-0 rounded-2xl border border-[#d8e3d6] bg-white p-5 shadow-sm">
                  <p className="text-xs font-black tracking-wide text-[#8a4438]">{badges[record.kind][language]}</p>
                  <h3 className="mt-2 text-xl font-black">{ko ? record.name : record.nameEn}</h3>
                  {!ko && <p className="mt-1 break-words text-sm font-bold text-[#536656]" lang="ko">{record.name}</p>}
                  <dl className="mt-4 space-y-3 text-sm leading-7 text-[#4e5d51]">
                    <div><dt className="font-bold">{ko ? "공개 진료시간" : "Published schedule"}</dt><dd>{ko ? record.hours : record.hoursEn}</dd></div>
                    <div><dt className="font-bold">{ko ? "주소" : "Korean address for maps and taxi"}</dt><dd lang="ko" className="break-words">{record.address}</dd></div>
                    <div><dt className="font-bold">{ko ? "방문 전 확인" : "Before visiting"}</dt><dd>{ko ? record.note : record.noteEn}</dd></div>
                  </dl>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <a href={dial(record.phone)} className="inline-flex min-h-11 items-center rounded-xl bg-[#286142] px-4 py-2 text-sm font-black text-white hover:bg-[#1c4932]">{ko ? "전화" : "Call"} {record.phone}</a>
                    <a className={action} href={ko ? naverMap(query) : googleMap(query)} target="_blank" rel="noopener noreferrer">{ko ? "네이버 지도" : "Google Maps"} ↗</a>
                    <a className={action} href={ko ? kakaoMap(query) : naverMap(query)} target="_blank" rel="noopener noreferrer">{ko ? "카카오맵" : "Naver Map"} ↗</a>
                  </div>
                  <p className="mt-4 text-sm leading-6"><a className="font-bold text-[#286142] underline underline-offset-4" href={record.source} target="_blank" rel="noopener noreferrer">{ko ? "병원 공개 안내 출처" : "Clinic's published source"} ↗</a>{record.extraSource && <> · <a className="font-bold text-[#286142] underline underline-offset-4" href={record.extraSource} target="_blank" rel="noopener noreferrer">{ko ? "추가 공개 자료" : "Additional public source"} ↗</a></>}</p>
                </article>;
              })}
            </div>
          </section>)}
          <section className="rounded-2xl border border-[#d8e3d6] bg-[#f1f6ee] p-5 sm:p-7">
            <h2 className="text-2xl font-black">{ko ? regionName + " 지역에서 병원을 선택할 때" : "Choosing a vet in " + regionName}</h2>
            <p className="mt-3 leading-7 text-[#536656]">{info.choice[language]}</p>
            <h3 className="mt-6 text-lg font-black">{ko ? "전화할 때 확인할 항목" : "What to confirm on the call"}</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7">
              {(ko ? ["현재 응급 접수가 가능한지, 가능한 예상 도착 시간", "반려동물의 종, 나이, 현재 상황을 알리고 진료 가능한지", "접수 위치, 담당 의료진, 야간 비용과 필요한 준비 자료"] : ["Whether emergency intake is available now and your expected arrival time", "Your pet's species, age and situation, and whether the hospital can accept them", "Intake entrance, available clinician, after-hours charges and records to bring"]).map((question) => <li key={question}>{question}</li>)}
            </ul>
            <h3 className="mt-6 text-lg font-black">{info.question[language]}</h3>
            <p className="mt-2 leading-7 text-[#536656]">{info.answer[language]}</p>
            {!ko && <div className="mt-6 rounded-xl bg-white p-4 text-sm leading-7"><p className="font-bold">Useful Korean phrases on the phone</p><p lang="ko">지금 응급 진료가 가능한가요?</p><p>Can you see an emergency patient now?</p><p className="mt-2" lang="ko">이 동물도 진료할 수 있나요?</p><p>Can you treat this species?</p></div>}
          </section>
          <section className="mt-7 rounded-2xl border border-[#e1d8cb] bg-white p-5 sm:p-7">
            <h2 className="text-xl font-black">{ko ? "목록에 없는 병원 찾기" : "Find clinics beyond this list"}</h2>
            <p className="mt-2 text-sm leading-7 text-[#536656]">{ko ? "전국 동물보호정보시스템에서 동물병원 등록 정보를 확인하거나 전체 지역 병원 찾기에서 지도를 이용하세요. 등록 정보만으로 24시간 진료를 보장하지 않습니다." : "Check veterinary hospital registration through Korea's national animal protection information system or use the full finder with maps. Registration does not establish 24-hour emergency service."}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href={(ko ? "/ko" : "") + emergencyPath} className={action}>{ko ? "전국 병원 찾기·비교 도구" : "All-region finder and comparison tools"} →</Link>
              <a href="https://www.animal.go.kr/front/awtis/shop/hospitalList.do?menuNo=5000000026" target="_blank" rel="noopener noreferrer" className={action}>{ko ? "국가동물보호정보시스템" : "Korean national veterinary registry"} ↗</a>
            </div>
          </section>
        </div>
        <RegionalVetLinks language={language} current={region} />
      </main>
      <ListingRequest language={language} category={info.title[language]} />
    </>
  );
}
