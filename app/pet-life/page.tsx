import PetLifeHub from "@/components/pet-life/PetLifeHub";
import { englishLanguageAlternates } from "@/lib/localization";
export const metadata={title:"Pet Life Center | FourFeetz",description:"Find Korean pet benefits, local pet service rates, free tools and a life-stage checklist.",alternates:englishLanguageAlternates("/pet-life","/ko/pet-life")};
export default function Page(){return <PetLifeHub language="en"/>;}
