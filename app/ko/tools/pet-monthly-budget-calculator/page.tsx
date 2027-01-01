import PlanningPage, { planningMetadata } from "@/components/pet-tools/PlanningPage";
export const metadata = planningMetadata("budget", "ko");
export default function Page(){return <PlanningPage kind="budget" language="ko"/>;}
