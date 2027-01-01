import { PetLifeNav } from "@/components/pet-life/PetLifeHub";
import LifeChecklist from "@/components/pet-life/LifeChecklist";
import { englishLanguageAlternates } from "@/lib/localization";
export const metadata={title:"Pet Life-stage Checklist",description:"Keep a practical checklist from adoption and everyday care through senior years and remembrance.",alternates:englishLanguageAlternates("/pet-life/life-checklist","/ko/pet-life/life-checklist")};
export default function Page(){return <><PetLifeNav language="en" current="life-checklist"/><LifeChecklist language="en"/></>;}
