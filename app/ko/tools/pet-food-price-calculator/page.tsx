import PlanningPage, { planningMetadata } from "@/components/pet-tools/PlanningPage";
export const metadata = planningMetadata("food", "ko");
export default function Page(){return <PlanningPage kind="food" language="ko"/>;}
