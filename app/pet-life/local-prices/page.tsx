import { PetLifeNav } from "@/components/pet-life/PetLifeHub";
import PriceGuide from "@/components/pet-life/PriceGuide";
import { englishLanguageAlternates } from "@/lib/localization";
export const metadata={title:"Local Pet Service Prices",description:"Compare published grooming, boarding and daycare prices across selected Korean regions.",alternates:englishLanguageAlternates("/pet-life/local-prices","/ko/pet-life/local-prices")};
export default function Page(){return <><PetLifeNav language="en" current="local-prices"/><PriceGuide language="en"/></>;}
