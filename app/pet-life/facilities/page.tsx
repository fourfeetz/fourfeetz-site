import FacilityFinder from "@/components/pet-life/FacilityFinder";
import ListingRequest from "@/components/pet-life/ListingRequest";
import { PetLifeNav } from "@/components/pet-life/PetLifeHub";
import NearbyMapSearch from "@/components/pet-life/NearbyMapSearch";
import { englishLanguageAlternates } from "@/lib/localization";
export const metadata={title:"Pet Facilities & Activities",description:"Find pet boarding, dog-friendly cafes, play areas and training, compare published facilities and conditions, and search worldwide maps.",alternates:englishLanguageAlternates("/pet-life/facilities","/ko/pet-life/facilities")};
export default function Page(){return <><PetLifeNav language="en" current="facilities"/><NearbyMapSearch language="en" category="facility"/><FacilityFinder language="en"/><ListingRequest language="en" category="Pet Facilities & Activities"/></>}
