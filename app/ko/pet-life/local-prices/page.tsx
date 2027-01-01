import PriceGuide from "@/components/pet-life/PriceGuide";
import ListingRequest from "@/components/pet-life/ListingRequest";
import { PetLifeNav } from "@/components/pet-life/PetLifeHub";
import { languageAlternates } from "@/lib/localization";
export const metadata={title:"우리 동네 반려동물 물가지도",description:"지역과 업종별 미용·호텔·유치원 공개 요금을 확인하고 예상 비용을 비교하세요.",alternates:languageAlternates("/pet-life/local-prices","/ko/pet-life/local-prices")};
export default function Page(){return <><PetLifeNav language="ko" current="local-prices"/><PriceGuide language="ko"/><ListingRequest language="ko" category="우리 동네 반려동물 물가지도"/></>}
