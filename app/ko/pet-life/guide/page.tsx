import PetLifeNavigator from "@/components/pet-life/PetLifeNavigator";
import { languageAlternates } from "@/lib/localization";
export const metadata={title:"1분 반려생활 맞춤 안내",description:"지역과 반려동물 종류·생애 단계·필요한 도움을 선택하고 가까운 시설 찾기, 지원사업, 양육비 계산기와 돌봄 체크리스트를 무료로 확인하세요.",alternates:languageAlternates("/pet-life/guide","/ko/pet-life/guide")};
export default function Page(){return <PetLifeNavigator language="ko"/>;}
