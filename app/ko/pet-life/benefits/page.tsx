import BenefitFinder from "@/components/pet-life/BenefitFinder";
import ListingRequest from "@/components/pet-life/ListingRequest";
import { PetLifeNav } from "@/components/pet-life/PetLifeHub";
import { languageAlternates } from "@/lib/localization";
export const metadata={title:"반려동물 혜택·지원사업 찾기",description:"지역별 지자체 지원사업, 신청 대상·기간·준비서류와 공식 공고를 확인하세요.",alternates:languageAlternates("/pet-life/benefits","/ko/pet-life/benefits")};
export default function Page(){return <><PetLifeNav language="ko" current="benefits"/><BenefitFinder language="ko"/><ListingRequest language="ko" category="반려동물 혜택·지원사업 찾기"/></>}
