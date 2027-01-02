"use client";

import { useCallback, useState } from "react";
import { useGuideTransfer } from "@/components/pet-life/useGuideTransfer";
import { directoryCountry, type GuideTransfer } from "@/lib/pet-life/guideTransfer";

type Lang = "ko" | "en";
type Text = Record<Lang, string>;
type Country = "us" | "uk" | "ca" | "au" | "jp";
type Intake = "round" | "limited" | "referral";
type Source = { href: string; label: Text };
type Vet = {
  id: string; country: Country; city: Text; name: Text; nativeName: string; address: string;
  phone: string; dial: string; intake: Intake; hours: Text; condition: Text; specialty: Text;
  sources: Source[]; fee?: { text: Text; href: string };
};
const bi = (ko:string,en:string):Text=>({ko,en});
const checked = "2027-01-01";
const countries: Record<Country, Text> = {
  us:bi("미국","United States"), uk:bi("영국","United Kingdom"), ca:bi("캐나다","Canada"),
  au:bi("호주","Australia"), jp:bi("일본","Japan"),
};
const intakes:Record<Intake,Text>={
  round:bi("24시간 응급 안내","24-hour emergency listed"),
  limited:bi("시간 제한 응급 안내","Time-limited emergency"),
  referral:bi("24시간 의뢰·조건부 접수","24-hour referral / conditional"),
};
const official=(href:string,label:Text=bi("병원 공식 응급안내","Provider emergency information")):Source=>({href,label});
const contact=(href:string):Source=>official(href,bi("주소·연락처 공식 안내","Provider address / contact"));
const vets:Vet[]=[
  {
    id:"us-amc-new-york",country:"us",city:bi("뉴욕주 뉴욕시","New York City, New York"),
    name:bi("슈워츠먼 애니멀 메디컬센터","Schwarzman Animal Medical Center"),
    nativeName:"Schwarzman Animal Medical Center",address:"510 East 62nd Street, New York, NY 10065, USA",
    phone:"+1 212 838 8100",dial:"+12128388100",intake:"round",
    hours:bi("매일 24시간 응급진료로 공식 안내","Emergency service listed 24/7/365"),
    condition:bi("응급실 방문 안내가 있습니다. 실제 접수 가능 여부와 입구·대상 동물은 전화 확인하세요. 일반 진료소 주소와 구분합니다.","Emergency-room intake is advertised; call to confirm capacity, species and entrance. The primary-care location is separate."),
    specialty:bi("개·고양이, 조류·특수동물 응급 및 중환자 진료를 공식 안내합니다.","Emergency and critical care for dogs, cats, birds and exotic pets is listed."),
    sources:[official("https://www.amcny.org/pet-owners/specialties/emergency-critical-care/"),contact("https://www.amcny.org/visit-amc/contact-us/")],
  },
  {
    id:"us-cornell-ithaca",country:"us",city:bi("뉴욕주 이타카","Ithaca, New York"),
    name:bi("코넬대학교 반려동물병원","Cornell University Companion Animal Hospital"),
    nativeName:"Cornell University Companion Animal Hospital",address:"930 Campus Road, Ithaca, NY, USA",
    phone:"+1 607 253 3060",dial:"+16072533060",intake:"round",
    hours:bi("응급서비스 24시간·연중무휴 공식 안내","Emergency service listed 24/7/365"),
    condition:bi("응급상황에 병원으로 전화하도록 안내합니다. 응급 접수 과정 및 일반·전문 예약은 구분합니다.","The hospital asks owners to call in emergencies. Emergency intake differs from routine or specialist booking."),
    specialty:bi("개·고양이 및 기타 소형 반려동물·특수동물 응급을 안내하며 진료 종과 인력은 먼저 확인해야 합니다.","Companion-animal emergencies include dogs, cats and exotics; confirm species-specific staffing in advance."),
    sources:[official("https://www.vet.cornell.edu/emergencies"),contact("https://www.vet.cornell.edu/hospitals/companion-animal-hospital/your-trip-cornells-companion-animal-hospital")],
  },
  {
    id:"us-uc-davis",country:"us",city:bi("캘리포니아주 데이비스","Davis, California"),
    name:bi("UC 데이비스 수의과대학 소동물병원","UC Davis Veterinary Medical Teaching Hospital"),
    nativeName:"UC Davis Veterinary Medical Teaching Hospital Small Animal Reception A",
    address:"UC Davis Health Sciences District, Small Animal Reception A, Parking Lot 50, Davis, CA, USA",
    phone:"+1 530 752 1393",dial:"+15307521393",intake:"round",
    hours:bi("개·고양이 24시간. 특수동물 평일 08–17시, 주말·휴일 09–17시 공식 안내","Dogs/cats 24/7. Exotic animals: weekdays 08:00–17:00; weekends/holidays 09:00–17:00"),
    condition:bi("응급 전화를 먼저 확인합니다. 특수동물의 진료시간이 다릅니다. 캠퍼스 내 일반 주소 검색보다 원문에 안내된 소동물 접수 주차장·입구를 확인하세요.","Call for emergency assistance. Exotic-animal schedules differ. Campus GPS can be confusing; consult the official reception and parking directions."),
    specialty:bi("개·고양이 대상 응급·대학교 수의진료, 특수동물 진료는 별도 운영시간입니다.","Small-animal emergency and university veterinary services; exotics have separate intake hours."),
    sources:[official("https://www.vetmed.ucdavis.edu/hospital/emergency")],
  },
  {
    id:"uk-london-streatham",country:"uk",city:bi("잉글랜드 런던","London, England"),
    name:bi("스트레텀 힐 수의병원","Streatham Hill Vets"),
    nativeName:"Streatham Hill Vets",address:"101 Sternhold Avenue, London SW2 4PF, UK",
    phone:"+44 20 8674 3525",dial:"+442086743525",intake:"round",
    hours:bi("현장 응급서비스 24시간·연중무휴 공식 안내","On-site 24-hour emergency care, seven days"),
    condition:bi("일반진료 시간 외 24 Hour Vetcare 팀을 통해 응급 진료를 안내합니다. 전화로 도착 전 접수 가능 여부를 확인하세요.","Outside routine hours, emergency care is listed through the on-site Vetcare team. Call ahead to confirm intake."),
    specialty:bi("응급·중환자 진료 및 영상 진단 설비 안내. 종별 진료는 병원 문의.","Emergency and critical care plus diagnostic imaging facilities are listed; ask about species."),
    sources:[official("https://www.streathamhillvets.co.uk/emergency-24-hour-vetcare/"),contact("https://www.streathamhillvets.co.uk/find-us/")],
  },
  {
    id:"uk-manchester-vetsnow",country:"uk",city:bi("잉글랜드 맨체스터","Manchester, England"),
    name:bi("Vets Now 맨체스터 야간 응급클리닉","Vets Now Manchester"),
    nativeName:"Vets Now Manchester",address:"Greater Manchester Vet Specialist Hospital, 98 Bury Old Road, Whitefield, Manchester M45 6TQ, UK",
    phone:"+44 161 459 8375",dial:"+441614598375",intake:"limited",
    hours:bi("월–금 18:00~다음 날 09:00, 토 12:00~일 09:00, 일 09:00~월 09:00 · 공휴일 별도 안내","Mon–Fri 18:00–09:00 next day; Sat 12:00–Sun 09:00; Sun 09:00–Mon 09:00. Holiday schedule varies."),
    condition:bi("24시간 일반 접수로 분류하지 않습니다. 병원은 야간·주말·공휴일 응급 클리닉으로 별도 시간표를 게시합니다. 전문 의뢰 병원과 구분합니다.","Not a general 24-hour intake listing. The clinic publishes an out-of-hours schedule, including holidays, distinct from the specialist referral hospital."),
    specialty:bi("개·고양이 및 소형 반려동물 응급·입원 진료 공식 안내.","Emergency and hospitalisation services for dogs, cats and small pets are listed."),
    fee:{text:bi("야간·시간 외 진찰료 GBP £252.00 (게재 요금, 추가 검사·처치 별도)","Published out-of-hours consultation GBP £252.00; other tests and treatment cost separately"),href:"https://www.vets-now.com/find-an-emergency-vet/manchester"},
    sources:[official("https://www.vets-now.com/find-an-emergency-vet/manchester")],
  },
  {
    id:"uk-edinburgh-dickvet",country:"uk",city:bi("스코틀랜드 에든버러 인근 로슬린","Roslin, near Edinburgh, Scotland"),
    name:bi("에든버러대학교 Dick Vet 소동물병원","Royal (Dick) School Hospital for Small Animals"),
    nativeName:"Royal (Dick) School of Veterinary Studies Hospital for Small Animals",address:"Easter Bush Campus, Roslin, Midlothian EH25 9RG, UK",
    phone:"+44 131 650 7650",dial:"+441316507650",intake:"referral",
    hours:bi("24시간 응급 의뢰 상담·접수 안내","Emergency referrals listed 24/7"),
    condition:bi("타 병원 환자는 기존 수의사를 통한 응급 의뢰가 필요할 수 있습니다. 이 번호는 병원에서 의뢰 수의사에게 안내한 연락처입니다. 일반 워크인 접수가 확인된 것은 아닙니다.","The listed number is published for referring vets arranging emergency referrals. Owners registered elsewhere may need their vet's referral; unrestricted walk-in intake is not confirmed."),
    specialty:bi("소동물 응급·중환자 진료, 개·고양이 및 소형 포유류·조류·특수동물 진료 부서 안내. 실제 진료 종·시간 확인.","Emergency/critical care and departments for small mammals, birds and exotics; verify the species and intake schedule."),
    sources:[official("https://vet.ed.ac.uk/clinical/small-animal"),contact("https://vet.ed.ac.uk/clinical/contact")],
  },
  {
    id:"ca-ovc-guelph",country:"ca",city:bi("온타리오주 궬프","Guelph, Ontario"),
    name:bi("온타리오 수의과대학 OVC 반려동물병원","OVC Health Sciences Centre – Companion Animal Hospital"),
    nativeName:"OVC Health Sciences Centre Companion Animal Hospital",address:"28 College Avenue West, Guelph, ON N1G 2W1, Canada",
    phone:"+1 519 823 8830",dial:"+15198238830",intake:"referral",
    hours:bi("24시간 응급서비스·휴일 포함 공식 안내, 조건부 접수","Emergency service listed 24/7 including holidays, conditional intake"),
    condition:bi("시간 외 방문 전에 전화 사전 평가 필요. 궬프 지역에서 주치의가 없는 보호자는 직접 전화 가능하다고 안내합니다. 그 외 기존 수의사와 의뢰 절차를 확인하세요. 워크인 일반 접수는 아닙니다.","Call for an assessment before after-hours arrival. Owners in the Guelph area without a family vet can contact the service directly; others should confirm the referral route. Not unrestricted walk-in access."),
    specialty:bi("반려동물 전문 의뢰·응급 및 중환자 진료; 필요 전문 인력과 종별 수용은 전화 확인.","Companion-animal specialty referral and emergency/critical care; confirm capacity and species."),
    sources:[official("https://www.ovchsc.ca/emergencies/"),contact("https://www.ovchsc.ca/contact-ovc-health-sciences-centre/"),official("https://www.ovchsc.ca/what-to-expect-companion-animal-hospital-and-animal-cancer-centre-frequently-asked-questions/",bi("사전 전화 평가 안내","Pre-arrival assessment details"))],
  },
  {
    id:"ca-vancouver-vaerc",country:"ca",city:bi("브리티시컬럼비아주 밴쿠버","Vancouver, British Columbia"),
    name:bi("밴쿠버 동물 응급·의뢰센터","Vancouver Animal Emergency & Referral Centre"),
    nativeName:"Vancouver Animal Emergency and Referral Centre",address:"2303 Alberta Street, Vancouver, BC V5Y 4A7, Canada",
    phone:"+1 604 879 3737",dial:"+16048793737",intake:"round",
    hours:bi("매일 24시간 응급 안내","Emergency service listed 24 hours daily"),
    condition:bi("응급 방문·직접 이송 및 의뢰를 안내합니다. 전문 예약과 응급 접수는 구분되며 긴급한 상황은 병원 전화로 확인합니다. 문의 양식은 응급용이 아닙니다.","Urgent walk-ins, transfers and referrals are listed. Specialty appointments are distinct; call directly in an emergency, not the web contact form."),
    specialty:bi("동물 응급·중환자 치료 및 전문 의뢰 진료; 대상 동물과 인력은 미리 확인합니다.","Veterinary emergency care and specialist referrals; verify species and staffing in advance."),
    sources:[contact("https://vcacanada.com/vancouveremergency/contact-us"),official("https://vcacanada.com/vancouveremergency/book-an-appointment",bi("응급 접수·전문 예약 안내","Emergency intake and specialty booking"))],
  },
  {
    id:"ca-quebec-chuv",country:"ca",city:bi("퀘벡주 생티아생트","Saint-Hyacinthe, Quebec"),
    name:bi("몬트리올대학교 CHUV 소동물병원","Université de Montréal CHUV Small Animal Hospital"),
    nativeName:"CHUV Hôpital des animaux de compagnie",address:"1525 avenue des Vétérinaires, Saint-Hyacinthe, Québec J2S 8H5, Canada",
    phone:"+1 450 778 8111",dial:"+14507788111",intake:"limited",
    hours:bi("소동물 신규 응급 방문은 영어 공식 안내 기준 매일 08–23시","English provider page lists new small-animal emergencies daily 08:00–23:00"),
    condition:bi("도착 전 전화 요청. 전문 진료는 수의사 의뢰와 예약이 필요하며 일반 응급과 다릅니다. 24시간 병원 운영·입원 관리와 신규 응급 접수는 동일하지 않습니다.","Call before arrival. Specialist visits may need a veterinarian referral and appointment; general hospital or inpatient coverage does not establish 24-hour new emergency intake."),
    specialty:bi("응급·집중치료 및 의뢰 전문 진료와 동물종별 진료 부서. 조류 등 별도 접수 조건은 전화 확인.","Emergency/intensive care, specialist referral and zoological medicine departments. Confirm species-specific intake by phone."),
    sources:[official("https://chuv.umontreal.ca/english/small-animal-hospital/to-contact-the-small-animal-hospital/"),contact("https://chuv.umontreal.ca/le-chuv/hopital-des-animaux-de-compagnie/contacter-lhopital-des-animaux-de-compagnie/")],
  },
  {
    id:"au-sash-north-ryde",country:"au",city:bi("뉴사우스웨일스주 시드니 북라이드","North Ryde, Sydney, New South Wales"),
    name:bi("SASH 북라이드 응급·전문 동물병원","SASH North Ryde"),
    nativeName:"SASH North Ryde",address:"1 Richardson Place, North Ryde, NSW 2113, Australia",
    phone:"+61 2 9889 0289",dial:"+61298890289",intake:"round",
    hours:bi("매일 24시간 응급진료 공식 안내","Emergency care listed 24/7"),
    condition:bi("응급은 예약·의뢰 없이 접수할 수 있다고 안내합니다. 조류·특수동물 전문 부서는 24시간 운영이 아니므로 대상 동물 수용 여부를 전화 확인하세요.","Emergency visits are described as requiring no appointment or referral. The avian/exotics specialist department is not staffed 24/7; confirm species-specific intake."),
    specialty:bi("응급·전문 의뢰 및 조류·특수동물 진료 부서(별도 운영시간).","Emergency and specialty referral services; avian/exotics department has separate hours."),
    fee:{text:bi("공식 별도 환자안내의 응급 진찰료 AUD AU$335 (게시값 재확인 필요)","Emergency consultation AUD AU$335 on the published patient guide; reconfirm current charge"),href:"https://sashvets.com/welcome-to-sash/"},
    sources:[official("https://sashvets.com/locations/sydney/")],
  },
  {
    id:"au-arh-brisbane",country:"au",city:bi("퀸즐랜드주 브리즈번 시나몬파크","Sinnamon Park, Brisbane, Queensland"),
    name:bi("ARH 브리즈번 동물 의뢰병원","Animal Referral Hospital (ARH) Brisbane"),
    nativeName:"Animal Referral Hospital Brisbane",address:"532 Seventeen Mile Rocks Road, Sinnamon Park, QLD 4073, Australia",
    phone:"+61 7 3172 0593",dial:"+61731720593",intake:"round",
    hours:bi("24시간 응급 진료 및 전문 의뢰 안내","24-hour emergency service and specialist referrals listed"),
    condition:bi("공식 병원 페이지의 24시간 응급 안내입니다. 전문 진료는 별도 의뢰·예약 조건이 있을 수 있으며 실제 응급 접수 및 휴일 운영은 전화 확인하세요.","The provider lists 24-hour emergency care. Specialist visits may have separate referral/booking conditions; confirm actual emergency and holiday intake by phone."),
    specialty:bi("응급·중환자, 외과, 내과, 종양, 신경과 진료 공식 안내.","Emergency/critical care, surgery, internal medicine, oncology and neurology listed."),
    sources:[official("https://www.emergencyvet.com.au/our-network/arh-home/arh-brisbane.html"),contact("https://www.emergencyvet.com.au/our-network/arh-home.html")],
  },
  {
    id:"au-arh-essendon",country:"au",city:bi("빅토리아주 멜버른 에센던필즈","Essendon Fields, Melbourne, Victoria"),
    name:bi("ARH 에센던필즈 동물 의뢰병원","Animal Referral Hospital (ARH) Essendon Fields"),
    nativeName:"Animal Referral Hospital Essendon Fields",address:"72 Hargrave Avenue, Essendon Fields, VIC 3041, Australia",
    phone:"+61 3 9379 0700",dial:"+61393790700",intake:"round",
    hours:bi("월–일 24시간 응급진료 공식 안내","Emergency care listed 24 hours, Mon–Sun"),
    condition:bi("전문 의뢰 병원과 응급센터가 함께 운영됩니다. 응급 접수와 전문 의뢰의 조건, 실제 휴일 운영을 전화 확인하세요.","A combined specialty referral and emergency hospital. Call to confirm emergency admission, specialty referral arrangements and holiday schedules."),
    specialty:bi("응급·중환자, 외과·내과 및 MRI/CT 영상 설비 안내.","Emergency/critical care, surgery, internal medicine and MRI/CT facilities are listed."),
    sources:[official("https://www.emergencyvet.com.au/our-network/arh-home/arh-essendon-fields.html")],
  },
  {
    id:"jp-tokyo-trva",country:"jp",city:bi("도쿄도 세타가야구","Setagaya, Tokyo"),
    name:bi("TRVA 도쿄 야간 동물의료센터","TRVA Night Emergency Animal Medical Center"),
    nativeName:"TRVA動物医療センター",address:"東京都世田谷区深沢8-19-12-2F (8-19-12 Fukasawa, Setagaya-ku, Tokyo), Japan",
    phone:"+81 3 5760 1212",dial:"+81357601212",intake:"limited",
    hours:bi("매일 20시~다음 날 06시 · 전화접수는 05시까지","Daily 20:00–06:00 next day; telephone intake until 05:00"),
    condition:bi("야간 외래는 전화 예약제. 중증 입원 환자의 24시간 관리와 일반 응급 신규 접수는 구별됩니다. 이차 전문진료는 별도 번호입니다.","Night outpatient intake requires a phone booking. Round-the-clock inpatient monitoring for severe cases does not mean 24/7 new emergency intake. Specialist referral uses a separate line."),
    specialty:bi("개·고양이 야간 응급, 중증 사례 입원관리 및 이차진료 부서 안내.","Dog/cat night emergency care, severe-case inpatient care and secondary referral services listed."),
    sources:[official("https://trva.jp/emergency/"),contact("https://trva.jp/access/")],
  },
  {
    id:"jp-osaka-doubutsu-yakan",country:"jp",city:bi("오사카부 오사카시","Osaka City, Osaka"),
    name:bi("오사카 동물 야간 응급센터","Osaka Animal Night Emergency Center"),
    nativeName:"大阪どうぶつ夜間急病センター",address:"大阪府大阪市東成区中道3丁目8-15 (3-8-15 Nakamichi, Higashinari-ku, Osaka), Japan",
    phone:"+81 6 4259 1212",dial:"+81642591212",intake:"limited",
    hours:bi("매일 21시~다음 날 05시 · 진료접수 04:30까지","Daily 21:00–05:00 next day; intake until 04:30"),
    condition:bi("먼저 전화로 증상·도착시각과 접수 가능 여부를 확인합니다. 개·고양이 외 다른 종은 반드시 문의합니다.","Call first to confirm intake and arrival timing. Ask about any species other than cats and dogs."),
    specialty:bi("야간 소동물 응급 진료 공식 안내.","Small-animal night emergency service listed."),
    fee:{text:bi("초진료 JPY ¥10,000 (세금 별도, 검사·처치비 추가)","Published initial consultation JPY ¥10,000 before tax; tests and treatment extra"),href:"https://doubutsuyakan.jp/"},
    sources:[official("https://doubutsuyakan.jp/")],
  },
  {
    id:"jp-nagoya-night",country:"jp",city:bi("아이치현 나고야시","Nagoya, Aichi"),
    name:bi("나고야 야간 동물응급센터","Nagoya Night Animal Emergency Center"),
    nativeName:"名古屋夜間動物救急センター",address:"名古屋市中区大須4丁目12-21 (4-12-21 Osu, Naka-ku, Nagoya), Japan",
    phone:"+81 52 263 9911",dial:"+81522639911",intake:"limited",
    hours:bi("매일 21시~다음 날 02시 · 전화접수 01:30까지","Daily 21:00–02:00 next day; telephone intake until 01:30"),
    condition:bi("나고야시 수의사회 운영. 반드시 방문 전 응급 전용 번호로 통화합니다. 수의사회 사무국(일반번호)과 구분합니다.","Operated by Nagoya Veterinary Medical Association. Phone the dedicated emergency number before visiting; the association office number is different."),
    specialty:bi("야간 응급·응급수술 진료를 공식 안내합니다. 대상 동물은 병원 확인.","Night emergency care and emergency surgery listed; confirm accepted species."),
    fee:{text:bi("초진료 JPY ¥8,000 (세금 별도, 검사·처치·시간 외 비용 추가 가능)","Published initial consultation JPY ¥8,000 before tax; tests, treatment and overtime may add charges"),href:"https://nagoyavet.jp/hospital_yakan3.html"},
    sources:[official("https://nagoyavet.jp/hospital_yakan.php"),contact("https://nagoyavet.jp/wp/blog/%E6%94%B9%E8%A3%85%E7%B5%82%E4%BA%86%E3%81%A8%E5%90%8D%E7%A7%B0%E5%A4%89%E6%9B%B4%E3%81%AE%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B.php")],
  },
];

export function internationalMap(vet:Pick<Vet,"nativeName" | "address">):string {
  return "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(vet.nativeName+" "+vet.address);
}

export default function InternationalVets({language}:{language:Lang}) {
  const ko=language==="ko", t=(x:Text)=>x[language];
  const [country,setCountry]=useState<Country|"all">("all");
  const [city,setCity]=useState("all");
  const [intake,setIntake]=useState<Intake|"all">("all");
  const [query,setQuery]=useState("");
  const applyGuide=useCallback((data:GuideTransfer)=>{if(data.country!=="kr"){const c=directoryCountry(data.country);if(c!=="kr")setCountry(c);setCity("all");setQuery(data.area);}},[]);
  useGuideTransfer("emergency",applyGuide);
  const countryVets=vets.filter(v=>country==="all"||v.country===country);
  const cities=[...new Map(countryVets.map(v=>[v.city.en,v.city])).entries()];
  const words=query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const listed=countryVets.filter(v=>{
    if(city!=="all"&&v.city.en!==city)return false;
    if(intake!=="all"&&v.intake!==intake)return false;
    const hay=[v.name.ko,v.name.en,v.nativeName,v.city.ko,v.city.en,v.address,countries[v.country].ko,countries[v.country].en,v.specialty.ko,v.specialty.en,v.hours.ko,v.hours.en].join(" ").toLowerCase();
    return words.every(w=>hay.includes(w));
  });
  const fieldClass="mt-2 block w-full min-w-0 rounded-xl border border-[#d9cbb8] bg-white px-3 py-3 text-sm text-[#3b2920] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#775233]";
  return <section id="international-emergency-vets" aria-labelledby="international-vets-title" className="mt-12 rounded-[30px] border border-[#eadfce] bg-[#fffaf4] p-5 text-[#392c24] sm:p-7 lg:p-9">
    <p className="text-xs font-black tracking-[.16em] text-[#8a6244]">FOURFEETZ · INTERNATIONAL DIRECTORY</p>
    <h2 id="international-vets-title" className="mt-3 break-keep text-3xl font-black tracking-tight">{ko?"해외 응급 동물병원 찾기":"International emergency veterinary directory"}</h2>
    <p className="mt-3 max-w-3xl break-keep text-sm leading-7 text-[#665b51]">{ko?"미국·영국·캐나다·호주·일본 주요 도시의 공식 병원 자료를 선별해 구성했습니다. 24시간 응급과 야간 제한 진료, 의뢰·조건부 접수를 구분합니다. 모든 시간은 해당 병원의 현지 시각입니다.":"Selected official hospital listings across the US, UK, Canada, Australia and Japan. Compare round-the-clock emergency information, time-limited services and referral/conditional intake. Times are local to each hospital."}</p>
    <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5" aria-label={ko?"국가별 자료 개수":"Listings by country"}>
      {(Object.keys(countries) as Country[]).map(c=><button key={c} type="button" aria-pressed={country===c} onClick={()=>{setCountry(country===c?"all":c);setCity("all");}} className={"rounded-2xl border p-3 text-left "+(country===c?"border-[#936541] bg-[#eee0ce]":"border-[#e4d6c3] bg-white")}><span className="block text-xl font-black">{vets.filter(v=>v.country===c).length}</span><span className="text-sm font-semibold">{t(countries[c])}</span></button>)}
    </div>
    <p className="mt-5 rounded-xl border border-[#e1cfb2] bg-[#fff3da] p-4 text-sm leading-7 text-[#674a28]">{ko?"공식 웹페이지 확인일 2027.01.01(KST). 실제 접수 가능 여부·대상 동물·휴일 운영·가격은 실시간 확인되지 않으며, 반드시 병원에 전화하여 안전한 방문 가능 여부를 확인하세요. 이 디렉터리나 비교 결과는 진료 판단, 예약, 병원 순위 또는 수용 보장이 아닙니다.":"Official pages checked 1 Jan 2027 (KST). Current intake, species, holiday hours and prices are not monitored live; confirm them by telephone before travelling. This directory is not clinical triage, a booking service, a recommendation or a guarantee of admission."}</p>
    <div className="mt-5 rounded-2xl border border-[#e7dac8] bg-white p-4 sm:p-5">
      <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="text-sm font-bold">{ko?"국가":"Country"}<select className={fieldClass} value={country} onChange={e=>{setCountry(e.target.value as Country|"all");setCity("all");}}><option value="all">{ko?"전체 5개국":"All five countries"}</option>{(Object.keys(countries) as Country[]).map(c=><option key={c} value={c}>{t(countries[c])}</option>)}</select></label>
        <label className="text-sm font-bold">{ko?"도시·지역":"City / region"}<select className={fieldClass} value={city} onChange={e=>setCity(e.target.value)}><option value="all">{ko?"전체 포함 지역":"All listed areas"}</option>{cities.map(([key,label])=><option key={key} value={key}>{t(label)}</option>)}</select></label>
        <label className="text-sm font-bold">{ko?"응급 접수 분류":"Intake type"}<select className={fieldClass} value={intake} onChange={e=>setIntake(e.target.value as Intake|"all")}><option value="all">{ko?"전체 접수 유형":"All intake types"}</option>{(Object.keys(intakes) as Intake[]).map(k=><option key={k} value={k}>{t(intakes[k])}</option>)}</select></label>
        <label className="text-sm font-bold">{ko?"병원·지역 검색":"Hospital / area search"}<input type="search" className={fieldClass} value={query} onChange={e=>setQuery(e.target.value)} placeholder={ko?"예: 도쿄 야간":"e.g. Tokyo night"} /></label>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p role="status" className="text-sm font-bold text-[#665b51]">{ko?`${listed.length}개 병원 자료`:`${listed.length} hospital listings`}</p>
        <button type="button" onClick={()=>{setCountry("all");setCity("all");setIntake("all");setQuery("");}} className="rounded-xl border border-[#d9cbb8] px-4 py-2 text-sm font-bold text-[#775233]">{ko?"검색 초기화":"Reset filters"}</button>
      </div>
    </div>
    {!listed.length&&<p className="mt-4 rounded-2xl border border-dashed border-[#d9cbb8] bg-white p-5 leading-7 text-[#665b51]">{ko?"해당 검색 조건에 맞는 수록 자료가 없습니다. 이 목록은 지역 전체 병원을 포함하지 않습니다. 검색 조건을 바꾸거나 가까운 동물병원·수의사회 안내를 확인하세요.":"No listing in this curated selection matches. This is not a complete hospital directory. Broaden your search or check your local veterinarian or professional veterinary association."}</p>}
    <div className="mt-5 grid gap-4 lg:grid-cols-2">
      {listed.map(v=><article key={v.id} className="min-w-0 rounded-2xl border border-[#e7dac8] bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap gap-2">
          <span className={"rounded-full px-3 py-1.5 text-xs font-black "+(v.intake==="round"?"bg-[#e4eee5] text-[#305940]":v.intake==="limited"?"bg-[#f6ead6] text-[#78542d]":"bg-[#e5e9f2] text-[#414e77]")}>{t(intakes[v.intake])}</span>
          <span className="rounded-full bg-[#f6f1e9] px-3 py-1.5 text-xs font-semibold">{t(countries[v.country])}</span>
        </div>
        <p className="mt-3 text-xs font-bold text-[#665b51]">{t(v.city)}</p>
        <h3 className="mt-1 break-keep text-xl font-black leading-8">{t(v.name)}</h3>
        <p className="mt-2 break-words text-xs leading-6 text-[#665b51]"><span className="font-bold">{ko?"주소: ":"Address: "}</span>{v.address}</p>
        <dl className="mt-4 space-y-3 text-sm leading-7 text-[#665b51]">
          <div><dt className="font-black text-[#392c24]">{ko?"공식 운영 시간(현지)":"Published local hours"}</dt><dd className="break-keep">{t(v.hours)}</dd></div>
          <div><dt className="font-black text-[#392c24]">{ko?"접수 조건·제한":"Intake conditions / restrictions"}</dt><dd className="break-keep">{t(v.condition)}</dd></div>
          <div><dt className="font-black text-[#392c24]">{ko?"공개 진료 분야":"Published services"}</dt><dd className="break-keep">{t(v.specialty)}</dd></div>
          <div><dt className="font-black text-[#392c24]">{ko?"응급 진찰 비용":"Emergency consultation cost"}</dt><dd className="break-keep">{v.fee?<>{t(v.fee.text)} <a href={v.fee.href} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-2">{ko?"원문":"Source"} ↗</a></>:(ko?"공개된 정확한 응급 진찰료 확인되지 않음 · 문의":"Exact published emergency consultation fee not verified; ask provider")}</dd></div>
        </dl>
        <div className="mt-4 flex flex-wrap gap-2">
          <a href={"tel:"+v.dial} className="inline-flex items-center gap-2 rounded-xl bg-[#704a2e] px-4 py-3 text-sm font-black text-white" aria-label={(ko?"병원 전화 ":"Call hospital ")+v.phone}>{ko?"전화":"Call"} · {v.phone}</a>
          <a href={internationalMap(v)} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-xl border border-[#d9cbb8] px-4 py-3 text-sm font-bold text-[#775233]">{ko?"Google 지도":"Google Maps"} ↗</a>
        </div>
        <div className="mt-4 flex flex-wrap gap-x-3 gap-y-2 border-t border-[#eee4d8] pt-3 text-xs leading-6">
          {v.sources.map(s=><a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="font-bold text-[#775233] underline underline-offset-2">{t(s.label)} ↗</a>)}
          <span className="text-[#665b51]">{ko?"원문 확인":"Source checked"} {checked}</span>
        </div>
      </article>)}
    </div>
    <p className="mt-6 text-xs leading-6 text-[#665b51]">{ko?"병원명·주소 기반 Google 지도 검색 링크이며 실시간 위치·경로 또는 병원 수용 여부를 검증하지 않습니다. 국가별 응급 전화번호는 국제 형식입니다. 현지 통화 진찰료는 애초에 확인된 공지 항목만 기재하고 환율이나 진료비 총액을 추정하지 않습니다.":"Map links search the listed name and address; they do not verify live navigation or hospital capacity. Telephone numbers use international format. Published fee examples are in local currencies; no exchange rates or total treatment estimates are inferred."}</p>
  </section>;
}
