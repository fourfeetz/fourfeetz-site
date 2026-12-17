import Link from "next/link";

const exercises: Record<string, [string, string]> = {
  "why-ai-video-production-fails": [
    "Find the first moment your shot goes wrong",
    "Pause on the first frame. If the puppy already looks different, change the reference image. If the face changes only when the puppy turns, keep the reference and try a smaller head turn with a fixed camera.",
  ],
  "google-flow-complete-guide": [
    "Try a two-shot sequence in Google Flow",
    "Start with a photo of a puppy sitting by a door. In shot one, the puppy raises one ear. In shot two, it looks toward the handle. Cut between the shots and check that the handle stays on the same side of the frame.",
  ],
  "luma-ray-3-2-production-control": [
    "Plan a keyframe test with one pet photo",
    "Choose two poses for the same cat, first looking ahead and then toward a window. Keep the paws and window frame in the same positions. Check the middle frames for sliding paws before judging the final pose.",
  ],
  "common-ai-video-generation-failures": [
    "Spot a sliding paw before you regenerate",
    "Pick a floorboard seam beside the planted paw. Step through the clip. If the seam and paw move together, check the camera motion. If the paw slides across the seam while bearing weight, retry with a smaller step.",
  ],
};

export default function PetVideoExercise({ slug }: { slug: string }) {
  const exercise = exercises[slug];
  if (!exercise) return null;
  return (
    <aside className="mx-auto my-10 max-w-3xl rounded-3xl border border-[#eadfce] bg-[#fbf7f0] p-6 text-[#2b2119]">
      <h2 className="text-xl font-bold">{exercise[0]}</h2>
      <p className="my-4 leading-7">{exercise[1]}</p>
      <Link className="font-bold text-[#70452b] underline underline-offset-4" href="/store/free-pet-video-prompt">
        Get the free AI pet video PDF with a starter prompt and checklist →
      </Link>
    </aside>
  );
}
