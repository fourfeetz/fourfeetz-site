import PetLifeHub from "@/components/pet-life/PetLifeHub";
import { languageAlternates } from "@/lib/localization";
export const metadata={title:"반려생활 정보센터 | FourFeetz",description:"반려동물 혜택, 지역별 미용·호텔·유치원 비용, 생애 준비 체크리스트와 무료 도구를 확인하세요.",alternates:languageAlternates("/pet-life","/ko/pet-life")};
export default function Page(){return <PetLifeHub language="ko"/>;}
