import PlanningPage, { planningMetadata } from "@/components/pet-tools/PlanningPage";
export const metadata = planningMetadata("budget", "en");
export default function Page(){return <PlanningPage kind="budget" language="en"/>;}
