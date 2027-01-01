import FuneralFinder from "@/components/pet-life/FuneralFinder";
import ListingRequest from "@/components/pet-life/ListingRequest";
import { PetLifeNav } from "@/components/pet-life/PetLifeHub";
import NearbyMapSearch from "@/components/pet-life/NearbyMapSearch";
import { languageAlternates } from "@/lib/localization";
export const metadata={title:"반려동물 장례식장 찾기",description:"반려동물 장례식장 지역별 연락처·장례비·개별화장·운구·추모서비스와 공식 인허가 확인을 비교하세요.",alternates:languageAlternates("/pet-life/funerals","/ko/pet-life/funerals")};
export default function Page(){return <><PetLifeNav language="ko" current="funerals"/><NearbyMapSearch language="ko" category="funeral"/><FuneralFinder language="ko"/><ListingRequest language="ko" category="반려동물 장례식장 찾기"/></>}
