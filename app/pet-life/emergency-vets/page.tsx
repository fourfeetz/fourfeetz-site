import { RegionalVetLinks } from "@/components/pet-life/RegionalVetGuide";
import EmergencyVets from "@/components/pet-life/EmergencyVets";
import ListingRequest from "@/components/pet-life/ListingRequest";
import { PetLifeNav } from "@/components/pet-life/PetLifeHub";
import { englishLanguageAlternates } from "@/lib/localization";
export const metadata={title:"Emergency & Weekend Vets",description:"Find emergency, night and weekend veterinary care, Korean hospital contacts and worldwide map searches.",alternates:englishLanguageAlternates("/pet-life/emergency-vets","/ko/pet-life/emergency-vets")};
export default function Page(){return <><PetLifeNav language="en" current="emergency-vets"/><EmergencyVets language="en"/><RegionalVetLinks language="en"/><ListingRequest language="en" category="Emergency & Weekend Vets"/></>}
