import BenefitFinder from "@/components/pet-life/BenefitFinder";
import ListingRequest from "@/components/pet-life/ListingRequest";
import { PetLifeNav } from "@/components/pet-life/PetLifeHub";
import { englishLanguageAlternates } from "@/lib/localization";
export const metadata={title:"Pet Benefits Finder",description:"Explore selected government and local pet benefits across South Korea, the US, UK, Canada, Australia and Japan. Compare eligibility, dates and official notices.",alternates:englishLanguageAlternates("/pet-life/benefits","/ko/pet-life/benefits")};
export default function Page(){return <><PetLifeNav language="en" current="benefits"/><BenefitFinder language="en"/><ListingRequest language="en" category="Pet Benefits Finder"/></>}
