import PadCostPage from "@/components/pet-tools/PadCostPage";
import {englishLanguageAlternates} from "@/lib/localization";
export const metadata={
  title:"Dog Training Pad Cost Calculator | FourFeetz",
  description:"Compare pet training pads by price per pad, shipping, discount, monthly use and pack purchases. Free comparison tool with worked example.",
  alternates:englishLanguageAlternates("/tools/pet-pad-cost-calculator","/ko/tools/pet-pad-cost-calculator"),
};
export default function Page(){return <PadCostPage language="en"/>}
