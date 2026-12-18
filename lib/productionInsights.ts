import type { Metadata } from "next";


export type ProductionInsightSlug =
  | "google-flow-complete-guide"
  | "runway-gen45-review"
  | "kling-ai-complete-review"
  | "flux-image-guide"
  | "ai-lighting-guide"
  | "camera-movement-guide"
  | "ai-thumbnail-design-guide"
  | "ai-storyboarding-guide"
  | "character-consistency-guide"
  | "best-ai-music-tools"
  | "repeatable-ai-video-workflow"
  | "image-to-video-prompts"
  | "reframing-16-9-guide";

export type ProductionInsightTable = { title: string; headers: string[]; rows: string[][] };
type Iso8601TimeZone = "Z" | `${"+" | "-"}${number}:${number}`;
export type VideoUploadDate = `${number}-${number}-${number}T${number}:${number}:${number}${Iso8601TimeZone}`;
export type ProductionInsightSection = {
  id: string;
  title: string;
  paragraphs: string[];
  links?: { text: string; href: string }[];
  bullets?: string[];
  steps?: string[];
  note?: string;
  prompt?: string;
  table?: ProductionInsightTable;
  visual?: "pipeline" | "camera" | "consistency" | "timeline";
  videos?: {
    src: string;
    poster: string;
    title: string;
    caption: string;
    presentation?: "portrait";
  }[];
  audio?: {
    src: string;
    title: string;
    description: string;
  };
  images?: {
    src: string;
    alt: string;
    caption: string;
    position?: string;
    fit?: "cover" | "contain";
    aspect?: "standard" | "landscape" | "video";
    presentation?: "portrait" | "landscape";
  }[];
};
export type ProductionInsight = {
  slug: string;
  title: string;
  seoTitle?: string;
  shortTitle: string;
  description: string;
  eyebrow: string;
  hero: string;
  heroAlt?: string;
  heroCaption?: string;
  heroFit?: "cover" | "contain";
  heroPosition?: string;
  published: string;
  updated: string;
  readTime: string;
  verdict: string;
  category: string;
  tags: string[];
  keywords: string[];
  tools: string[];
  characters: string[];
  recordBasis?: string;
  leadVideo?: {
    src: string;
    poster: string;
    title: string;
    intro: string;
    caption: string;
    presentation?: "portrait";
  };
  secondaryCta?: {
    href: string;
    description: string;
    label: string;
    coupon: string;
    disclosure: string;
  };
  serviceCta?: {
    href: string;
    title?: string;
    description?: string;
    label?: string;
    protofaceAffiliate?: boolean;
  };
  featuredVideo?: {
    name: string;
    description: string;
    thumbnailUrl: string;
    contentUrl: string;
    duration: string;
    uploadDate: VideoUploadDate;
  };
  sections: ProductionInsightSection[];
  faqs: { question: string; answer: string }[];
  related?: { label: string; title: string; href: string }[];
};

type GuideSeed = {
  slug: ProductionInsightSlug;
  hero: string;
  heroAlt?: string;
  heroCaption?: string;
  heroFit?: "cover" | "contain";
  heroPosition?: string;
  characters: string[];
  haruFrame: string;
  characterReference: string;
  reviewScope: string;
  budgetNote: string;
  recommendedSettings: string[];
  resolution: string;
  title: string;
  shortTitle: string;
  description: string;
  category: string;
  tags: string[];
  keywords: string[];
  tools: string[];
  topic: string;
  productionGoal: string;
  hardProblem: string;
  anchor: string;
  method: string;
  failure: string;
  promptExample: string;
  comparison: string[][];
  updated?: string;
  readTime?: string;
  featureSections?: ProductionInsightSection[];
};

const fieldNotes: Record<ProductionInsightSlug, [string, string, string, string, string, string, string]> = {
  "google-flow-complete-guide": [
    "Plan the cut before asking for motion",
    "A bell rings beyond the frame. HARU looks up. The next shot has to tell us what he heard. Three beautiful shots of the puppy looking up would leave the same question unanswered.",
    "Cut a still of HARU looking right against a view of the empty path. Time the bell just before the cut. Replace only the first still with motion and watch the edit muted. If the path feels unrelated, adjust the direction of the gaze before extending the clip.",
    "Which frame should start the extension?",
    "Choose the last frame with a clear eye line and steady collar. Cut back a few frames if the muzzle has started to change. A longer take adds little if it passes that change to the next shot.",
    "A three-cut listening exercise",
    "Try a six-second edit. Give the wide view two seconds, the ear movement one second and the empty path three seconds. Now move one second from the empty path to the ear movement. Which version leaves you waiting for someone to appear? Keep the timing that supports the next shot in your story."
  ],
  "runway-gen45-review": [
    "Separate HUGO’s step from the camera move",
    "When the camera tracks alongside HUGO, the calf can appear to walk even while the hooves slide. A strip of floor tape gives the editor a fixed reference in the set.",
    "Begin with a locked view. Mark the moment a front hoof lands and follow the distance between that hoof and the tape until lift-off. Repeat with a lateral track. A moving background is expected, but a planted hoof should stay beside its mark.",
    "What if the locked shot works and the tracking shot slips?",
    "Use the locked take for the landing. Begin the track after the weight settles or cut to a closer view of HUGO’s reaction. Keep the lighting unchanged so that the cut feels continuous.",
    "A floor-mark test for the editor",
    "Draw a line on a transparent overlay through two visible corners of the tape. Align it to the same corners in the next frame. If HUGO’s near hoof now falls outside its original footprint before the knee bends, save that pair of frames as your rejection example. This makes the next prompt revision much easier to explain."
  ],
  "kling-ai-complete-review": [
    "Check the middle of LUNA’s head turn",
    "Two matching endpoint images can conceal a bad turn. LUNA may face the light in the final frame even though an ear disappears halfway through the movement.",
    "Put the start, midpoint and finish side by side. Trace the near ear down to the cheek. If the outline breaks only in the middle, try a smaller turn with the body held still. If the first frame already has the wrong ear shape, correct the source pose first.",
    "When is a cut cheaper than another continuation?",
    "If both poses read clearly and the missing movement carries no story information, cut away to the light cue. Return to LUNA in the second pose and listen for a natural pause.",
    "Find a usable exit frame",
    "Advance from the start until LUNA’s cheek first changes shape. Back up to the last intact silhouette. Try cutting there, during the turn, and then one beat earlier while she is still. The first cut suggests she has noticed the light. The earlier cut lets the viewer discover it first."
  ],
  "flux-image-guide": [
    "Choose a first frame that leaves room to move",
    "A close portrait can hide the very paw that needs to take the first step. Before animating a still, decide which joint or facial detail the viewer needs to follow.",
    "Make two crops from the same source. In the wider version leave one paw length of ground ahead of the subject. Sketch the final foot position over both crops. Reject a crop if the paw would exit the frame before landing.",
    "Should I sharpen fur before animation?",
    "Check the silhouette at delivery size first. If an ear merges with the background, change the background brightness locally. Sharpening the whole coat can give moving hair a brittle edge.",
    "A second use for the rejected crop",
    "Keep the tight portrait as a reaction insert. For example, on a forest path, use the wider source for a step over a twig and the close crop for the pause after a snap. Check that the visible ear faces the same direction on both sides of the cut before paying to animate either one."
  ],
  "ai-lighting-guide": [
    "Keep the window on the same side",
    "A cut can feel like a jump in time when the bright cheek changes sides. Use a window reflection in the eye and the shadow under the chin to map the light.",
    "Draw a small arrow toward the window on each shot. Compare the direction of the nose shadow, then the brightness of the white fur. Adjust exposure only after the shadow directions agree.",
    "How can I tell whether a shot is too warm?",
    "Compare a neutral object that appears in both frames, such as a white cushion. If it changes color while the fur stays similar, check the room light before grading the animal.",
    "An exposure check with a white coat",
    "Turn a copy of the shot grayscale. Look at the brightest cheek beside the window. If the cheek and curtain merge, reduce the light hitting the fur or move the subject away from the curtain in the reference image. Restore color and check that the room still feels like the same time of day."
  ],
  "camera-movement-guide": [
    "Give a push-in a stopping point",
    "A puppy hearing a sound already gives the viewer a reason to look. A camera move that continues through the reaction can push the ears out of frame just as they become important.",
    "Try one version with a fixed camera and a second with a slow push that ends before the ears lift. Compare the distance between the ear tips and the upper edge at the loudest sound. Keep the wider take if it preserves the gesture.",
    "Is the camera moving or is the puppy growing?",
    "Watch the nearest chair leg. A push changes the size and spacing of nearby objects too. If the chair stays fixed while only the animal expands, shorten the action or regenerate with a locked view.",
    "A practical camera cue sheet",
    "Mark three points on a timeline. Start on a relaxed pose. Begin the push as a sound enters. Stop when the ears first react. Try cutting the sound a little earlier while keeping the image fixed. If that produces the same emphasis, you can use the quieter shot and save the moving version for a later reveal."
  ],
  "ai-thumbnail-design-guide": [
    "Test the thumbnail at phone size",
    "A large preview can make three details look equally readable. In a narrow feed, a paw, a toy and a face may merge into one patch of color.",
    "Shrink two candidates to 160 pixels wide. Cover the title and describe each image in five words. For a puppy watching a paper butterfly, keep the frame where a strip of floor separates the nose from the wings.",
    "Where should the headline go?",
    "Trace the line from the eyes to the object. Place the words outside that line and preview the lower corner with a duration badge over it. Leave the title off if it hides the reason for the look.",
    "A two-cover comparison",
    "Make one cover with the butterfly low in the frame and one with it close to the eye line. Show each briefly to someone who has never seen the clip. Ask what the animal is looking at. A response of “a cute cat” tells you the cat reads but the second subject still needs work."
  ],
  "ai-storyboarding-guide": [
    "Give HARU and PORI different jobs in the storyboard",
    "If every panel shows two animals facing the camera, the audience has to guess who started the scene. A useful board makes the change in attention visible.",
    "Draw three boxes. In the first PORI notices a sound. In the second HARU follows PORI’s gaze. In the third the viewer sees the source. Shuffle the middle two panels and compare whether the scene now plays as surprise or anticipation.",
    "Can I remove a panel?",
    "Read only the first and last drawings. If the audience still understands why HARU moved, use the middle panel as optional coverage and spend the next generation on the reveal.",
    "A paper edit before rendering",
    "Use a phone to record yourself tapping each drawing in sequence while the bell plays. Leave a beat after PORI reacts. Play it back silently. If both animals appear to react at once, lengthen the first drawing before adding any new frames. The timing problem is cheaper to solve on paper."
  ],
  "character-consistency-guide": [
    "Recognize HARU from across the room",
    "A convincing close-up can distract from a body that has aged between shots. The distance from ear tip to shoulder is often easier to compare than individual hairs.",
    "Scale two frames until the nose and eyes line up. Cover the face and compare the shoulders, tail and collar width. Repeat with a profile reference when the angle changes. A frontal image alone gives little evidence about muzzle length.",
    "Which mismatch deserves a new generation?",
    "Watch the cut at normal speed. A jump from short puppy legs to adult proportions changes the character immediately. A few moving hairs can usually stay if the outline holds.",
    "Build a reference pair for the next shoot",
    "Save one neutral full-body frame and one three-quarter portrait under the same character name. Add a note for collar width and the height of the ears against the head. Keep sunset shots in a separate lighting folder so orange highlights do not become part of HARU’s coat color in the next morning scene."
  ],
  "best-ai-music-tools": [
    "Audition music underneath a quiet scene",
    "For a sleeping puppy, a bright piano attack can sound like a cue to wake up. Listening to the music alone hides that conflict.",
    "Loop a stretch containing a breath, a pause and a small ear flick. Match the apparent loudness of two tracks. Mark the first moment you expect the puppy to move, then mute the track. If the expectation disappears, try shifting the accent past the flick.",
    "How do I test the loop seam?",
    "Put three copies end to end and listen with the screen turned away. A repeated intake of breath or cut-off reverb gives away the join. Move the edit to a quieter sustained note.",
    "Test a track on a phone speaker",
    "Turn down the volume until the room tone is barely audible. Listen again to the first musical phrase. If only a high bell survives, it may dominate a quiet phone playback even if the studio mix sounds balanced. Write down the offending time and try an instrumental stem without that note."
  ],
  "repeatable-ai-video-workflow": [
    "Keep a record that lets you undo a bad revision",
    "In Lulu’s waiting scene the narration ran longer than the picture. Speeding up the voice changed its character. The useful revision was to give the picture more time while keeping the original reading.",
    "Save separate cuts for the original voice and the faster test. Mark the final word and the last usable frame. Fill the gap with a change in posture, from sitting at the door to lying beside it. Listen once without the picture before choosing the cut.",
    "What should go in the edit log?",
    "Write down the source take, the single change and the moment that improved or got worse. For Lulu, the deciding detail was the sound of the final sentence at its original pace.",
    "A revision entry for the waiting scene",
    "Picture A ends while the narrator is still speaking. Picture B holds the seated pose, then cuts to Lulu lying at the door. Compare both against the same uncompressed voice take. Save the edit where the last image still has time to settle after the word “waiting.” A second editor can now reproduce the decision."
  ],
  "image-to-video-prompts": [
    "Ask for one visible change in the source photo",
    "A photo already fixes the room, the coat and the light. Asking for a head turn, a walk and a camera orbit at once makes it hard to tell why the face changed.",
    "Start with HARU looking toward a sound while LUNA holds still. Compare the first and last positions of the collar. Only after the turn reads cleanly should you try adding the slow camera move in the example below.",
    "What if both animals turn at once?",
    "Give the motion to one named subject and describe the other animal’s resting pose. If both still move, isolate the reaction in a closer shot and return to the shared frame afterward.",
    "Write the shortest useful motion cue",
    "Try “HARU turns his head toward the doorway. LUNA stays curled up. Hold the final pose.” Review the result before adding a camera instruction. If LUNA rises, revise her resting pose in the reference image. If the entire room rotates, specify a fixed camera on the next attempt."
  ],
  "reframing-16-9-guide": [
    "Preserve the reason for the look in a vertical crop",
    "Centering HARU can remove the object he is watching. At full height a 1920 × 1080 frame leaves roughly 608 source pixels of width for a 9:16 crop. A distant toy can easily fall outside that strip.",
    "Set vertical guides over the wide master. Mark the nose and toy at the start and end of the action. If both cannot fit, cut from a close reaction to a separate view of the toy. Preview with captions visible and check the paws near the bottom.",
    "When should I animate the crop?",
    "Move the crop when the gaze shifts and stop it before the subject settles. If the crop must reverse direction twice during a single glance, a separate insert usually reads more clearly.",
    "Work out the crop in pixels",
    "For a 1080-pixel-high source, multiply 1080 by 9 and divide by 16 to get 607.5. A centered crop spans roughly x=656 to x=1264. If the puppy’s eye is at x=780 and the butterfly is at x=1480, the 700-pixel gap exceeds the available width even before allowing space around the subjects. Plan two shots."
  ]
};

const editNotes: Partial<Record<ProductionInsightSlug, { id: string; title: string; paragraphs: string[] }>> = {
  "runway-gen45-review": {
    id: "milo-approach",
    title: "Why MILO seemed to grow on the way to the bowl",
    paragraphs: [
      "In a separate FourFeetz feeding scene, we wanted the animals to run in from a distance. We supplied a wide opening image, yet the generated action began close to the bowls. In another attempt the animals seemed to grow as they approached. Those two failures called for different decisions. The first lost the run-up. The second made it hard to believe we were watching the same young animals.",
      "Try this check on a Runway take before changing the camera prompt. Freeze the opening frame and count how many strides could fit between the animal and the bowl. If the nose is already over the rim, even a flawless walk cycle cannot tell the story of hearing a meal arrive from across the room.",
      "For the growth problem, wait until the front feet reach the bowl. Compare the shoulder height with the rim at that depth. Comparing the animal at the back wall with a bowl in the foreground will exaggerate the change. Then cover the background and watch the muzzle and ears. A longer snout or suddenly smaller ears can make a puppy look older even at the right height.",
      "We moved away from the full run-in. A useful alternative edit is to show the ears lifting at the sound of the bowl, then cut to the first bite. Keep the bowl sound across the cut. Play it muted once to check whether the direction of the glance still leads to the food."
    ],
  },
  "kling-ai-complete-review": {
    id: "oli-backstroke",
    title: "OLI’s backstroke and the risk of extending a bad frame",
    paragraphs: [
      "In our river short, OLI’s swimming legs looked awkward. The water and the face were convincing enough to distract us from the kick. When planning the extension we chose to keep the backstroke pose and let the camera pull farther away. That gave the ending a sense of distance without asking the otter to turn over or start a new stroke.",
      "Here is how to apply that decision to a Kling continuation. Watch one foot from the moment it breaks the surface until it disappears. Pause just before it comes back. Can you tell which side of the body it belongs to? If the two feet swap places while submerged, a clean final pose can hide a distracting jump during playback.",
      "For a comparison, save the last clean frame and make two short versions from it. In the first, hold the camera still and continue the kick. In the second, preserve the resting pose and widen the view. Keep the direction of the current identical. Check where the ripples meet the cheek across the join before deciding which version to keep.",
      "A pullback can still fail. If OLI shrinks while the nearby ripples stay the same size, the otter appears to deflate. Look for a wider stretch of river entering the frame. If the only change is the size of the animal, end on the earlier close view."
    ],
  },
  "best-ai-music-tools": {
    id: "lulu-voice",
    title: "What Lulu’s closing line taught us about timing a score",
    paragraphs: [
      "For Pet Mind episode four, we tried speeding up the narration to fit the picture. The voice sounded different, and the final thought about how long a short absence can feel lost its natural pause. Our revised plan gave the picture more time. We chose a rear view of Lulu sitting and a second shot curled up beside the door to replace two views over the dog’s nose.",
      "That choice changes how we would audition music for a quiet HARU scene too. A chord that lands on the last word can sound satisfying in isolation. Under a waiting dog it can suggest that someone has already come home. Listen to the scene once with room sound alone and write down when you expect the door to open.",
      "For a practical comparison, try a sparse instrumental from Suno and a second cue from your own library. Match their perceived volume beneath the same voice recording. Leave the first breath audible. Cut each track at the end of the sentence, then try letting it continue through the next breath. Mark the exact syllable where a piano note draws attention away from the voice.",
      "If lowering the whole cue makes it disappear before the line becomes clear, try removing the melody for that phrase. With a stereo mix, look for a quieter bar you can repeat under the sentence. With separate instrument tracks, mute just the lead. Choose the version you can adjust again when the English reading ends at a different moment."
    ],
  },
};

function makeGuide(seed: GuideSeed): ProductionInsight {
  const [heading, opening, exercise, question, answer, test, example] = fieldNotes[seed.slug];
  const editNote = editNotes[seed.slug];
  const articleType = "FourFeetz Studios · Production Notes";
  return {
      slug: seed.slug,
      title: seed.title,
      shortTitle: seed.shortTitle,
      description: seed.description,
      eyebrow: articleType,
      hero: seed.hero,
      heroAlt: seed.heroAlt ?? `${seed.characters.join(" and ")} image for ${seed.shortTitle}`,
      heroCaption: seed.heroCaption,
      heroFit: seed.heroFit,
      heroPosition: seed.heroPosition,
      published: "2026-07-19",
      updated: "2026-12-18",
      readTime: seed.featureSections?.length ? "7 min read" : editNote ? "3 min read" : "2 min read",
      verdict: opening,
      category: seed.category,
      tags: seed.tags,
      keywords: seed.keywords,
      tools: seed.tools,
      characters: seed.characters,
      sections: [
        {
          id: "question", title: heading, paragraphs: [exercise],
          images: [{src: seed.characterReference, alt: seed.characters[0] + " reference", caption: seed.characters[0] + " · FourFeetz Studios"}],
        },
        { id: "visible-evidence", title: test, paragraphs: [example] },
        ...(editNote ? [editNote] : []),
        ...(seed.featureSections ?? []),
        {
          id: "public-method", title: "Try the prompt and compare the options",
          paragraphs: [seed.recommendedSettings.join(" · ")],
          prompt: seed.promptExample,
          table: { title: seed.shortTitle, headers: ["Option", "Useful for", "Limit"], rows: seed.comparison },
        },
      ],
      faqs: [{ question, answer }],
      related: [
        { label: "Production workflow", title: "A Repeatable AI Video Workflow", href: "/insights/repeatable-ai-video-workflow" },
        { label: "Character review", title: "Character Consistency Guide", href: "/insights/character-consistency-guide" },
        { label: "Behind the scenes", title: "Lulu’s narration and the waiting scene", href: "/insights/pet-mind-lulu-narration" },
      ].filter(link => link.href !== "/insights/" + seed.slug),
  };
}

const seeds: GuideSeed[] = [
  {
    slug: "google-flow-complete-guide",
    hero: "/images/insights/production/google-flow-studio-haru.png",
    characters: ["HARU"],
    haruFrame: "/images/works/haru-first-journey/hero.png",
    characterReference: "/images/characters/haru/expression.png",
    reviewScope: "beat-sheet intent, shot cards, motion candidates, rough-edit continuity and final approval were reviewed as separate stages",
    budgetNote: "Generation was gated by shot approval, with finishing reserved for material that already passed the rough edit.",
    recommendedSettings: ["approved ingredient references", "one shot function per generation", "locked screen direction", "rough-edit test before finishing"],
    resolution: "returning to the shot card, removing simultaneous camera and subject changes, and rebuilding the sequence around one clean HARU action",
    title: "Google Flow Complete Guide: Directing HARU as a Multi-Shot Production",
    shortTitle: "Google Flow Guide for Consistent Multi-Shot AI Videos",
    description: "Plan a multi-shot pet video in Google Flow. Follow HARU from a reference image to a rough edit and check character details and screen direction at each cut.",
    category: "Workflow",
    tags: ["AI VIDEO", "WORKFLOW", "FILMMAKING", "PROMPTS", "BEHIND THE SCENES"],
    keywords: ["Google Flow", "Veo", "HARU", "AI filmmaking", "shot planning"],
    tools: ["Google Flow", "Editing tools", "Image tools"],
    topic: "reference-led multi-shot production in Google Flow",
    productionGoal: "separate HARU shots feel like one directed scene after they enter the edit",
    hardProblem: "keeping identity, screen direction, camera height and afternoon light coherent across independently generated shots",
    anchor: "the approved HARU reference, beat sheet, shot cards and neighboring frames in the rough edit",
    method: "build the sequence outside the generator, approve ingredients, request one shot function at a time and judge every result in the edit",
    failure: "a beautiful clip changed camera height, reversed screen direction and raised the scene energy before the story was ready",
    promptExample: "HARU pauses on the village road, facing screen right. Begin in a stable medium-wide frame at puppy eye level. One slow head turn toward a distant sound; camera remains locked. Late-afternoon key from camera left, quiet breathing, no new objects. Preserve the supplied identity reference.",
    comparison: [["Google Flow", "Scene development and shot families", "Continuity still requires editorial review"], ["Runway", "Fast camera and motion alternatives", "May require more handoff planning"], ["Kling", "Continuation and end-frame repair", "Best when the destination is already defined"]],
    updated: "2026-07-25",
    readTime: "23 min read",
    featureSections: [
      {
        id: "extend-video",
        title: "Extending a Video in Google Flow",
        paragraphs: [
          "Flow's Extend workflow is most useful when an approved clip reaches the right moment but needs more screen time or a new story beat. Instead of regenerating the opening, continue from a stable end frame so the next clip inherits the current subject, environment, light and camera relationship. Treat the extension as a new shot decision, not as free extra seconds.",
          "For the HUGO and HARU meadow sequence, the safest extension point was a frame with readable silhouettes, planted feet and no fast camera move. We described only the next action, kept the camera behavior modest and generated short alternatives. Each result was placed immediately after the source clip to check motion cadence, screen direction and whether the cut seam became visible.",
          "Extend can preserve useful context, but it does not lock every detail. Character age, anatomy, collar placement, background geography and light can drift as the generated duration grows. A clean first second can also hide a failure near the end, so review the full continuation frame by frame before approving another extension.",
        ],
        steps: [
          "Choose an approved source clip and inspect its final second for a stable pose, clear anatomy and usable composition.",
          "Set the next beat in one sentence: one subject action, one camera behavior and one intended end state.",
          "Extend in a short controlled pass; avoid introducing a new location, dramatic camera move and complex performance at the same time.",
          "Compare the seam at normal speed and frame by frame, checking identity, direction, velocity, lighting and background continuity.",
          "Place the candidate in the real vertical edit before extending again, then keep only the version that creates a usable next choice.",
        ],
        note: "Production rule — never build a long sequence by repeatedly extending an unchecked result. Every accepted continuation becomes the source evidence for the next pass, so a small error compounds quickly.",
      },
      {
        id: "extend-production-cautions",
        title: "Real Production Cautions Before You Extend",
        paragraphs: [
          "The main production risk is compounding drift. A slightly different face or body proportion may look harmless in one continuation, then become the new starting point and grow more obvious in the next. Return to the last approved source whenever identity or anatomy changes; do not ask a later extension to repair an unstable earlier one.",
          "Motion continuity needs the same attention as appearance. If the source ends during a step, head turn or camera push, the extension must respect direction and speed. Generating from a calm hold is usually more predictable than continuing from motion blur, crossed legs, occlusion or a whip pan. Preserve extra handles around the seam so the editor can trim through the cleanest transition.",
          "Budget by accepted seconds, not generated seconds. Extensions that pass identity review can still fail because they offer no cut point, repeat an action, change the landscape or move the light source. Save the source clip, extension prompt, model setting, date and rejection reason together so another attempt changes one known variable instead of restarting the search.",
        ],
        bullets: [
          "Lock the delivery ratio before generation; extending a 16:9 composition does not automatically make its action safe for a 9:16 crop.",
          "Avoid end frames with hidden faces, tangled legs, partial exits, motion blur or objects crossing the subject.",
          "Check collars, tags, coat texture, eye spacing and body age at the first, middle and final extension frames.",
          "Listen at the seam after picture approval; music and ambience can reveal a timing discontinuity that the eye misses.",
          "Keep the original and every approved extension as separate files. Assemble them non-destructively in the editor.",
          "Confirm current Flow controls, model availability, credits and output limits in the live interface before budgeting a production.",
        ],
        table: {
          title: "Extend failure diagnosis",
          headers: ["What you see", "Likely cause", "Production response"],
          rows: [
            ["Character changes after the seam", "Unstable end frame or compounded identity drift", "Return to the last approved clip and choose a clearer extension point"],
            ["Movement jumps or repeats", "The next beat conflicts with the source velocity", "Simplify the action and preserve direction and pace"],
            ["Background or light shifts", "Too much new scene information requested", "Lock location and light; introduce one change only"],
            ["Clip looks smooth but cannot cut", "No planned end state or editorial handle", "Define the destination frame before generating again"],
          ],
        },
      },
    ],
  },
  {
    slug: "runway-gen45-review",
    hero: "/images/insights/production/runway-gen45-set-hugo.png",
    characters: ["HUGO"],
    haruFrame: "/images/shorts/haru/short-001.jpg",
    characterReference: "/images/characters/hugo/portrait.png",
    reviewScope: "body motion, character identity, a camera alternate and the edit decision were assessed in separate passes",
    budgetNote: "Short candidates were reviewed before any hero treatment; current Runway credits and plan limits must be checked live.",
    recommendedSettings: ["strong first frame", "one body action", "one camera move", "short test duration before hero pass"],
    resolution: "simplifying HUGO's performance to one measured step, removing the orbit and approving identity before increasing motion",
    title: "Runway Gen-4.5 Camera Test with HUGO",
    shortTitle: "Runway Gen-4.5 Review",
    description: "A FourFeetz studio review of Runway Gen-4.5 based on HUGO motion, camera, lighting and editability tests.",
    category: "AI Video",
    tags: ["AI VIDEO", "TOOLS", "FILMMAKING", "WORKFLOW", "CHARACTERS"],
    keywords: ["Runway Gen-4.5", "HUGO", "camera test", "AI video", "motion"],
    tools: ["Runway", "Editing tools", "Image tools"],
    topic: "controlled motion and camera testing in Runway Gen-4.5",
    productionGoal: "HUGO's movement stays physically readable and the camera move creates a usable editorial choice",
    hardProblem: "moving a compact calf through frame without age drift, unstable legs or a camera move that overwhelms the performance",
    anchor: "the approved HUGO portrait, taped performance mark, start/end framing and neighboring edit beat",
    method: "test body mechanics in a locked frame, approve identity, then add one modest camera action in a separate pass",
    failure: "a combined walk, turn and orbit produced soft facial geometry, extra leg motion and no stable edit handle",
    promptExample: "HUGO takes one careful step from the taped mark and settles. Low calf-eye camera, slow lateral track only, stable lens behavior, soft key from camera left, preserve cream coat texture and compact calf proportions. Begin and end gently.",
    comparison: [["Locked-frame test", "Body mechanics and identity", "Less cinematic by itself"], ["Slow lateral track", "Walking coverage", "Scale drift if speed is vague"], ["Manual edit or crop", "Timing repair", "Cannot fix broken anatomy"]],
  },
  {
    slug: "kling-ai-complete-review",
    hero: "/images/insights/production/kling-ai-storyboard-luna.png",
    characters: ["LUNA"],
    haruFrame: "/images/shorts/haru/short-002.jpg",
    characterReference: "/images/characters/luna/portrait.png",
    reviewScope: "the handoff frame, continuation, planned end frame and edit-only alternative were reviewed against the same storyboard destination",
    budgetNote: "Only the failing layer was retested; model, duration and output choices can change live credit use.",
    recommendedSettings: ["clean handoff frame", "defined visual destination", "one repair target", "frame-by-frame final-second review"],
    resolution: "selecting an earlier clean handoff, holding LUNA's body stable and asking only for the head turn needed by the storyboard",
    title: "Kling AI Complete Review: LUNA, End Frames and Targeted Animation Repair",
    shortTitle: "Kling AI Complete Review",
    description: "A FourFeetz review of Kling AI continuation and repair work, documented through LUNA storyboard and animation tests.",
    category: "AI Video",
    tags: ["AI VIDEO", "TOOLS", "WORKFLOW", "CHARACTERS", "BEHIND THE SCENES"],
    keywords: ["Kling AI", "LUNA", "End Frame", "Continue", "video repair"],
    tools: ["Kling", "Editing tools", "Image tools"],
    topic: "continuation, end-frame control and targeted animation repair in Kling AI",
    productionGoal: "LUNA reaches a planned final pose that connects cleanly to the next storyboard frame",
    hardProblem: "extending a useful performance without magnifying small face, paw or collar errors in the handoff frame",
    anchor: "the approved LUNA portrait, storyboard destination, clean handoff frame and next edit composition",
    method: "diagnose the first failing layer, choose the cleanest handoff rather than the longest clip and repair only one problem per pass",
    failure: "continuing from the final available frame preserved duration but amplified a soft muzzle, shifting collar and unstable paw contact",
    promptExample: "Starting from the supplied LUNA frame, LUNA holds the body position and turns only the head toward the storyboard light cue. Camera locked, natural breathing, stable collar and white chest, soft desk-lamp key. Finish in the supplied end composition without adding objects.",
    comparison: [["Continue", "Clean handoff into a next beat", "Amplifies defects in the source frame"], ["End Frame", "Planned destination and transition", "Middle motion still needs review"], ["Edit-only repair", "Timing and removal of unstable tails", "Cannot create missing action"]],
  },
  { slug: "flux-image-guide", hero: "/images/characters/ruru/portrait.png", characters: ["RURU"], haruFrame: "/images/works/haru-first-journey/gallery/window-scene.png", characterReference: "/images/characters/ruru/expression.png", reviewScope: "identity references, composition candidates and the approved still family were reviewed before surface finishing", budgetNote: "Image candidates were kept at review quality until identity and composition passed; live plan terms must be checked before use.", recommendedSettings: ["16:9 delivery frame","one locked identity reference","a small comparison sheet","upscale only after approval"], resolution: "returning to the approved RURU silhouette, brown collar, and gold name tag, removing decorative variables and rebuilding composition before surface finish", title: "Flux Image Guide: Building Production-Ready HARU Frames", shortTitle: "Flux Image Guide", description: "A FourFeetz field guide to using Flux-style image generation for character references, cinematic frames and controlled HARU production tests.", category: "Images", tags: ["IMAGES", "TOOLS", "PROMPTS", "CHARACTERS", "DESIGN"], keywords: ["Flux", "AI images", "reference images", "HARU"], tools: ["Flux", "Image tools"], topic: "reference-led AI image generation", productionGoal: "a still can enter the HARU reference library without creating identity conflicts", hardProblem: "moving from an attractive isolated image to a repeatable, production-ready character frame", anchor: "the neutral HARU identity portrait and the intended delivery crop", method: "lock identity evidence first, test composition second and add cinematic finish only after both pass", failure: "surface detail improves while silhouette, age or facial geometry quietly changes", promptExample: "A small cream-colored puppy waits beside a canvas field bag in a quiet wooden studio. Medium framing at puppy eye level. Soft window light from camera left, preserved pale-fur detail, simple background shapes, calm attentive expression. Keep the approved collar and compact puppy proportions stable.", comparison: [["Flux-style generation", "Reference and image families", "Identity averaging"], ["Dedicated character image model", "Fast controlled variations", "Style lock-in"], ["Manual compositing", "Precise layout repair", "More finishing time"]] },
  { slug: "ai-lighting-guide", hero: "/images/insights/production/ai-lighting-test-milo.png", characters: ["MILO"], haruFrame: "/images/works/haru-first-journey/gallery/sunset.png", characterReference: "/images/characters/milo/expression.png", reviewScope: "key-light direction, pale-coat detail and adjacent-shot color were reviewed together before grading", budgetNote: "Lighting candidates were compared before grading, while tool credits still vary by model and output choice.", recommendedSettings: ["one physical key direction","protected pale-skin highlights","locked white-balance note","adjacent-shot review before grade"], resolution: "locking the key to camera left, lowering highlight exposure and matching color temperature before any creative grade", title: "AI Lighting Guide: Keeping HARU Cinematic and Consistent", shortTitle: "AI Lighting Guide", description: "Practical lighting direction for AI images and video, based on FourFeetz tests with HARU's pale coat and warm cinematic environments.", category: "Filmmaking", tags: ["AI VIDEO", "IMAGES", "DESIGN", "FILMMAKING", "PROMPTS"], keywords: ["AI lighting", "cinematic lighting", "pale fur", "HARU"], tools: ["Google Flow", "Runway", "Image tools"], topic: "AI lighting direction", productionGoal: "light supports the scene while HARU's pale coat retains texture, shape and emotional readability", hardProblem: "keeping key direction and coat color consistent across shots created by different systems", anchor: "the scene lighting diagram, key-light direction and approved HARU coat tone", method: "define one physical light source, protect exposure on pale fur and match adjacent shots before grading", failure: "warmth becomes yellow fur, highlights clip or the key light jumps sides between cuts", promptExample: "HARU rests near a cabin window at late afternoon. One soft directional key enters from camera left; the background stays slightly darker than the face. Preserve texture in cream fur, gentle brown bounce from the room, no glowing rim or floating particles. Locked medium shot with one quiet blink.", comparison: [["Soft window key", "Intimate character beats", "Flat white fur"], ["Overcast exterior", "Reference continuity", "Low separation"], ["Golden backlight", "Transitions and reveals", "Yellow color drift"]] },
  { slug: "camera-movement-guide", hero: "/images/insights/production/camera-movement-hugo.png", characters: ["HUGO"], haruFrame: "/images/works/haru-first-journey/gallery/village-road.png", characterReference: "/images/characters/hugo/expression.png", reviewScope: "the locked composition, subject action, camera alternate and edit handles were reviewed as separate decisions", budgetNote: "Motion candidates were judged by editability, and current tool credit terms must be confirmed in the live service.", recommendedSettings: ["one subject action","one camera action","defined start and end framing","clean edit handles"], resolution: "removing the orbit, lowering the virtual camera to HUGO eye level and specifying a single slow lateral track", title: "Camera Movement Guide for AI Films: Directing HARU with Purpose", shortTitle: "Camera Movement Guide", description: "A practical FourFeetz guide to pushes, tracks, pulls, orbits and locked frames in AI video—using real HARU production decisions.", category: "Filmmaking", tags: ["AI VIDEO", "FILMMAKING", "PROMPTS", "WORKFLOW"], keywords: ["camera movement", "AI film", "dolly", "tracking shot", "HARU"], tools: ["Google Flow", "Runway", "Kling"], topic: "camera movement in AI video", productionGoal: "each move changes audience distance for a story reason and still cuts cleanly into the HARU sequence", hardProblem: "directing camera motion without overloading the model or turning every quiet beat into spectacle", anchor: "the shot purpose, starting frame, ending frame and neighboring screen direction", method: "choose the emotional verb, state start and end framing and combine one camera action with one subject action", failure: "the camera rushes, changes lens behavior mid-shot or competes with HARU's performance", promptExample: "HARU pauses at the edge of a forest path and looks toward camera right. Begin in a stable medium-wide frame at puppy eye level. Make one slow, steady push to a medium frame; no orbit or zoom. HARU turns only the head. Soft morning side light and natural background movement.", comparison: [["Locked frame", "Observation and calm", "Unnecessary subject motion"], ["Slow push", "Recognition and intimacy", "Rushed ending"], ["Lateral track", "Walking and travel", "Scale drift"], ["Gentle pull-back", "Reveal and transition", "Invented environment"]] },
  { slug: "ai-thumbnail-design-guide", hero: "/images/insights/ai-thumbnail-design-guide.png", characters: ["LUNA"], haruFrame: "/images/works/haru-first-journey/video-thumbnails/haru-first-journey.jpg", characterReference: "/images/characters/luna/expression.png", reviewScope: "concept hierarchy, mobile-size readability and the final export were checked in sequence", budgetNote: "Only approved image directions moved into manual layout; design labor and live image-tool terms vary by project.", recommendedSettings: ["platform-ready landscape canvas","one focal face","small-screen readability check","no generated embedded text"], resolution: "removing minor props, increasing face-to-background separation and rebuilding type manually outside the generator", title: "AI Thumbnail Design Guide: Building Clickable HARU Images Without Noise", shortTitle: "AI Thumbnail Design Guide", description: "The FourFeetz approach to AI-assisted thumbnail design: clear HARU identity, mobile legibility, honest promise and controlled visual hierarchy.", category: "Design", tags: ["DESIGN", "IMAGES", "SOCIAL MEDIA", "CHARACTERS", "TOOLS"], keywords: ["AI thumbnails", "YouTube", "thumbnail design", "HARU"], tools: ["Image tools", "Editing tools"], topic: "AI-assisted thumbnail design", productionGoal: "a thumbnail reads on a phone, preserves HARU and honestly previews the film or guide", hardProblem: "creating curiosity without clutter, exaggerated expression or a visual promise the content cannot fulfill", anchor: "the approved HARU face, one focal action and the final mobile-size preview", method: "design hierarchy at thumbnail size, reserve one clear subject zone and use text only when the image cannot carry the promise", failure: "extra props, tiny type and exaggerated emotion compete with the character", promptExample: "Create a clean 16:9 thumbnail image with HARU on the right third, looking toward one simple glowing storyboard card on the left. Warm cream background, deep brown subject separation, clear eyes and collar, generous negative space, no embedded text, no extra props, readable at small display size.", comparison: [["Character close-up", "Emotion-led episodes", "Repetitive expressions"], ["Character plus object", "Tutorial promise", "Prop clutter"], ["Wide cinematic still", "Film releases", "Weak mobile face read"]] },
  { slug: "ai-storyboarding-guide", hero: "/images/insights/production/ai-storyboarding-haru-pori.png", characters: ["HARU","PORI"], haruFrame: "/images/works/haru-first-journey/gallery/first-step.png", characterReference: "/images/characters/pori/expression.png", reviewScope: "story beats, shot-card function, screen direction and rough adjacency were reviewed before motion", budgetNote: "Board candidates stayed at review quality until timing and adjacency passed; live generation terms vary by tool.", recommendedSettings: ["a concise beat-card sequence","screen direction locked","wide/medium/close coverage check","vertical-safe action corridor"], resolution: "rewriting the beat progression, assigning one editorial function per card and rejecting repeated medium shots", title: "AI Storyboarding Guide: Planning HARU Before Generating Video", shortTitle: "AI Storyboarding Guide", description: "How FourFeetz turns story beats into shot cards, reference frames and edit-ready AI storyboards without exposing private master prompts.", category: "Workflow", tags: ["WORKFLOW", "FILMMAKING", "IMAGES", "PROMPTS", "BEHIND THE SCENES"], keywords: ["AI storyboard", "shot list", "previsualization", "HARU"], tools: ["Google Flow", "Image tools", "Editing tools"], topic: "AI storyboarding and previsualization", productionGoal: "every generated shot has a distinct editorial function and a planned relationship to the shots around it", hardProblem: "turning a written emotional beat into coverage that progresses instead of repeating pleasant medium shots", anchor: "the beat sentence, screen direction, action phase, camera distance and lighting continuity", method: "write beats first, create one shot card per function and test adjacency before motion", failure: "individual frames look beautiful but provide no progression, coverage or clean transition", promptExample: "Storyboard frame from the middle of the sequence. HARU has just heard a distant bell and pauses on the forest path. Medium profile frame, facing screen right, front paw lifted, quiet curiosity rather than fear. Morning key from left. Preserve empty space ahead of HARU for the next shot's direction.", comparison: [["Text shot list", "Fast story logic", "Weak spatial evidence"], ["Generated boards", "Mood and camera tests", "False sense of finish"], ["Rough edit animatic", "Timing and adjacency", "Requires disciplined labels"]] },
  { slug: "character-consistency-guide", hero: "/images/works/haru-first-journey/gallery/arrival.png", heroAlt: "HARU standing beside an open car door in a published First Journey production frame", heroCaption: "A published HARU film frame used to review whether identity remains recognizable after environment, lighting and composition are introduced.", characters: ["HARU","PORI","LUNA","HUGO","RURU","MILO"], haruFrame: "/images/works/haru-first-journey/gallery/car-ride.png", characterReference: "/images/characters/haru/portrait.png", reviewScope: "neutral identity evidence, production frames and visible continuity failures were reviewed by character and shot purpose", budgetNote: "Identity work is approved by visible character and angle needs; private weighting and project costs are not published.", recommendedSettings: ["neutral front and three-quarter anchors","silhouette review first","accessory scale checklist","behavior note per character"], resolution: "separating identity facts from shot facts and rebuilding conflicting references before generating another scene", title: "Character Consistency Guide: Keeping HARU Recognizable Across AI Shots", shortTitle: "Character Consistency Guide", description: "The FourFeetz consistency system for silhouette, face, fur, accessories, scale and behavior across AI-generated HARU images and video.", category: "Characters", tags: ["CHARACTERS", "AI VIDEO", "IMAGES", "WORKFLOW", "PROMPTS"], keywords: ["character consistency", "AI character", "reference sheet", "HARU"], tools: ["Google Flow", "Runway", "Kling", "Image tools"], topic: "AI character consistency", productionGoal: "the audience experiences one stable HARU performance across changes in camera, light, environment and tool", hardProblem: "protecting identity through turns, occlusion, perspective, motion and different model interpretations", anchor: "the HARU identity sheet, expression anchors and protected accessory checklist", method: "review silhouette before face, face before material and material before finishing; redesign shots that demand unsupported geometry", failure: "the face survives while age, body, coat, collar or temperament changes", promptExample: "Use the approved HARU reference as identity evidence. HARU sits in a three-quarter view beside a wooden trail sign, compact puppy proportions, pale cream coat, light tan ears, brown collar and calm attentive expression. Change only the camera angle and environment; preserve age, muzzle width, eye spacing and accessory scale.", comparison: [["Single hero reference", "Simple frontal shots", "Weak angle evidence"], ["Curated reference set", "Production sequences", "Conflicting inputs if uncurated"], ["End-frame control", "Defined transitions", "Unstable middle frames"]] },
  { slug: "best-ai-music-tools", hero: "/images/insights/production/ai-music-pori.png", characters: ["PORI"], haruFrame: "/images/works/haru-first-journey/video-thumbnails/haru-window-scene.jpg", characterReference: "/images/characters/pori/portrait.png", reviewScope: "cue structure, edit points, ambience space and usage rights were reviewed against the picture edit", budgetNote: "Only cues that fit the edit moved into stem or mix work; subscription and commercial-rights terms must be checked live.", recommendedSettings: ["a restrained tempo starting point","section-based cue length","instrumental only","frequency space for ambience and narration"], resolution: "removing dense layers, shortening the harmonic arc and rebuilding the cue around PORI's simple felt-piano motif", title: "How to Compare AI Music for a Quiet HARU Scene", shortTitle: "Comparing AI Music for HARU", description: "An honest FourFeetz framework for testing AI music tools by editability, emotional restraint, stems, rights and fit with HARU's cinematic world.", category: "AI Music", tags: ["AI MUSIC", "TOOLS", "WORKFLOW", "FILMMAKING", "BEHIND THE SCENES"], keywords: ["AI music", "film score", "music tools", "HARU soundtrack"], tools: ["AI music tools", "Editing tools"], topic: "AI-assisted music production", productionGoal: "music supports HARU's quiet emotional rhythm without over-scoring every gesture", hardProblem: "finding editable musical structure, clear rights and consistent motifs rather than one impressive full-length generation", anchor: "the scene beat map, temp edit, motif notes and delivery rights checklist", method: "score the edit in sections, compare stems and transitions and leave intentional space for environment and sound design", failure: "dense arrangements instruct the audience, fight narration or force picture cuts at the wrong moments", promptExample: "Instrumental cue for a quiet morning walk with HARU. Restrained tempo, simple felt-piano motif, soft brushed texture and light wooden percussion. Begin sparse, add one gentle lift after the opening section, then resolve without a dramatic trailer ending. Leave frequency space for wind, paws and narration. No vocals.", comparison: [["Full-song generator", "Fast concept and mood", "Rigid arrangement"], ["Stem-based tool", "Editorial control", "More mix work"], ["Human-composed motif", "Character identity", "Longer development"]] },
  { slug: "repeatable-ai-video-workflow", hero: "/images/insights/ai-video-workflow.png", characters: ["HARU","RURU"], haruFrame: "/images/works/haru-first-journey/gallery/car-ride.png", characterReference: "/images/characters/ruru/silhouette.png", reviewScope: "the brief, boards, controlled candidates and rough edit passed separate approval gates before finishing", budgetNote: "Generation and finishing were released by approval gate; the private studio total is not published.", recommendedSettings: ["named shot cards","one controlled variable","rejection log","delivery checklist before upscale"], resolution: "stopping tool switching, returning to the brief and measuring accepted assets instead of total generations", title: "A Repeatable AI Workflow: From HARU Brief to Published Film", shortTitle: "A Repeatable AI Workflow", description: "The public FourFeetz workflow for taking a HARU idea through references, controlled generation, review, editing and publishing.", category: "Workflow", tags: ["WORKFLOW", "TOOLS", "BEHIND THE SCENES", "FILMMAKING", "AI VIDEO"], keywords: ["AI workflow", "production pipeline", "creator workflow", "HARU"], tools: ["Google Flow", "Runway", "Kling", "Editing tools"], topic: "a repeatable AI production workflow", productionGoal: "ideas move through visible approval gates and arrive as coherent, documented, publishable HARU stories", hardProblem: "preventing generation volume, tool switching and file chaos from replacing actual filmmaking progress", anchor: "the brief, shot cards, reference library, rejection log, rough edit and delivery checklist", method: "separate development from production, review one gate at a time and measure accepted assets rather than generation count", failure: "files multiply while decisions, continuity and edit coverage remain unclear", promptExample: "Shot card example — Purpose: HARU decides to continue down the trail. Start: approved medium-wide forest frame. Action: one careful step and a short pause. Camera: locked at puppy eye level. Light: morning key from left. Protected: face, pale coat, collar, screen-right direction. Delivery: 16:9 master with vertical-safe action.", comparison: [["Ad-hoc prompting", "Early play", "No reusable knowledge"], ["Shot-card workflow", "Narrative production", "Requires setup discipline"], ["Node workflow", "Repeatable technical chains", "Can hide weak creative decisions"]] },
  { slug: "image-to-video-prompts", hero: "/images/insights/production/image-to-video-haru-luna.png", characters: ["HARU","LUNA"], haruFrame: "/images/works/haru-first-journey/video-thumbnails/haru-steps-toward-house.jpg", characterReference: "/images/characters/luna/silhouette.png", reviewScope: "the approved first frame, each character action, camera behavior and closing handoff were reviewed separately", budgetNote: "Only candidates with a clean handoff moved forward; live model and credit terms must be checked before production.", recommendedSettings: ["approved first frame","one action per character","one camera behavior","stable closing hold"], resolution: "reducing the request to HARU's head turn and LUNA's held position, then restoring the camera move only after identity passed", title: "Writing Better Image-to-Video Prompts: Lessons from HARU", shortTitle: "Image-to-Video Prompts", description: "A FourFeetz guide to writing restrained, physical image-to-video prompts that protect HARU and create editable motion.", category: "Prompts", tags: ["PROMPTS", "AI VIDEO", "FILMMAKING", "CHARACTERS", "TOOLS"], keywords: ["image to video prompts", "AI video prompting", "motion prompts", "HARU"], tools: ["Google Flow", "Runway", "Kling"], topic: "image-to-video prompt writing", productionGoal: "the source image gains one motivated performance and one legible camera behavior without losing identity", hardProblem: "describing time, body mechanics and camera pacing without asking the model to invent an entire scene", anchor: "the approved first frame, one-sentence shot purpose and desired edit handles", method: "describe the initial state, one action, one camera move, physical pacing and the intended stable ending", failure: "adjective-heavy prompts create extra gestures, rushed cameras and identity drift", promptExample: "Starting from the supplied HARU forest frame, HARU hears a soft sound off screen right, pauses, and turns only the head. Keep the body planted and the collar stable. Camera makes one slow push from medium-wide to medium framing, beginning and ending gently. Natural breathing, soft morning side light, no new objects.", comparison: [["Action-only prompt", "Simple locked shots", "Camera improvisation"], ["Action plus camera", "Directed narrative beats", "Overload if compounded"], ["Start/end frames", "Defined destination", "Uncertain middle motion"]] },
  { slug: "reframing-16-9-guide", hero: "/images/insights/reframing-16-9-guide.png", characters: ["HARU","MILO"], haruFrame: "/images/works/haru-first-journey/detail-hero.png", characterReference: "/images/characters/milo/silhouette.png", reviewScope: "the landscape master, subject tracking, caption safety and the published vertical companion cut were reviewed together", budgetNote: "Editing-first reframes avoid unnecessary generation, while outpaint or dedicated vertical shots require a separate live budget check.", recommendedSettings: ["platform-ready 9:16 master","center-safe action corridor","caption-safe lower third","platform preview before export"], resolution: "rebuilding the shot around the gaze target instead of forcing a center crop that removed story information", title: "Reframing 16:9 AI Films for Vertical Video Without Losing HARU", shortTitle: "Reframing for Vertical Video", description: "The FourFeetz method for turning 16:9 HARU films into vertical shorts through safe framing, editorial reframing, captions and platform-aware composition.", category: "Social Media", tags: ["SOCIAL MEDIA", "FILMMAKING", "WORKFLOW", "DESIGN", "AI VIDEO"], keywords: ["vertical video", "AI film", "9:16", "social media", "HARU"], tools: ["Editing tools", "Image tools"], topic: "reframing landscape AI films for vertical delivery", productionGoal: "a 9:16 short preserves HARU's performance, screen direction and story information instead of becoming a narrow crop", hardProblem: "maintaining character scale and visual meaning when the landscape composition contains important information on both sides", anchor: "the 16:9 master, vertical-safe action corridor, caption area and platform preview", method: "plan vertical safety during storyboarding, use editorial pans only when motivated and rebuild shots whose meaning cannot survive the crop", failure: "HARU's face, gaze target or environmental reveal falls outside the vertical frame", promptExample: "Vertical companion frame for the approved 16:9 HARU trail shot. Preserve HARU's exact identity, pose, morning light and screen-right gaze. Recompose the environment naturally around a centered 9:16 action corridor with headroom for interface overlays and lower space for captions. Do not stretch, crop ears or add scenery.", comparison: [["Center crop", "Centered close action", "Lost gaze target"], ["Editorial pan-and-scan", "Moving subject", "Artificial camera drift"], ["Generated outpaint/reframe", "Important wide context", "New continuity errors"], ["Dedicated vertical shot", "Hero moments", "Extra production cost"]] },
];

export const productionInsights = Object.fromEntries(seeds.map((seed) => [seed.slug, makeGuide(seed)])) as Record<ProductionInsightSlug, ProductionInsight>;

export function getProductionInsight(slug: ProductionInsightSlug) {
  return productionInsights[slug];
}

export function createProductionInsightMetadata(source: ProductionInsightSlug | ProductionInsight): Metadata {
  const article = typeof source === "string" ? getProductionInsight(source) : source;
  const canonical = `/insights/${article.slug}`;
  return {
    title: `${article.shortTitle} | FourFeetz Studios`,
    description: article.description,
    keywords: article.keywords,
    alternates: { canonical },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.description,
      url: canonical,
      images: [{ url: article.hero, alt: article.heroAlt ?? `${article.shortTitle} by FourFeetz Studios` }],
      publishedTime: article.published,
      modifiedTime: article.updated,
      authors: ["FourFeetz Studios"],
      tags: article.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      images: [article.hero],
    },
  };
}

