import PetLifeHub from "@/components/pet-life/PetLifeHub";
import ListingRequest from "@/components/pet-life/ListingRequest";
import { languageAlternates } from "@/lib/localization";
export const metadata={title:"반려생활 정보센터",description:"응급동물병원·장례식장·반려시설 지도 검색과 지역별 혜택·서비스 요금·생애 체크리스트.",alternates:languageAlternates("/pet-life","/ko/pet-life")};
export default function Page(){return <><PetLifeHub language="ko"/><ListingRequest language="ko" category="반려생활 정보센터"/></>}
