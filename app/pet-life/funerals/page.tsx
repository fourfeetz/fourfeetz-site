import FuneralFinder from "@/components/pet-life/FuneralFinder";
import ListingRequest from "@/components/pet-life/ListingRequest";
import { PetLifeNav } from "@/components/pet-life/PetLifeHub";
import NearbyMapSearch from "@/components/pet-life/NearbyMapSearch";
import { englishLanguageAlternates } from "@/lib/localization";
export const metadata={title:"Pet Funeral & Cremation",description:"Find pet funeral and cremation services, compare published rates, transport and memorial options, and check licensing.",alternates:englishLanguageAlternates("/pet-life/funerals","/ko/pet-life/funerals")};
export default function Page(){return <><PetLifeNav language="en" current="funerals"/><NearbyMapSearch language="en" category="funeral"/><FuneralFinder language="en"/><ListingRequest language="en" category="Pet Funeral & Cremation"/></>}
