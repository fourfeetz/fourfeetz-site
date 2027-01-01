import FacilityFinder from "@/components/pet-life/FacilityFinder";
import ListingRequest from "@/components/pet-life/ListingRequest";
import { PetLifeNav } from "@/components/pet-life/PetLifeHub";
import NearbyMapSearch from "@/components/pet-life/NearbyMapSearch";
import { languageAlternates } from "@/lib/localization";
export const metadata={title:"반려동물 시설 찾기",description:"호텔·돌봄·카페·훈련소 등 반려동물 시설의 지역, 수용 조건, 공개 가격, 시설 비교와 지도 검색.",alternates:languageAlternates("/pet-life/facilities","/ko/pet-life/facilities")};
export default function Page(){return <><PetLifeNav language="ko" current="facilities"/><NearbyMapSearch language="ko" category="facility"/><FacilityFinder language="ko"/><ListingRequest language="ko" category="반려동물 시설 찾기"/></>}
