import { RegionalVetLinks } from "@/components/pet-life/RegionalVetGuide";
import EmergencyVets from "@/components/pet-life/EmergencyVets";
import ListingRequest from "@/components/pet-life/ListingRequest";
import { PetLifeNav } from "@/components/pet-life/PetLifeHub";
import { languageAlternates } from "@/lib/localization";
export const metadata={title:"응급·야간·주말 동물병원",description:"24시간 응급·야간·주말 진료 동물병원 정보, 전화 문의, 국내외 지도 검색을 제공합니다.",alternates:languageAlternates("/pet-life/emergency-vets","/ko/pet-life/emergency-vets")};
export default function Page(){return <><PetLifeNav language="ko" current="emergency-vets"/><EmergencyVets language="ko"/><RegionalVetLinks language="ko"/><ListingRequest language="ko" category="응급·야간·주말 동물병원"/></>}
