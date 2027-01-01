import PlanningPage, { planningMetadata } from "@/components/pet-tools/PlanningPage";
export const metadata = planningMetadata("food", "en");
export default function Page(){return <PlanningPage kind="food" language="en"/>;}
