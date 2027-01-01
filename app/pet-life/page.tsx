import PetLifeHub from "@/components/pet-life/PetLifeHub";
import ListingRequest from "@/components/pet-life/ListingRequest";
import { englishLanguageAlternates } from "@/lib/localization";
export const metadata={title:"Pet Life Center",description:"Find nearby pet facilities around the world on maps; explore Korean vet, funeral, boarding, support programs, prices and checklists.",alternates:englishLanguageAlternates("/pet-life","/ko/pet-life")};
export default function Page(){return <><PetLifeHub language="en"/><ListingRequest language="en" category="Pet Life Center"/></>}
