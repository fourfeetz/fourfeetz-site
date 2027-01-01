import { PetLifeNav } from "@/components/pet-life/PetLifeHub";
import BenefitFinder from "@/components/pet-life/BenefitFinder";
import { englishLanguageAlternates } from "@/lib/localization";
export const metadata={title:"Pet Benefits Finder",description:"Find local pet support programs in Korea, eligibility, application windows and official notices.",alternates:englishLanguageAlternates("/pet-life/benefits","/ko/pet-life/benefits")};
export default function Page(){return <><PetLifeNav language="en" current="benefits"/><BenefitFinder language="en"/></>;}
