import { Story, storyMeta, type StoryProps } from "@/components/PetMindStory";

export const dynamic = "force-dynamic";
export function generateMetadata(props: StoryProps) { return storyMeta(props, true); }
export default function Page(props: StoryProps) { return <Story props={props} ko={true} />; }
