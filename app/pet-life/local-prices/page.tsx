import PriceGuide from "@/components/pet-life/PriceGuide";
import ListingRequest from "@/components/pet-life/ListingRequest";
import { PetLifeNav } from "@/components/pet-life/PetLifeHub";
import { englishLanguageAlternates } from "@/lib/localization";
export const metadata={title:"Local Pet Service Prices",description:"Compare published grooming, boarding and daycare prices across selected Korean regions.",alternates:englishLanguageAlternates("/pet-life/local-prices","/ko/pet-life/local-prices")};
export default function Page(){return <><PetLifeNav language="en" current="local-prices"/><PriceGuide language="en"/><ListingRequest language="en" category="Local Pet Service Prices"/></>}
