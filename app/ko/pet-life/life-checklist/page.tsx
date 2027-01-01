import LifeChecklist from "@/components/pet-life/LifeChecklist";
import ListingRequest from "@/components/pet-life/ListingRequest";
import { PetLifeNav } from "@/components/pet-life/PetLifeHub";
import { languageAlternates } from "@/lib/localization";
export const metadata={title:"반려동물 생애 준비센터",description:"입양 준비부터 일상 돌봄, 노령기와 추모까지 단계별로 할 일을 확인하고 저장하세요.",alternates:languageAlternates("/pet-life/life-checklist","/ko/pet-life/life-checklist")};
export default function Page(){return <><PetLifeNav language="ko" current="life-checklist"/><LifeChecklist language="ko"/><ListingRequest language="ko" category="반려동물 생애 준비센터"/></>}
