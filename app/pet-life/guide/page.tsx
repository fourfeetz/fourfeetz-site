import PetLifeNavigator from "@/components/pet-life/PetLifeNavigator";
import { englishLanguageAlternates } from "@/lib/localization";
export const metadata={title:"One-minute Pet Life Guide",description:"Free personalized pet life planning: choose location, pet type, life stage and needs to find official benefits, facilities, budget tools and care checklists.",alternates:englishLanguageAlternates("/pet-life/guide","/ko/pet-life/guide")};
export default function Page(){return <PetLifeNavigator language="en"/>;}
