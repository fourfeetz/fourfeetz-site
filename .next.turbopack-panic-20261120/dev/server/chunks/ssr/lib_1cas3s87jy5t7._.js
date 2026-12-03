(()=>{"use strict";module.exports = [
"[project]/lib/aiVideoFailureInsight.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "aiVideoFailureInsight",
    ()=>aiVideoFailureInsight
]);
const slug = "why-ai-video-production-fails";
const dates = {
    published: "2026-10-23",
    updated: "2026-10-23"
};
const aiVideoFailureInsight = {
    en: {
        ...dates,
        slug,
        eyebrow: "FourFeetz Production Guide",
        title: "Why AI Video Production Fails: 7 Common Problems and How to Fix Them",
        seoTitle: "Why AI Video Production Fails: 7 Problems and Fixes",
        shortTitle: "Why AI Video Production Fails",
        description: "Why does AI video production fail? Learn how to fix inconsistent characters, unnatural motion, failed generations, scene continuity problems, and common AI video workflow issues.",
        hero: "/images/insights/production-guides/ai-video-generation-failures-wide.webp",
        heroAlt: "AI video production review board showing character, motion, and continuity checks",
        heroCaption: "A FourFeetz production guide to diagnosing an AI video shot before spending more time on generation or editing.",
        readTime: "12 min read",
        verdict: "AI video production usually fails at the handoff between reference, scene design, motion, continuity, and editing—not because one model is simply good or bad. Reduce each shot to a clear job, review it early, and choose between a new shot and a controlled extension deliberately.",
        category: "AI Video Production",
        tags: [
            "AI Video",
            "Production Workflow",
            "Character Consistency",
            "Image to Video",
            "Flow Extend"
        ],
        keywords: [
            "why AI video production fails",
            "AI video production problems",
            "AI video generation failure",
            "character consistency",
            "AI video workflow",
            "interactive filmmaking workflow",
            "AI production workflows",
            "image-to-video",
            "video extension",
            "Flow Extend"
        ],
        tools: [
            "Google Flow",
            "Veo",
            "Kling",
            "Runway",
            "AI Image-to-Video"
        ],
        characters: [
            "AI video characters"
        ],
        sections: [
            {
                id: "introduction",
                title: "AI Video Failure Is Usually a Production Problem, Not One Model Problem",
                paragraphs: [
                    "AI video models can produce convincing movement and cinematic images, yet a real sequence can still fail. A generation may stop before it starts, a familiar character may return with a different face, fur pattern, body shape, costume, or scale, and motion that looked plausible in a still frame may become awkward as soon as the clip plays. With two characters, timing can collapse into synchronized, mirror-like movement. With extensions, a stable shot can drift farther from its starting reference every time it continues.",
                    "These failures are not explained well by saying that the model is weak. AI video production is a chain of decisions: the reference image, scene design, prompt hierarchy, motion request, camera behavior, continuity plan, review method, and final edit all affect what survives into the finished film. Veo, Kling, Runway, Flow, and other services also change over time, and the best choice depends on the shot rather than a permanent ranking.",
                    "A useful interactive filmmaking workflow treats every generation as a reviewable production decision. The creator does not ask one prompt to deliver an entire story. Instead, the workflow creates a stable first shot, tests one visible action, checks identity and anatomy, then chooses whether the next beat should be a separate shot or a controlled extension. This article explains seven common failure patterns and the practical choices that can reduce them."
                ]
            },
            {
                id: "too-many-actions",
                title: "1. Too Many Actions in One Generation",
                paragraphs: [
                    "A short generation has limited time to communicate an action. When the prompt asks a character to walk, turn around, run, meet another character, exchange a greeting, and stop at a precise mark, the model must invent several transitions as well as the requested poses. It may skip a beat, blend two actions together, change the subject midway, or move the camera in an attempt to hide a difficult transition.",
                    "The fix is to design shots around one readable action. The walk can be one clip, the turn can become the ending pose or the opening of the next clip, and the meeting can be staged as a separate two-character shot. This is not merely prompt simplification; it is scene design. Each shot gains a clear start state, one purpose, and an ending that can be reviewed and edited.",
                    "In our production workflow, we ask what the audience must understand during this specific clip. If the answer contains several verbs, the shot is probably doing too much. Splitting the sequence also makes failures cheaper: one weak greeting no longer requires regenerating a successful walk and turn."
                ],
                bullets: [
                    "Assign one primary action to each short generation.",
                    "Use the final pose as a handoff to the next shot.",
                    "Separate a complex interaction into reaction and response shots.",
                    "Keep extra handles at the beginning and end for editing."
                ]
            },
            {
                id: "character-consistency",
                title: "2. Character Consistency Breaks Between Scenes",
                paragraphs: [
                    "A character can look correct in one frame and become a different individual in the next scene. The face may widen, the muzzle may shorten, fur color or markings may move, the body may become younger or heavier, and clothing or accessories may change shape. Scale can also drift when the environment or camera distance changes. A sequence made from attractive individual clips can therefore feel like several unrelated characters.",
                    "A consistent reference image helps because it gives each shot the same visual anchor. That reference should make the face, silhouette, coat pattern, body proportions, clothing, and important accessories easy to read. Written constraints should describe a few identity-defining features rather than a long list of decorative adjectives. When a new angle hides an important feature, an additional approved reference can be more useful than repeating the same text.",
                    "Review identity before music, captions, transitions, or color work make the clip feel more finished than it is. Compare the opening, middle, and closing frames against the approved reference and against neighboring shots. If the character is structurally wrong, trimming may remove a brief bad edge, but editing cannot repair a face or body that has changed for most of the clip. The character consistency guide expands this review into a repeatable checklist."
                ],
                links: [
                    {
                        text: "character consistency guide",
                        href: "/insights/character-consistency-guide"
                    }
                ]
            },
            {
                id: "multiple-characters",
                title: "3. Multiple Characters Move Too Similarly",
                paragraphs: [
                    "When two or more characters share a frame, a model may treat them as a group rather than independent performers. They can turn their heads at the same moment, run at the same speed, take identical paths, or mirror one another. The result looks choreographed even when the story needs casual, uneven behavior.",
                    "Define each role separately and give the characters different timing, position, and intention. A concise direction such as “Character A walks slightly ahead while Character B follows naturally” is often more useful than asking both characters to walk together. If the scene includes a reaction, identify who acts first and who responds. A stationary reaction can be more believable than asking both characters to perform large movements.",
                    "Composition matters too. Clear spacing and limited occlusion make it easier to judge which limbs belong to which character. If interaction remains unstable, build the scene with separate shots: an establishing shot, one character's action, the other's reaction, and a closing shared frame. Editing can create the relationship without demanding every beat from one generation."
                ]
            },
            {
                id: "image-to-video",
                title: "4. Image-to-Video Does Not Always Preserve the Starting Image",
                paragraphs: [
                    "Image-to-video begins with a visible reference, but it still has to invent unseen frames, angles, motion, and background information. As the subject turns or the camera moves, the model may reinterpret the face, proportions, environment, framing, or accessories. The first frame can be accurate while the middle and final frames drift.",
                    "Identity-sensitive shots benefit from modest movement. Ask for a small head turn, a few steps, breathing, or a clear gaze before testing a jump, spin, or rapid camera orbit. Keep the camera restrained when the reference does not show enough information for a major angle change. State the features that must remain stable, but do not bury the action under a long inventory of constraints.",
                    "A strong source image also matters. Motion blur, cropped ears or paws, heavy backlight, and accessories that cover the face create ambiguity before generation starts. The image-to-video prompt guide explains how subject, action, camera, environment, and constraints can be organized without pretending that a prompt can guarantee perfect preservation."
                ],
                links: [
                    {
                        text: "image-to-video prompt guide",
                        href: "/insights/image-to-video-prompts"
                    }
                ]
            },
            {
                id: "video-extension",
                title: "5. Video Extension Can Introduce Continuity Problems",
                paragraphs: [
                    "Video extension is useful when a good shot needs more time or one additional action, but every continuation asks the system to infer what happens next. Character identity, background layout, lighting, camera height, lens behavior, direction of movement, and speed can gradually change. Repeating Extend does not guarantee that the newest segment will preserve the decisions made at the beginning.",
                    "Before extending, inspect the final frames. A clean, stable hold with readable anatomy is a better handoff than motion blur, crossed legs, occlusion, or a camera move that has not settled. Define the next beat and its stopping point instead of asking the scene to continue indefinitely. Flow Extend and similar tools can be valuable, but the result still needs shot-by-shot review.",
                    "Sometimes the better choice is to export a stable frame or return to the approved reference and create a new shot. This resets accumulating drift and lets the editor connect two controlled clips. The guide to extending AI video scenes in Google Flow compares continuation with a deliberate new-shot strategy without claiming that one method always wins."
                ],
                links: [
                    {
                        text: "extending AI video scenes in Google Flow",
                        href: "/insights/extend-ai-video-scenes-google-flow"
                    }
                ]
            },
            {
                id: "prompt-control",
                title: "6. Overcomplicated Prompts Can Reduce Control",
                paragraphs: [
                    "A longer prompt is not automatically a clearer prompt. If character identity, several actions, camera choreography, lighting, weather, emotion, background events, and negative constraints all compete in one block, the priority of the shot becomes difficult to read. A visually rich result may satisfy secondary details while missing the action that the edit actually needs.",
                    "A practical structure is Subject → Action → Camera → Environment → Constraints. Put the subject and primary action first, describe one camera behavior, give only the environment details needed for the story, and finish with a short list of constraints that protect identity or composition. Change one important variable between tests so the result teaches you something."
                ],
                prompt: "A small cream-colored dog takes three calm steps along a garden path. Locked medium-wide camera at dog eye level. Warm morning light, soft flowers in the background. Preserve the supplied face, coat color, collar, body proportions, and screen direction; no camera orbit.",
                note: "Prompt structure supports direction, but it does not replace reference quality, scene design, or visual review. Treat the prompt as one production control among several."
            },
            {
                id: "generation-failure",
                title: "7. A Generation Failure Does Not Always Mean the Prompt Is Wrong",
                paragraphs: [
                    "A failed generation can have several causes: the input material may be difficult for the selected workflow, the scene may require too many interacting elements, the requested expression may exceed the model's current range, a temporary generation issue may occur, or the service may restrict a particular input or output. Without verified service information, it is not responsible to claim a specific internal server or model cause.",
                    "Retry the same prompt when the brief is already simple, the reference is clear, and the failure looks temporary or unrelated to a repeated visual pattern. Simplify or redesign the prompt when the same structural problem returns: limbs merge during the same action, the character changes during a large turn, or a crowded scene repeatedly loses roles. Change the reference or shot plan when the source image does not support the desired angle or motion.",
                    "Keep a small production record of the input, intended shot, useful result, and failure pattern. AI production workflows improve when decisions are comparable. Randomly rewriting every part of the prompt after each failure makes it difficult to know whether the subject, action, camera, or reference solved the problem."
                ]
            },
            {
                id: "workflow",
                title: "A Better AI Video Production Workflow",
                paragraphs: [
                    "A controlled AI video workflow moves from an approved reference image to a first shot, a short generation, and an immediate review. The creator then chooses a new scene or a controlled extension, assembles the usable clips in an editor, and adds music, voice, and sound only after the visual sequence is stable. Final export comes after identity, anatomy, continuity, pacing, and delivery format have been checked.",
                    "This staged method gives an interactive filmmaking workflow more control than a single long prompt. Each generation becomes a specific production question: does the face remain stable during this action, does the screen direction connect, and is the ending clean enough for the next cut? A failure can be isolated and replaced without discarding the whole sequence.",
                    "FourFeetz uses this kind of review-led process because a successful clip is not merely attractive on its own. It must belong beside the shots before and after it. The repeatable AI video workflow guide covers planning, generation, review, editing, and delivery as one connected system."
                ],
                steps: [
                    "Reference image",
                    "First shot",
                    "Short generation",
                    "Review",
                    "Next scene or controlled extension",
                    "Editing",
                    "Music, voice, and sound",
                    "Final export"
                ],
                links: [
                    {
                        text: "repeatable AI video workflow guide",
                        href: "/insights/repeatable-ai-video-workflow"
                    }
                ]
            },
            {
                id: "conclusion",
                title: "Fix the Production Decision Before Blaming the Tool",
                paragraphs: [
                    "The most useful response to an AI video generation failure is to identify which production decision broke first. If the shot contains too many actions, split it. If identity drifts, improve the reference and reduce angle changes. If two characters mirror one another, separate their timing and roles. If extensions accumulate continuity errors, start a controlled new shot. If a prompt hides its priority, simplify its structure.",
                    "No current model removes the need for direction, comparison, and editing. Tools will continue to improve, but a clear AI video production process remains valuable because it makes both successes and failures understandable. That is how isolated generations become a coherent film rather than a collection of impressive but incompatible clips."
                ]
            }
        ],
        faqs: [
            {
                question: "Why does the same AI video prompt produce different results?",
                answer: "Generation includes variation, and the reference, motion, camera request, scene complexity, and current service behavior all influence the output. Compare results against one shot goal instead of expecting identical clips."
            },
            {
                question: "Should I extend a good clip or generate a new shot?",
                answer: "Extend when the final frame is stable and the next beat is a small continuation. Start a new shot when identity, background, camera, or motion has begun to drift, or when the story needs a clear change of angle."
            },
            {
                question: "Which AI video model is best for character consistency?",
                answer: "There is no permanent universal winner. Models and services change, and results depend on the reference, shot, motion, settings, and review criteria. Test the actual production task with the current version of each tool."
            }
        ],
        related: [
            {
                label: "Related Guide",
                title: "Common AI Video Generation Failures",
                href: "/insights/common-ai-video-generation-failures"
            },
            {
                label: "Workflow",
                title: "Build a Repeatable AI Video Workflow",
                href: "/insights/repeatable-ai-video-workflow"
            },
            {
                label: "Flow Extend",
                title: "Extend AI Video Scenes in Google Flow",
                href: "/insights/extend-ai-video-scenes-google-flow"
            },
            {
                label: "Image to Video",
                title: "Image-to-Video Prompt Guide",
                href: "/insights/image-to-video-prompts"
            }
        ]
    },
    ko: {
        ...dates,
        slug,
        eyebrow: "FourFeetz AI 영상 제작 가이드",
        title: "AI 영상 제작이 실패하는 7가지 이유와 해결 방법",
        seoTitle: "AI 영상 제작이 실패하는 7가지 이유와 해결 방법",
        shortTitle: "AI 영상 제작 실패 원인과 해결 방법",
        description: "AI 영상 생성이 실패하거나 캐릭터 얼굴과 움직임이 달라지는 이유를 알아봅니다. 캐릭터 일관성, 부자연스러운 동작, 영상 연장 문제와 해결 방법을 소개합니다.",
        hero: "/images/insights/production-guides/ai-video-generation-failures-wide.webp",
        heroAlt: "캐릭터와 동작 및 장면 연결을 검토하는 AI 영상 제작 화면",
        heroCaption: "생성 결과를 더 만들기 전에 캐릭터, 동작과 장면 연결 문제를 진단하는 FourFeetz 제작 가이드입니다.",
        readTime: "약 11분",
        verdict: "AI 영상 제작 실패는 모델 하나의 성능보다 기준 이미지, 장면 설계, 동작, 카메라, 연속성과 편집 사이의 연결에서 발생하는 경우가 많습니다. 한 장면의 목적을 단순하게 만들고 결과를 일찍 검토해야 합니다.",
        category: "AI 영상 제작",
        tags: [
            "AI 영상 제작",
            "생성 실패",
            "캐릭터 일관성",
            "이미지 투 비디오",
            "Flow Extend"
        ],
        keywords: [
            "AI 영상 제작 실패",
            "AI 영상 생성 실패",
            "AI 영상 제작",
            "AI 영상 만들기",
            "AI 영상 오류",
            "AI 영상 캐릭터 일관성",
            "AI 영상 프롬프트",
            "이미지 투 비디오",
            "영상 연장",
            "Flow Extend",
            "AI 영상 제작 과정"
        ],
        tools: [
            "Google Flow",
            "Veo",
            "Kling",
            "Runway",
            "AI 이미지 투 비디오"
        ],
        characters: [
            "AI 영상 캐릭터"
        ],
        sections: [
            {
                id: "introduction",
                title: "AI 영상 실패는 모델 하나만의 문제가 아닙니다",
                paragraphs: [
                    "AI 영상 생성 모델의 표현력이 좋아져도 실제 제작 과정에서는 생성 자체가 멈추거나 캐릭터 얼굴, 털색, 의상과 체형이 바뀌는 문제가 생길 수 있습니다. 정지 이미지에서는 자연스러웠던 장면이 영상에서 부자연스럽게 움직이거나, 여러 캐릭터가 같은 순간에 같은 동작을 하고, 장면을 연장할수록 처음 모습과 멀어지기도 합니다.",
                    "이런 결과를 단순히 모델 성능이 낮기 때문이라고 설명하기는 어렵습니다. AI 영상 제작은 기준 이미지, 장면 설계, 프롬프트의 우선순위, 동작과 카메라 제어, 장면 간 연속성, 결과 검토와 편집이 연결되는 과정입니다. Veo, Kling, Runway, Flow 같은 서비스는 계속 업데이트되며 작업 유형과 입력 자료에 따라 결과도 달라질 수 있습니다.",
                    "안정적인 AI 영상 제작 워크플로는 하나의 긴 프롬프트로 전체 이야기를 한 번에 만들지 않습니다. 먼저 기준 이미지와 첫 장면을 정하고 짧게 생성한 뒤 얼굴, 신체와 동작을 검토합니다. 다음 장면을 새로 만들지 필요한 구간만 연장할지 선택하고, 영상이 안정된 뒤 편집과 음악·음성을 더합니다."
                ]
            },
            {
                id: "too-many-actions",
                title: "1. 한 장면에 너무 많은 행동을 요구하는 경우",
                paragraphs: [
                    "짧은 영상 한 번에 걷기, 뒤돌아보기, 뛰기, 다른 캐릭터 만나기와 서로 인사하기를 모두 요구하면 모델은 여러 동작 사이의 전환까지 새로 만들어야 합니다. 일부 행동이 생략되거나 서로 섞이고, 어려운 전환을 가리기 위해 카메라나 배경이 예상과 다르게 바뀔 수 있습니다.",
                    "해결 방법은 한 클립에 눈으로 확인할 수 있는 핵심 행동 하나를 맡기는 것입니다. 걷는 장면, 뒤돌아보는 장면과 두 캐릭터가 만나는 장면을 나누면 각 장면에 분명한 시작과 끝이 생깁니다. 이것은 단순히 프롬프트를 짧게 만드는 것이 아니라 이야기와 편집을 고려한 장면 설계입니다.",
                    "한 장면의 목적을 한 문장으로 설명했을 때 여러 동사가 나온다면 장면을 나눌 필요가 있는지 확인해보세요. 실패한 인사 장면만 교체할 수 있으므로 이미 잘 나온 걷기 장면까지 다시 만들 필요도 줄어듭니다."
                ],
                bullets: [
                    "짧은 생성 한 번에는 주요 행동 하나를 배정합니다.",
                    "마지막 자세를 다음 장면으로 이어지는 기준으로 사용합니다.",
                    "복잡한 상호작용은 행동과 반응 장면으로 나눕니다.",
                    "편집할 수 있도록 시작과 끝에 여유 구간을 남깁니다."
                ]
            },
            {
                id: "character-consistency",
                title: "2. 장면마다 캐릭터 모습이 달라지는 문제",
                paragraphs: [
                    "한 장면에서는 정확했던 캐릭터가 다음 장면에서 다른 얼굴과 체형으로 보일 수 있습니다. 털색과 무늬가 움직이고 의상이나 액세서리 모양이 달라지며, 배경과 카메라 거리가 바뀔 때 캐릭터 크기도 달라질 수 있습니다. 개별 영상이 보기 좋아도 한 작품으로 연결하면 서로 다른 캐릭터처럼 느껴지는 이유입니다.",
                    "일관된 기준 이미지는 장면마다 같은 시각 기준을 제공합니다. 얼굴, 실루엣, 털 무늬, 체형, 의상과 중요한 액세서리가 선명하게 보여야 합니다. 글로 적는 제한 조건은 장식적인 표현을 길게 나열하기보다 정체성을 결정하는 몇 가지 특징에 집중하는 편이 좋습니다.",
                    "음악이나 자막을 넣기 전에 영상의 시작, 중간과 마지막 프레임을 기준 이미지 및 앞뒤 장면과 비교합니다. 잠깐 발생한 오류는 구간을 잘라낼 수 있지만 영상 대부분에서 얼굴이나 체형이 바뀌었다면 편집만으로 해결하기 어렵습니다. AI 캐릭터 일관성 제작 가이드에서 점검 기준을 더 자세히 확인할 수 있습니다."
                ],
                links: [
                    {
                        text: "AI 캐릭터 일관성 제작 가이드",
                        href: "/insights/character-consistency-guide"
                    }
                ]
            },
            {
                id: "multiple-characters",
                title: "3. 여러 캐릭터가 똑같이 움직이는 문제",
                paragraphs: [
                    "두 캐릭터 이상이 한 화면에 등장하면 각각의 배우가 아니라 하나의 그룹처럼 처리될 수 있습니다. 동시에 고개를 돌리고 같은 방향과 속도로 달리거나, 거울을 보는 것처럼 대칭으로 움직이는 결과가 생깁니다.",
                    "각 캐릭터의 위치, 순서와 의도를 따로 정의해보세요. ‘Character A walks slightly ahead while Character B follows naturally.’처럼 한 캐릭터는 조금 앞서 걷고 다른 캐릭터는 자연스럽게 따라오도록 시간 차이를 주는 방식입니다. 누가 먼저 행동하고 누가 반응하는지 정하면 두 캐릭터가 동시에 큰 동작을 할 필요가 줄어듭니다.",
                    "화면에서 두 캐릭터가 겹치지 않도록 간격을 주는 것도 도움이 됩니다. 여전히 불안정하다면 전체 장면, 첫 캐릭터의 행동, 두 번째 캐릭터의 반응과 마지막 공동 장면을 따로 만들어 편집으로 관계를 구성할 수 있습니다."
                ]
            },
            {
                id: "image-to-video",
                title: "4. 시작 이미지와 영상 속 캐릭터가 달라지는 이유",
                paragraphs: [
                    "이미지 투 비디오는 시작 이미지가 있어도 보이지 않는 다음 프레임과 각도, 움직임과 배경을 새로 구성해야 합니다. 캐릭터가 돌아서거나 카메라가 크게 이동할 때 얼굴, 비율, 배경, 구도와 액세서리가 달라질 수 있으며 첫 프레임은 정확하지만 중간과 마지막에서 변화가 나타나기도 합니다.",
                    "외형 유지가 중요한 장면에서는 작은 고개 움직임, 몇 걸음 걷기, 호흡이나 시선처럼 단순한 행동부터 테스트합니다. 기준 이미지에 없는 각도를 크게 보여줘야 하는 카메라 이동은 제한하고, 유지해야 할 특징을 짧고 분명하게 적습니다.",
                    "원본 사진도 중요합니다. 흔들림, 잘린 귀와 발, 강한 역광과 얼굴을 가리는 장식은 생성 전부터 해석하기 어려운 정보를 만듭니다. 이미지 투 비디오 프롬프트 가이드에서는 주체, 행동, 카메라, 환경과 제한 조건을 정리하는 방법을 설명합니다."
                ],
                links: [
                    {
                        text: "이미지 투 비디오 프롬프트 가이드",
                        href: "/insights/image-to-video-prompts"
                    }
                ]
            },
            {
                id: "video-extension",
                title: "5. 영상을 계속 연장할수록 장면이 달라지는 문제",
                paragraphs: [
                    "영상 연장은 잘 나온 장면에 시간을 더하거나 다음 동작을 연결할 때 유용하지만, 매번 시스템이 이후 상황을 새로 해석합니다. 연장을 반복하면 캐릭터, 배경, 조명, 카메라 높이와 움직임 방향이 서서히 바뀔 수 있습니다.",
                    "연장하기 전에 마지막 프레임을 확인해야 합니다. 모션 블러, 겹친 다리, 가려진 얼굴이나 끝나지 않은 카메라 이동보다 신체가 잘 보이는 안정적인 정지 구간이 다음 장면의 기준으로 적합합니다. Flow Extend 같은 기능을 사용할 때도 다음 행동과 멈출 지점을 정하고 결과를 장면별로 검토합니다.",
                    "변화가 누적되었다면 안정적인 프레임 또는 처음 승인한 기준 이미지에서 새 장면을 만드는 편이 나을 수 있습니다. Google Flow 영상 연장 가이드에서는 기존 장면을 연장하는 방법과 새 장면을 만드는 선택을 비교합니다."
                ],
                links: [
                    {
                        text: "Google Flow 영상 연장 가이드",
                        href: "/ko/insights/extend-ai-video-scenes-google-flow"
                    }
                ]
            },
            {
                id: "prompt-control",
                title: "6. 프롬프트가 길다고 결과가 좋아지는 것은 아닙니다",
                paragraphs: [
                    "캐릭터 특징, 여러 행동, 카메라 이동, 조명, 날씨, 감정, 배경 사건과 금지 조건을 한 문단에 모두 넣으면 장면에서 가장 중요한 행동의 우선순위가 불분명해질 수 있습니다. 보기에는 화려하지만 편집에 필요한 동작을 놓치는 결과가 생길 수 있습니다.",
                    "실용적인 기본 구조는 주체 → 행동 → 카메라 → 환경 → 제한 조건입니다. 주체와 핵심 행동을 먼저 적고 카메라 동작 하나, 이야기에 필요한 환경, 정체성과 구도를 지키는 짧은 제한 조건 순서로 구성합니다. 테스트 사이에는 중요한 변수 하나만 바꿔야 무엇이 결과에 영향을 주었는지 비교하기 쉽습니다."
                ],
                prompt: "A small cream-colored dog takes three calm steps along a garden path. Locked medium-wide camera at dog eye level. Warm morning light, soft flowers in the background. Preserve the supplied face, coat color, collar, body proportions, and screen direction; no camera orbit.",
                note: "프롬프트는 연출을 돕는 하나의 제어 수단입니다. 기준 이미지의 품질, 장면 설계와 결과 검토를 대신하지는 않습니다."
            },
            {
                id: "generation-failure",
                title: "7. 생성 실패가 항상 프롬프트 문제는 아닙니다",
                paragraphs: [
                    "영상 생성 실패에는 입력 자료와 선택한 작업 방식의 호환 문제, 장면의 복잡성, 모델의 현재 표현 범위, 일시적인 생성 문제와 서비스별 입력 제한 등 여러 원인이 있을 수 있습니다. 확인된 정보가 없다면 내부 서버나 모델의 특정 동작을 원인이라고 단정해서는 안 됩니다.",
                    "요청이 이미 단순하고 기준 이미지가 선명하며 실패가 반복되는 시각 패턴과 관계없어 보일 때는 같은 프롬프트를 다시 시도할 수 있습니다. 반면 같은 동작에서 신체가 계속 겹치거나 큰 회전 중 얼굴이 바뀐다면 프롬프트와 장면을 단순화해야 합니다. 원본 이미지가 원하는 각도와 동작을 보여주기에 부족하다면 기준 자료 또는 장면 계획을 바꾸는 편이 낫습니다.",
                    "입력 자료, 원하는 장면, 사용할 수 있었던 결과와 반복된 오류를 간단히 기록해두세요. AI 영상 제작 과정은 결과를 비교할 수 있을 때 개선됩니다. 실패할 때마다 모든 문장을 무작위로 바꾸면 주체, 행동, 카메라와 기준 이미지 중 무엇이 문제를 해결했는지 알기 어렵습니다."
                ]
            },
            {
                id: "workflow",
                title: "실패를 줄이는 AI 영상 제작 워크플로",
                paragraphs: [
                    "안정적인 제작 과정은 승인된 기준 이미지에서 첫 장면과 짧은 영상을 만든 뒤 즉시 결과를 검토합니다. 다음 장면을 새로 만들거나 필요한 부분만 연장하고, 사용할 수 있는 클립을 편집한 다음 시각적 연결이 안정된 뒤 음악, 음성 및 효과음을 추가합니다. 마지막에는 캐릭터 정체성, 신체, 장면 연속성, 속도와 출력 형식을 확인합니다.",
                    "이 단계별 방식은 하나의 긴 프롬프트보다 제작자가 더 많은 제어권을 갖게 합니다. 얼굴이 이 동작에서 유지되는지, 화면 방향이 다음 장면과 연결되는지, 마지막 구간이 편집하기 좋은지를 각각 확인할 수 있습니다. 실패한 장면만 분리해 교체할 수 있다는 것도 장점입니다.",
                    "FourFeetz의 제작 워크플로에서는 개별 클립의 첫인상뿐 아니라 앞뒤 장면과 함께 사용할 수 있는지를 확인합니다. 반복 가능한 AI 영상 제작 워크플로 가이드에서 기획, 생성, 검토, 편집과 출력이 연결되는 과정을 더 자세히 볼 수 있습니다."
                ],
                steps: [
                    "기준 이미지",
                    "첫 장면",
                    "짧은 영상 생성",
                    "결과 검토",
                    "다음 장면 또는 필요한 부분만 연장",
                    "편집",
                    "음악·음성·효과음",
                    "최종 출력"
                ],
                links: [
                    {
                        text: "반복 가능한 AI 영상 제작 워크플로 가이드",
                        href: "/insights/repeatable-ai-video-workflow"
                    }
                ]
            },
            {
                id: "conclusion",
                title: "도구를 탓하기 전에 제작 단계부터 확인합니다",
                paragraphs: [
                    "AI 영상 생성 실패가 발생하면 어느 제작 판단에서 처음 문제가 생겼는지 확인하는 것이 중요합니다. 행동이 너무 많다면 장면을 나누고, 캐릭터가 달라진다면 기준 이미지를 보완하고 각도 변화를 줄입니다. 여러 캐릭터가 똑같이 움직이면 역할과 시간 차이를 정의하고, 연장에서 변화가 누적되면 새 장면을 만듭니다. 프롬프트의 우선순위가 보이지 않는다면 구조를 단순하게 정리합니다.",
                    "현재 어떤 모델도 연출, 비교와 편집을 완전히 대신하지는 않습니다. 도구가 발전하더라도 명확한 AI 영상 제작 과정은 성공과 실패의 이유를 이해하게 해줍니다. 그렇게 검토된 장면이 모여야 보기 좋은 개별 클립이 아니라 하나의 일관된 영상이 됩니다."
                ]
            }
        ],
        faqs: [
            {
                question: "같은 AI 영상 프롬프트인데 결과가 달라지는 이유는 무엇인가요?",
                answer: "생성에는 변화 가능성이 있으며 기준 이미지, 동작, 카메라 요청, 장면 복잡성과 현재 서비스 상태가 결과에 영향을 줄 수 있습니다. 동일한 결과보다 한 장면의 목표를 충족하는지 비교하는 것이 좋습니다."
            },
            {
                question: "잘 나온 영상을 연장해야 하나요, 새 장면을 만들어야 하나요?",
                answer: "마지막 프레임이 안정적이고 다음 행동이 작은 연속 동작이라면 연장을 고려할 수 있습니다. 캐릭터, 배경, 카메라와 움직임이 이미 달라졌거나 각도를 바꿔야 한다면 새 장면이 더 적합할 수 있습니다."
            },
            {
                question: "캐릭터 일관성이 가장 좋은 AI 영상 모델은 무엇인가요?",
                answer: "항상 가장 좋은 하나의 모델을 정하기는 어렵습니다. 모델과 서비스는 업데이트되며 기준 이미지, 장면, 동작, 설정과 검토 기준에 따라 결과가 달라질 수 있으므로 실제 작업으로 현재 버전을 테스트해야 합니다."
            }
        ],
        related: [
            {
                label: "관련 가이드",
                title: "AI 영상 생성 실패 사례와 해결 방법",
                href: "/ko/insights/common-ai-video-generation-failures"
            },
            {
                label: "영문 제작 워크플로",
                title: "반복 가능한 AI 영상 제작 워크플로",
                href: "/insights/repeatable-ai-video-workflow"
            },
            {
                label: "Flow Extend",
                title: "Google Flow에서 AI 영상 장면 연장하기",
                href: "/ko/insights/extend-ai-video-scenes-google-flow"
            },
            {
                label: "영문 이미지 투 비디오",
                title: "이미지 투 비디오 프롬프트 가이드",
                href: "/insights/image-to-video-prompts"
            }
        ]
    }
};
}),
"[project]/lib/blog/types.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BLOG_CATEGORIES",
    ()=>BLOG_CATEGORIES
]);
const BLOG_CATEGORIES = [
    "제작기",
    "도구 사용 후기",
    "제작 가이드"
];
}),
"[project]/lib/blog/validation.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BlogValidationError",
    ()=>BlogValidationError,
    "estimateReadTime",
    ()=>estimateReadTime,
    "validatePostInput",
    ()=>validatePostInput
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$blog$2f$types$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/blog/types.ts [app-rsc] (ecmascript)");
;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SAFE_IMAGE = /^(https:\/\/[^\s]+|\/images\/[^\s]+)$/;
class BlogValidationError extends Error {
    code;
    status;
    constructor(code, status = 400){
        super(code);
        this.code = code;
        this.status = status;
    }
}
const text = (value, max, field)=>{
    if (typeof value !== "string") throw new BlogValidationError(`INVALID_${field.toUpperCase()}`);
    const normalized = value.trim();
    if (!normalized || normalized.length > max) throw new BlogValidationError(`INVALID_${field.toUpperCase()}`);
    return normalized;
};
function validatePostInput(value) {
    const slug = text(value.slug, 120, "slug").toLowerCase();
    if (!SLUG.test(slug)) throw new BlogValidationError("INVALID_SLUG");
    const category = text(value.category, 40, "category");
    if (!__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$blog$2f$types$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BLOG_CATEGORIES"].includes(category)) throw new BlogValidationError("INVALID_CATEGORY");
    const tags = Array.isArray(value.tags) ? value.tags.map((tag)=>text(tag, 40, "tag")) : [];
    if (tags.length > 12) throw new BlogValidationError("TOO_MANY_TAGS");
    const heroImageUrl = value.heroImageUrl ? text(value.heroImageUrl, 1000, "heroImageUrl") : null;
    if (heroImageUrl && !SAFE_IMAGE.test(heroImageUrl)) throw new BlogValidationError("UNSAFE_IMAGE_URL");
    return {
        id: typeof value.id === "string" && value.id ? value.id : undefined,
        slug,
        title: text(value.title, 160, "title"),
        summary: text(value.summary, 320, "summary"),
        category,
        tags: [
            ...new Set(tags)
        ],
        heroImageUrl,
        heroImageAlt: heroImageUrl ? text(value.heroImageAlt, 240, "heroImageAlt") : null,
        markdown: text(value.markdown, 200_000, "markdown"),
        version: Number.isInteger(value.version) && Number(value.version) >= 0 ? Number(value.version) : 0,
        commentsEnabled: value.commentsEnabled !== false
    };
}
function estimateReadTime(markdown) {
    return `${Math.max(1, Math.ceil(markdown.replace(/[^\p{L}\p{N}\s]/gu, " ").split(/\s+/).filter(Boolean).length / 220))}분`;
}
}),
"[project]/lib/calmingFireplaceRainInsight.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "calmingFireplaceRainInsight",
    ()=>calmingFireplaceRainInsight
]);
const slug = "calming-dog-music-puppy-kitten-fireplace-rain";
const published = "2026-08-11";
const updated = "2026-09-22";
const uploadDate = "2026-08-11T21:52:23+09:00";
const poster = "/images/works/calming-fireplace-rain-puppy-kitten/puppy-kitten-fireplace-rain-poster.jpg";
const firstShot = "/images/works/calming-fireplace-rain-puppy-kitten/puppy-kitten-fireplace-rain-first-shot.png";
const video = "/videos/films/calming-fireplace-rain-puppy-kitten/calming-fireplace-rain-puppy-kitten.mp4";
const audio = "/audio/music/calming-fireplace-rain-for-dogs.mp3";
const calmingFireplaceRainInsight = {
    en: {
        slug,
        published,
        updated,
        eyebrow: "FourFeetz Production Notes",
        category: "Production Experience",
        title: "How We Created a Calming Fireplace and Rain Moment for Dogs",
        shortTitle: "A Calming Fireplace and Rain Moment for Dogs",
        description: "A production note on planning a quiet puppy-and-kitten scene around warm firelight, rain beyond the window, restrained animal behavior and music that stays gently in the background.",
        hero: poster,
        heroAlt: "A puppy and ginger kitten sleeping together beside a fireplace and a rain-covered window",
        heroFit: "cover",
        readTime: "9 min read",
        verdict: "The scene feels restful because every element serves the same small idea: the animals settle without exaggerated action, the rain remains outside, the firelight holds the room together, and the music supports the pause instead of asking for attention.",
        tags: [
            "Relax Moments",
            "Calming Music",
            "Pets",
            "Rain",
            "Fireplace"
        ],
        keywords: [
            "calming music for dogs",
            "puppy kitten fireplace rain",
            "pet relaxation video",
            "FourFeetz Relax Moments"
        ],
        tools: [],
        characters: [],
        featuredVideo: {
            name: "Calming Music for Dogs — Puppy & Kitten Sleeping by the Fireplace in the Rain",
            description: "A peaceful puppy and kitten sleep beside a warm fireplace while gentle rain falls outside and calming music supports the quiet room.",
            thumbnailUrl: poster,
            contentUrl: video,
            duration: "PT50.016S",
            uploadDate
        },
        sections: [
            {
                id: "scene-intention",
                title: "Beginning With One Quiet Rainy-Day Idea",
                paragraphs: [
                    "The scene began with a simple emotional direction: a rainy day should feel protected rather than gloomy. The window carries the cool, wet exterior while the fireplace gives the room a warm center. Placing a puppy and a small kitten between those two conditions turns the contrast into a familiar resting place instead of a dramatic event.",
                    "The supplied first-shot image establishes the room before the shared sleeping pose becomes the focus. It shows a young puppy near the fire and rain-covered glass, giving the composition enough open space and a clear warm-to-cool relationship. The final poster then shows how that idea resolves when the puppy and kitten rest together."
                ],
                images: [
                    {
                        src: firstShot,
                        alt: "A young golden puppy sitting on a cream rug between a warm fireplace and a rain-covered window",
                        caption: "The supplied first-shot image establishes the fireplace, rain-covered window, warm rug and young puppy in a wide 16:9 composition.",
                        aspect: "video",
                        fit: "cover"
                    }
                ]
            },
            {
                id: "restrained-behavior",
                title: "Why the Animals Do Not Need to Perform Too Much",
                paragraphs: [
                    "A calming scene can lose its purpose when the animals are asked to signal comfort through too many gestures. The direction here stays readable through settled bodies, closed or heavy eyes and close physical distance. The puppy and kitten do not need a large interaction once their shared sleeping position already communicates trust and warmth.",
                    "Keeping behavior restrained also leaves room for the viewer to notice small environmental motion. Rain on the glass and the fireplace can continue around the animals without making the room feel busy. The calm comes from holding the pose long enough for the audience—and potentially a resting pet nearby—to stop waiting for the next dramatic action."
                ]
            },
            {
                id: "visual-balance",
                title: "Balancing Firelight, Rain and Interior Warmth",
                paragraphs: [
                    "The visual direction depends on separation without conflict. The fireplace occupies the warm, darker side of the frame, while the window carries cooler daylight and visible rain. The cream rug and golden fur sit between them, reflecting enough warmth to keep the sleeping animals clear without turning the room into a bright stage.",
                    "The 1920 × 1080 frame uses a wide 16:9 layout, so the environment remains part of the experience rather than becoming a tight animal portrait. That width lets the rain, fire and resting pair coexist. It also keeps the poster and video in the same aspect ratio, avoiding a crop that would remove either side of the scene."
                ],
                videos: [
                    {
                        src: video,
                        poster,
                        title: "Puppy and kitten sleeping beside a fireplace while rain falls outside",
                        caption: "The finished 50.016-second 16:9 Relax Moments video. Playback begins only when the viewer chooses it."
                    }
                ]
            },
            {
                id: "production-evidence",
                title: "From Short Motion Tests to the Published Master",
                paragraphs: [
                    "The Episode 4 archive contains several separate opening-scene files, a clip named for the puppy struggling to stay awake, and two puppy-and-kitten sleeping results. The inspected source clips are 1280 × 720 H.264/AAC files: one opening scene runs 15 seconds, while the stay-awake and shared-sleep tests each run 8 seconds. The published web master is a separate 1920 × 1080 H.264/AAC export lasting 50.016 seconds.",
                    "Those retained files make the editorial choice concrete. The awake beat can establish the transition into rest, while the shared sleeping pose supplies the stable state that can be held longer. For the final selection, the animals’ bodies, window, rain area and fireplace needed to remain readable together; a clip that introduced more action but disturbed that balance was less useful for this quiet episode."
                ],
                table: {
                    title: "Files checked for this update",
                    headers: [
                        "Production asset",
                        "Measured format",
                        "Editorial role"
                    ],
                    rows: [
                        [
                            "Opening scene",
                            "15.000 sec · 1280 × 720",
                            "Establish the room and the move toward rest."
                        ],
                        [
                            "Stay-awake motion test",
                            "8.000 sec · 1280 × 720",
                            "Review one restrained puppy action."
                        ],
                        [
                            "Shared sleeping test",
                            "8.000 sec · 1280 × 720",
                            "Review the stable two-animal resting state."
                        ],
                        [
                            "Published web master",
                            "50.016 sec · 1920 × 1080",
                            "Present the approved 16:9 sequence with its final sound."
                        ]
                    ]
                }
            },
            {
                id: "music-direction",
                title: "Keeping the Music Behind the Moment",
                paragraphs: [
                    "For this kind of piece, music works best as part of the room's emotional temperature. It should not introduce a large peak, sharp transition or attention-grabbing rhythm that competes with the sleeping pose. The aim is an even, gentle flow that can sit beside rain and fireplace ambience without covering the quietness they create.",
                    "The separate track below is the supplied 5-minute 11.904-second MP3 used for the new Music entry. It is presented in a viewer-controlled player so visiting the article does not begin downloading or playing the full track unexpectedly."
                ],
                audio: {
                    src: audio,
                    title: "Calming Fireplace & Rain for Dogs",
                    description: "Listen to the full calming track on its own, with playback controlled by the listener."
                }
            },
            {
                id: "resting-use",
                title: "Designed for Pet Rest and Human Quiet Time",
                paragraphs: [
                    "The finished piece fits moments when a dog or another pet is settling down, but its value is not limited to animals. The slow visual rhythm and unobtrusive music also suit a guardian reading, resting or taking a short break. Nothing in the scene demands a response; it simply offers a steady place to pause.",
                    "That shared use shaped the balance of the content. The animals remain the emotional center, while the room provides enough atmosphere for the video to work as a calm background. The result can be watched directly, heard through the music page, or left as a brief visual reset between more active parts of the day."
                ]
            },
            {
                id: "relax-moments",
                title: "Continuing FourFeetz Relax Moments",
                paragraphs: [
                    "This episode continues the FourFeetz Relax Moments idea through a new weather pattern and a shared puppy-and-kitten scene. The series works when the setting, animal behavior and sound all agree on pace, allowing a small domestic moment to remain small rather than turning it into a plot-heavy sequence.",
                    "Here, rain stays beyond the glass, firelight keeps the interior warm, and the sleeping pair gives the frame its emotional anchor. Together they close the episode on the same promise as the wider FourFeetz Relax Moments series: a gentle place for pets and people to rest for a while."
                ]
            }
        ],
        faqs: [
            {
                question: "Does the video or music start automatically?",
                answer: "No. Both players require the visitor to start playback, and their preload settings avoid fetching the full media during the initial page load."
            },
            {
                question: "Is this a Short?",
                answer: "No. The source is a horizontal 1920 × 1080, 16:9 video, so it is listed as long-form rather than as a vertical Short."
            },
            {
                question: "What production tools were used?",
                answer: "The supplied files do not verify a production-tool list, so this article does not attribute the work to unconfirmed tools."
            }
        ],
        related: [
            {
                label: "Watch the Finished Film",
                title: "Calming Music for Dogs — Fireplace and Rain",
                href: "/works/calming-dog-music-puppy-kitten-fireplace-rain"
            },
            {
                label: "Listen to the Track",
                title: "Calming Fireplace & Rain for Dogs",
                href: "/music/calming-fireplace-rain-for-dogs"
            },
            {
                label: "More Music",
                title: "Explore the FourFeetz Music Library",
                href: "/music"
            },
            {
                label: "Relax Moments",
                title: "HARU — Snowy Hearth Nap",
                href: "/works/haru-snowy-hearth-nap"
            }
        ]
    },
    ko: {
        slug,
        published,
        updated,
        eyebrow: "FourFeetz 제작 노트",
        category: "제작 경험",
        title: "강아지를 위한 벽난로와 빗소리 영상 제작기",
        shortTitle: "강아지를 위한 벽난로와 빗소리 영상 제작기",
        description: "따뜻한 불빛과 창밖의 비, 과하지 않은 동물의 행동, 영상보다 앞서지 않는 음악으로 강아지와 아기 고양이의 조용한 휴식 장면을 구성한 제작 기록입니다.",
        hero: poster,
        heroAlt: "비 내리는 창가와 벽난로 옆에서 강아지와 아기 고양이가 함께 잠든 모습",
        heroFit: "cover",
        readTime: "약 9분",
        verdict: "동물의 움직임을 과장하지 않고, 비는 창밖에 머물게 하며, 불빛으로 실내의 온기를 묶고, 음악이 장면보다 앞서지 않도록 한 가지 평온한 방향을 유지한 것이 이 영상의 핵심입니다.",
        tags: [
            "Relax Moments",
            "편안한 음악",
            "반려동물",
            "비",
            "벽난로"
        ],
        keywords: [
            "강아지를 위한 편안한 음악",
            "강아지 고양이 벽난로 빗소리",
            "반려동물 휴식 영상",
            "FourFeetz Relax Moments"
        ],
        tools: [],
        characters: [],
        featuredVideo: {
            name: "강아지를 위한 편안한 음악 — 빗소리와 벽난로 옆에서 잠든 강아지와 아기 고양이",
            description: "창밖에는 잔잔한 비가 내리고 따뜻한 벽난로 옆에서는 강아지와 아기 고양이가 편안하게 잠든 휴식 영상입니다.",
            thumbnailUrl: poster,
            contentUrl: video,
            duration: "PT50.016S",
            uploadDate
        },
        sections: [
            {
                id: "scene-intention",
                title: "비 오는 날의 고요함에서 시작한 장면",
                paragraphs: [
                    "이번 장면의 출발점은 비 오는 날을 쓸쓸하게 만들기보다 안전하고 포근한 시간으로 보여주는 것이었습니다. 창문은 차갑고 젖은 바깥 풍경을 담고, 벽난로는 실내의 따뜻한 중심을 만듭니다. 그 사이에 강아지와 아기 고양이를 두어 대비가 사건이 아니라 익숙한 쉼터처럼 느껴지게 했습니다.",
                    "첨부된 첫 장면 이미지는 두 동물이 함께 잠들기 전 공간의 방향을 보여줍니다. 어린 강아지와 벽난로, 빗물이 맺힌 창이 넓은 화면 안에서 관계를 만들고, 완성 포스터에서는 강아지와 아기 고양이가 나란히 잠들며 처음의 기획이 조용히 마무리됩니다."
                ],
                images: [
                    {
                        src: firstShot,
                        alt: "비 내리는 창가와 따뜻한 벽난로 사이 크림색 러그 위에 앉은 어린 골든리트리버",
                        caption: "첨부된 첫 장면 이미지는 16:9 화면 안에 벽난로, 비 내리는 창, 포근한 러그와 어린 강아지를 배치합니다.",
                        aspect: "video",
                        fit: "cover"
                    }
                ]
            },
            {
                id: "restrained-behavior",
                title: "동물의 행동을 과하게 구성하지 않은 이유",
                paragraphs: [
                    "편안한 장면에서 동물이 여러 행동으로 안락함을 설명하려 하면 오히려 휴식의 목적이 흐려질 수 있습니다. 이번 장면은 편안히 낮춘 몸, 감긴 눈과 두 동물 사이의 가까운 거리만으로 안정감을 전달합니다. 함께 잠든 자세가 이미 신뢰와 온기를 보여주기 때문에 큰 상호작용을 더할 필요가 없었습니다.",
                    "행동을 절제하면 창의 빗물과 벽난로처럼 환경의 작은 움직임도 자연스럽게 보입니다. 주변은 계속 살아 있지만 실내가 분주해지지 않습니다. 다음 동작을 기다리게 만들기보다 잠든 자세를 충분히 유지해 보는 사람과 곁에서 쉬는 반려동물도 장면의 느린 속도에 머물 수 있도록 했습니다."
                ]
            },
            {
                id: "visual-balance",
                title: "따뜻한 불빛과 창밖의 비를 조화시킨 방향",
                paragraphs: [
                    "화면은 서로 다른 온도를 나누되 충돌시키지 않는 방향으로 구성했습니다. 벽난로가 있는 쪽은 어둡고 따뜻하며, 창문은 밝고 차분한 바깥빛과 빗물을 보여줍니다. 크림색 러그와 골든 톤의 털은 두 공간 사이에서 불빛을 부드럽게 받아, 동물들이 지나치게 밝은 무대 위에 놓인 것처럼 보이지 않게 합니다.",
                    "실제 영상은 1920×1080의 16:9 가로 화면입니다. 동물만 크게 자르기보다 비와 불, 잠든 두 동물이 함께 머물 수 있도록 주변 공간을 남겼습니다. 포스터와 영상도 같은 비율을 사용해 어느 한쪽의 분위기가 잘리는 잘못된 크롭을 피했습니다."
                ],
                videos: [
                    {
                        src: video,
                        poster,
                        title: "비 내리는 창가와 벽난로 옆에서 잠든 강아지와 아기 고양이",
                        caption: "50.016초 길이의 16:9 FourFeetz Relax Moments 완성 영상입니다. 재생은 방문자가 직접 시작합니다."
                    }
                ]
            },
            {
                id: "production-evidence",
                title: "짧은 동작 테스트에서 게시 최종본까지",
                paragraphs: [
                    "에피소드 4 제작 폴더에는 여러 개의 시작 장면, 졸음을 참는 강아지 장면과 강아지·고양이가 함께 잠든 두 결과가 따로 남아 있습니다. 확인한 원본 클립은 1280×720 H.264/AAC 파일이며 시작 장면은 15초, 졸음을 참는 장면과 함께 잠든 장면은 각각 8초입니다. 사이트에 게시한 최종본은 별도로 내보낸 1920×1080 H.264/AAC 파일이며 길이는 50.016초입니다.",
                    "이 자료를 보면 편집 판단도 구체적으로 설명할 수 있습니다. 깨어 있는 짧은 동작은 휴식으로 넘어가는 시작을 만들고, 함께 잠든 자세는 더 오래 유지할 수 있는 안정 상태가 됩니다. 최종 결과는 두 동물의 몸, 창문과 빗물 영역, 벽난로가 한 화면에서 함께 읽혀야 했습니다. 동작이 더 많더라도 이 균형을 흐트러뜨리는 장면은 조용한 에피소드에 적합하지 않았습니다."
                ],
                table: {
                    title: "이번 업데이트에서 확인한 파일",
                    headers: [
                        "제작 자료",
                        "확인된 형식",
                        "편집에서의 역할"
                    ],
                    rows: [
                        [
                            "시작 장면",
                            "15.000초 · 1280×720",
                            "공간과 휴식으로 들어가는 흐름을 보여줍니다."
                        ],
                        [
                            "졸음을 참는 동작",
                            "8.000초 · 1280×720",
                            "절제된 강아지 행동 하나를 검토합니다."
                        ],
                        [
                            "함께 잠든 장면",
                            "8.000초 · 1280×720",
                            "두 동물이 안정된 휴식 자세를 유지하는지 봅니다."
                        ],
                        [
                            "게시 최종본",
                            "50.016초 · 1920×1080",
                            "승인한 16:9 장면과 최종 사운드를 제공합니다."
                        ]
                    ]
                }
            },
            {
                id: "music-direction",
                title: "음악이 영상보다 튀지 않도록 유지한 점",
                paragraphs: [
                    "이런 영상에서는 음악도 실내의 온도처럼 느껴지는 편이 좋습니다. 잠든 자세를 깨우는 큰 절정이나 갑작스러운 전환, 시선을 빼앗는 리듬을 앞세우지 않고, 빗소리와 벽난로의 분위기 곁에 놓일 수 있는 고르고 부드러운 흐름을 유지했습니다.",
                    "아래에는 Music 페이지에 등록한 5분 11.904초 MP3 원곡을 별도 플레이어로 연결했습니다. 방문자가 직접 선택해야 재생되며, 페이지에 들어왔다는 이유만으로 음악 전체가 즉시 내려받아지거나 자동으로 시작되지 않습니다."
                ],
                audio: {
                    src: audio,
                    title: "강아지를 위한 편안한 벽난로와 빗소리",
                    description: "완성 영상의 분위기와 연결되는 편안한 원곡을 별도로 감상할 수 있습니다."
                }
            },
            {
                id: "resting-use",
                title: "반려동물과 보호자의 조용한 휴식에 어울리는 콘텐츠",
                paragraphs: [
                    "완성 영상은 강아지나 다른 반려동물이 잠들기 전 쉬는 시간에 어울리지만, 동물만을 위한 배경에 머물지는 않습니다. 느린 화면과 앞서지 않는 음악은 보호자가 책을 읽거나 잠시 눈을 쉬고, 바쁜 흐름 사이에서 조용한 휴식을 가질 때도 자연스럽게 곁에 둘 수 있습니다.",
                    "그래서 동물은 감정의 중심에 남기고 실내는 배경으로 기능할 만큼만 분위기를 유지했습니다. 영상으로 직접 보거나 Music 페이지에서 곡만 듣고, 하루의 활동적인 순간 사이에서 짧은 시각적 휴식으로 활용할 수 있습니다."
                ]
            },
            {
                id: "relax-moments",
                title: "FourFeetz Relax Moments로 이어지는 마무리",
                paragraphs: [
                    "이번 에피소드는 새로운 날씨와 강아지·아기 고양이의 함께 잠든 장면으로 FourFeetz Relax Moments의 방향을 이어갑니다. 배경과 동물의 행동, 소리가 같은 속도에 동의할 때 작은 일상의 순간을 불필요하게 큰 이야기로 만들지 않고 오래 바라볼 수 있습니다.",
                    "비는 유리창 너머에 머물고, 불빛은 실내의 온기를 지키며, 잠든 두 동물은 화면의 감정적인 중심이 됩니다. 이 조합은 반려동물과 사람 모두가 잠시 쉬어갈 수 있는 장면을 만든다는 FourFeetz Relax Moments의 약속으로 이번 영상을 마무리합니다."
                ]
            }
        ],
        faqs: [
            {
                question: "영상과 음악이 자동으로 재생되나요?",
                answer: "아닙니다. 두 플레이어 모두 방문자가 직접 재생해야 하며, preload 설정으로 첫 로딩 때 미디어 전체를 받지 않도록 했습니다."
            },
            {
                question: "이 영상은 쇼츠인가요?",
                answer: "아닙니다. 원본이 1920×1080, 16:9 가로 영상이므로 세로형 쇼츠가 아니라 롱폼으로 분류했습니다."
            },
            {
                question: "어떤 제작 도구를 사용했나요?",
                answer: "첨부 파일만으로 제작 도구를 확인할 수 없어 이 글에서는 확인되지 않은 도구나 제작 과정을 임의로 적지 않았습니다."
            }
        ],
        related: [
            {
                label: "완성 영상",
                title: "강아지를 위한 벽난로와 빗소리",
                href: "/ko/films/calming-dog-music-puppy-kitten-fireplace-rain"
            },
            {
                label: "음악 듣기",
                title: "강아지를 위한 편안한 벽난로와 빗소리",
                href: "/ko/music/calming-fireplace-rain-for-dogs"
            },
            {
                label: "더 많은 음악",
                title: "FourFeetz Music 둘러보기",
                href: "/ko/music"
            },
            {
                label: "Relax Moments",
                title: "HARU — Snowy Hearth Nap",
                href: "/ko/films/haru-snowy-hearth-nap"
            }
        ]
    }
};
}),
"[project]/lib/characterDetails.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "characterDetails",
    ()=>characterDetails,
    "getCharacter",
    ()=>getCharacter,
    "indexableCharacterDetails",
    ()=>indexableCharacterDetails
]);
const characterBase = [
    {
        slug: "haru",
        name: "HARU",
        species: "Jindo Puppy",
        tagline: "Gentle, curious, and brave.",
        story: "HARU begins as a rescue puppy discovering that unfamiliar roads can lead to belonging. His stories observe the world at a patient pace, turning small encounters into lasting memories.",
        personality: [
            "Gentle",
            "Curious",
            "Brave",
            "Loyal",
            "Friendly"
        ],
        role: "The first original FourFeetz character and the emotional lead of HARU - First Journey.",
        appearance: "Soft cream-white fur, warm brown eyes, upright ears, and a small brown scarf create a silhouette that remains readable in wide shots and close-ups.",
        colors: [
            "#F4E9D8",
            "#D8B892",
            "#6F4E37",
            "#2A211C"
        ],
        favorites: [
            "Country roads",
            "Golden-hour walks",
            "Quiet car rides",
            "Meeting kind people"
        ],
        abilities: [
            "Noticing hidden details",
            "Finding calm in new places",
            "Encouraging nervous friends",
            "Leading gentle adventures"
        ],
        productionNotes: "HARU scenes prioritize natural fur motion, grounded body mechanics, warm light, and eye-level camera work.",
        promptNotes: "Repeat the cream-white Jindo puppy, brown scarf, warm brown eyes, compact puppy proportions, and consistent 35mm cinematic treatment in every prompt.",
        futureStories: "Future films follow HARU into forests, coastal villages, and new friendships across the FourFeetz universe."
    },
    {
        slug: "pori",
        name: "PORI",
        species: "Poodle",
        tagline: "Happy, playful, and full of energy.",
        story: "PORI turns every ordinary afternoon into a game. Fast, expressive, and endlessly social, PORI brings comic timing and bright momentum to the FourFeetz ensemble.",
        personality: [
            "Joyful",
            "Playful",
            "Expressive",
            "Social",
            "Energetic"
        ],
        role: "The lively catalyst who pulls quieter characters into shared adventures.",
        appearance: "Warm apricot curls, bright eyes, compact proportions, and a cheerful green neckerchief support an energetic silhouette.",
        colors: [
            "#E8C49E",
            "#F7E7CF",
            "#71805A",
            "#513526"
        ],
        favorites: [
            "Chasing leaves",
            "Music",
            "Picnic blankets",
            "Making new friends"
        ],
        abilities: [
            "Instant mood lifting",
            "Rhythmic movement",
            "Finding games anywhere",
            "Quick improvisation"
        ],
        productionNotes: "PORI animation uses buoyant steps, clear ear movement, and short reaction beats that remain readable in vertical edits.",
        promptNotes: "Lock apricot curls, green neckerchief, bright round eyes, and compact poodle proportions before changing action or environment.",
        futureStories: "PORI's first story explores music, friendship, and a town festival built from unexpected sounds."
    },
    {
        slug: "luna",
        name: "LUNA",
        species: "Norwegian Forest Cat",
        tagline: "Calm, elegant, and a little mysterious.",
        story: "LUNA watches before she acts. She is drawn to moonlit windows, old maps, and quiet places where a patient observer can discover what everyone else missed.",
        personality: [
            "Calm",
            "Elegant",
            "Observant",
            "Independent",
            "Mysterious"
        ],
        role: "The thoughtful guide who brings atmosphere, intuition, and quiet intelligence to the universe.",
        appearance: "Long silver-gray fur, a pale chest, green eyes, and a slim midnight-blue ribbon create a refined profile.",
        colors: [
            "#C8C4BE",
            "#77736F",
            "#405049",
            "#252A31"
        ],
        favorites: [
            "Window seats",
            "Old books",
            "Rain",
            "Night photography"
        ],
        abilities: [
            "Reading subtle clues",
            "Moving silently",
            "Seeing in low light",
            "Remembering routes"
        ],
        productionNotes: "LUNA scenes use controlled motion, soft rim light, and longer holds to preserve her composed personality.",
        promptNotes: "Maintain long silver-gray fur, green eyes, pale chest, blue ribbon, and elegant adult-cat proportions across models.",
        futureStories: "LUNA will lead a nocturnal mystery through a mountain library and its forgotten observatory."
    },
    {
        slug: "hugo",
        name: "HUGO",
        species: "Highland Cattle",
        tagline: "Gentle, warm-hearted, and always relaxed.",
        story: "HUGO lives at the edge of a wide meadow where visitors naturally slow down. He offers practical wisdom, patient humor, and a reassuring place to rest.",
        personality: [
            "Warm",
            "Patient",
            "Relaxed",
            "Dependable",
            "Kind"
        ],
        role: "The grounded mentor and dependable host of countryside stories.",
        appearance: "A long copper coat, soft fringe, broad horns, and a moss-green field tag give HUGO a memorable, balanced silhouette.",
        colors: [
            "#A85F32",
            "#D99A62",
            "#738060",
            "#3A2B22"
        ],
        favorites: [
            "Open meadows",
            "Fresh hay",
            "Slow mornings",
            "Listening to stories"
        ],
        abilities: [
            "Calming a group",
            "Reading weather",
            "Carrying supplies",
            "Offering practical advice"
        ],
        productionNotes: "HUGO requires stable horn geometry, believable coat weight, and slow secondary fur movement.",
        promptNotes: "Keep copper Highland coat, symmetrical horns, fringe over forehead, broad body, and green tag fixed in every scene.",
        futureStories: "HUGO will welcome the cast to a countryside workshop where they build a shelter before the rain."
    },
    {
        slug: "ruru",
        name: "RURU",
        species: "Red Panda",
        tagline: "Curious, shy, and irresistibly playful.",
        story: "RURU peeks out from behind trees whenever something new catches his eye. His gentle courage and bright curiosity turn small woodland surprises into playful discoveries.",
        personality: [
            "Curious",
            "Shy",
            "Playful",
            "Gentle",
            "Observant"
        ],
        role: "The curious woodland explorer who brings playful surprises and tender courage to the FourFeetz universe.",
        appearance: "Warm russet fur, a dark chest and paws, cream facial markings, bright dark eyes, and a striped fluffy tail define RURU's compact red panda look. He always wears a brown collar with a gold RURU name tag.",
        colors: [
            "#A9572B",
            "#E7C9A4",
            "#33251F",
            "#C99A3D"
        ],
        favorites: [
            "Peeking around trees",
            "Crisp autumn leaves",
            "Quiet forest paths",
            "Tiny surprises"
        ],
        abilities: [
            "Spotting hidden details",
            "Climbing carefully",
            "Making friends through gentle curiosity",
            "Turning shy moments into playful adventures"
        ],
        productionNotes: "RURU shots preserve his compact red panda proportions, russet-and-dark fur pattern, striped tail, brown collar, and readable gold RURU name tag.",
        promptNotes: "Repeat the curious red panda, warm russet fur, dark chest and paws, cream face markings, striped fluffy tail, brown collar, and gold RURU name tag in every prompt.",
        futureStories: "RURU's first woodland stories follow him as he practices being brave, investigates rustling leaves, and discovers that curiosity can be its own kind of courage."
    },
    {
        slug: "oli",
        name: "OLI",
        species: "Otter",
        tagline: "Curious, clever, and loves adventure.",
        story: "OLI follows rivers because every bend promises a new problem to solve. Clever paws and fearless curiosity make OLI the natural explorer of water, coast, and hidden passages.",
        personality: [
            "Curious",
            "Clever",
            "Adventurous",
            "Resourceful",
            "Quick"
        ],
        role: "The inventive explorer who opens aquatic and environmental stories.",
        appearance: "Rich brown waterproof fur, a cream muzzle, bright dark eyes, and a small orange utility pouch define OLI's practical look.",
        colors: [
            "#76503A",
            "#D2B08B",
            "#D98745",
            "#263331"
        ],
        favorites: [
            "River stones",
            "Maps",
            "Floating objects",
            "Secret routes"
        ],
        abilities: [
            "Strong swimming",
            "Tool improvisation",
            "Route finding",
            "Solving mechanical puzzles"
        ],
        productionNotes: "OLI shots balance wet-fur detail with clear paw action and physically plausible water interaction.",
        promptNotes: "Repeat brown otter fur, cream muzzle, orange pouch, compact body, visible whiskers, and consistent wetness level.",
        futureStories: "OLI's first expedition follows a drifting message from a city canal to the open coast."
    },
    {
        slug: "milo",
        name: "MILO",
        species: "Piglet",
        tagline: "Playful, optimistic, and always hungry.",
        story: "MILO believes every journey should include a snack and every setback can become a celebration. His optimism makes him a generous companion and an accidental source of good ideas.",
        personality: [
            "Optimistic",
            "Playful",
            "Generous",
            "Funny",
            "Determined"
        ],
        role: "The warm comic heart whose enthusiasm keeps the group moving.",
        appearance: "Soft pink skin, rounded ears, a small curled tail, and a mustard-yellow bandana create a friendly graphic shape.",
        colors: [
            "#EAB8AE",
            "#F7D8CF",
            "#D5A43A",
            "#5B3B32"
        ],
        favorites: [
            "Warm bread",
            "Farm markets",
            "Sunny kitchens",
            "Sharing snacks"
        ],
        abilities: [
            "Finding food",
            "Lifting morale",
            "Remembering recipes",
            "Turning mistakes into plans"
        ],
        productionNotes: "MILO animation emphasizes grounded weight, readable ear poses, and restrained facial exaggeration.",
        promptNotes: "Maintain pink piglet proportions, curled tail, yellow bandana, rounded snout, and warm editorial lighting.",
        futureStories: "MILO will star in a harvest story about building a community table from ingredients gathered along the road.",
        imageAlt: "Front-facing white mini pig MILO wearing a brown collar and gold MILO name tag"
    },
    {
        slug: "feni",
        name: "FENI",
        species: "Fennec Fox",
        tagline: "Clever, curious, and gently cautious.",
        story: "FENI is a clever and curious baby fennec fox who approaches every new discovery with gentle caution. Her oversized ears and warm eyes make even her smallest adventures feel special.",
        personality: [
            "Clever",
            "Curious",
            "Cautious"
        ],
        role: "A newly introduced FourFeetz character whose public profile centers on careful curiosity.",
        appearance: "A very young fennec fox with oversized ears, soft cream-colored fur, a small rounded face, and large warm brown eyes.",
        colors: [
            "#F4E6CE",
            "#E5C99F",
            "#8A5E42",
            "#3B2B24"
        ],
        favorites: [],
        abilities: [],
        productionNotes: "Public-facing artwork should preserve FENI's very young proportions, oversized ears, cream fur, rounded face, and warm brown eyes.",
        promptNotes: "FourFeetz does not publish FENI's private production prompts or internal character bible.",
        futureStories: "No dedicated FENI film, short, or music release has been announced yet.",
        imageSet: "portrait"
    },
    {
        slug: "hori",
        name: "HORI",
        species: "Tiger",
        tagline: "Playful, affectionate, and braver than he feels.",
        story: "HORI is a playful baby tiger who looks brave at first but has a gentle and affectionate heart. He brings cheerful energy and a little mischief wherever he goes.",
        personality: [
            "Playful",
            "Gentle",
            "Affectionate"
        ],
        role: "A newly introduced FourFeetz character whose public profile combines cheerful courage with a gentle nature.",
        appearance: "A very young tiger with soft orange fur, clear but natural black stripes, a rounded face, small ears, and large warm eyes.",
        colors: [
            "#D98643",
            "#F0B36E",
            "#332720",
            "#F4DFC4"
        ],
        favorites: [],
        abilities: [],
        productionNotes: "Public-facing artwork should preserve HORI's very young proportions, natural stripe pattern, rounded face, small ears, and warm eyes.",
        promptNotes: "FourFeetz does not publish HORI's private production prompts or internal character bible.",
        futureStories: "No dedicated HORI film, short, or music release has been announced yet.",
        imageSet: "portrait"
    }
];
const characterDetails = characterBase.map((character)=>({
        ...character,
        publishedAt: character.publishedAt ?? "2026-07-13",
        featured: character.featured ?? character.slug === "haru",
        publishStatus: character.publishStatus ?? "published",
        gallery: character.hasOfficialImages === false ? [] : [
            {
                label: "Hero portrait",
                image: `/images/characters/${character.slug}/portrait.png`,
                fit: "contain"
            },
            ...character.imageSet === "portrait" ? [] : [
                {
                    label: "Expression reference",
                    image: `/images/characters/${character.slug}/expression.png`,
                    fit: "cover",
                    ...character.slug === "milo" ? {
                        imageAlt: "Close-up of white mini pig MILO looking slightly to the side with a brown collar and gold name tag",
                        koreanImageAlt: "살짝 옆을 바라보며 갈색 목걸이와 금색 이름표를 한 흰색 미니피그 MILO의 얼굴 클로즈업"
                    } : {}
                },
                {
                    label: "Color and silhouette study",
                    image: `/images/characters/${character.slug}/silhouette.png`,
                    fit: "contain",
                    ...character.slug === "milo" ? {
                        imageAlt: "Seated side view of white mini pig MILO showing a curled tail, brown collar, and gold name tag",
                        koreanImageAlt: "말린 꼬리와 갈색 목걸이, 금색 이름표가 보이는 흰색 미니피그 MILO의 앉은 옆모습"
                    } : {}
                }
            ]
        ]
    }));
const indexableCharacterDetails = characterDetails.filter((character)=>character.slug !== "oli");
function getCharacter(slug) {
    return characterDetails.find((character)=>character.slug === slug);
}
}),
"[project]/lib/cozyRetrieverKittenInsight.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cozyRetrieverKittenInsight",
    ()=>cozyRetrieverKittenInsight
]);
const slug = "cozy-retriever-kitten-sleep-short";
const published = "2026-08-09";
const updated = "2026-09-22";
const uploadDate = "2026-08-09T22:15:03+09:00";
const hero = "/images/shorts/cozy-retriever-kitten/cozy-retriever-kitten-poster.png";
const video = "/videos/shorts/cozy-retriever-kitten/cozy-retriever-kitten-sleep-short.mp4";
const extendCapture = "/images/insights/cozy-retriever-kitten-veo-extend-output.png";
const audio = "/audio/insights/sunbeam-paws-lullaby.mp3";
const cozyRetrieverKittenInsight = {
    en: {
        slug,
        published,
        updated,
        eyebrow: "FourFeetz Production Notes",
        category: "Production Experience",
        title: "How We Made a Cozy Retriever and Kitten Sleep Short",
        shortTitle: "How We Made a Cozy Retriever and Kitten Sleep Short",
        description: "A first-person production account of building a 32-second vertical animal story one small action at a time, handling an unusual Extend output, and finishing the short with original music.",
        hero,
        heroAlt: "A young golden retriever and a tiny ginger tabby kitten sleeping together in warm afternoon sunlight",
        heroFit: "contain",
        readTime: "10 min read",
        verdict: "The warmest result came from making each action small and readable: the retriever grows sleepy, lies down, settles, and only then does the kitten approach and curl up beside him.",
        tags: [
            "AI Video Production",
            "Animal Short Film",
            "Storytelling",
            "Google Flow",
            "Veo"
        ],
        keywords: [
            "cozy animal short",
            "retriever kitten video",
            "AI video production experience",
            "vertical animal story"
        ],
        tools: [
            "Google Flow",
            "Veo"
        ],
        characters: [],
        featuredVideo: {
            name: "A Golden Retriever Fell Asleep… Then a Tiny Kitten Joined Him",
            description: "A sleepy young retriever dozes off in warm afternoon sunlight before a tiny ginger tabby kitten curls up beside him.",
            thumbnailUrl: hero,
            contentUrl: video,
            duration: "PT32.323S",
            uploadDate
        },
        sections: [
            {
                id: "production-goal",
                title: "The Production Goal",
                paragraphs: [
                    "I wanted to tell a very small story in a warm afternoon living room: a young golden retriever becomes sleepy, lies down, and is joined by a tiny ginger tabby kitten that rests against his front leg. The finished piece is a 32.323-second 9:16 short with no dialogue, so the emotion has to come from posture, timing, light and the space shared by the two animals.",
                    "The finished short below keeps the original vertical composition and includes its final music mix. Playback is always initiated by the viewer."
                ],
                videos: [
                    {
                        src: video,
                        poster: hero,
                        title: "A Golden Retriever Fell Asleep… Then a Tiny Kitten Joined Him",
                        caption: "The finished 32-second vertical short, presented with its original 9:16 framing and final soundtrack.",
                        presentation: "portrait"
                    }
                ]
            },
            {
                id: "first-problem",
                title: "The First Problem: Falling Asleep Too Quickly",
                paragraphs: [
                    "In the first generations, the retriever moved from sitting to sleep too quickly. A request as simple as falling asleep still left too many physical decisions inside one short moment, and the result felt rushed instead of drowsy.",
                    "I added a separate beat before the dog lay down. The retriever first holds the seated pose while the eyelids grow heavy, the neck relaxes, and the head dips and rises with sleepiness. Giving the audience that preparation made the next movement feel earned."
                ]
            },
            {
                id: "separate-actions",
                title: "Breaking the Performance Into Several Small Actions",
                paragraphs: [
                    "I did not ask one generation to carry the whole performance. I separated it into a sleepy seated beat, a controlled movement down to the front legs, a final settling motion, the kitten's entrance, and the shared sleeping pose.",
                    "I also kept the retriever upright on the belly rather than turning the body fully onto its side. That preserved a clear front leg and open space for the kitten to enter, lean in, and settle without forcing the dog's entire body into another large transformation."
                ],
                steps: [
                    "Show the retriever growing sleepy while seated.",
                    "Lower the chest toward the front legs without rolling onto the side.",
                    "Let the dog settle before introducing a second character.",
                    "Bring the kitten into the open space beside the front leg.",
                    "Hold the shared sleeping pose with only restrained breathing and a gentle final zoom-out."
                ]
            },
            {
                id: "reduce-transformations",
                title: "Reducing Body Transformations",
                paragraphs: [
                    "I avoided having the retriever roll over and pull the kitten close with a paw because that larger interaction created more opportunities for legs and paws to change shape. Instead, the kitten performs the meaningful movement: it rubs lightly against the dog's front leg, lowers its body, and rests its head there.",
                    "In the final shot I kept movement deliberately quiet. Small breathing, a faint ear motion from the kitten, and a roughly three-to-five-percent zoom-out over eight seconds were enough to make the ending feel alive without disturbing the calm pose."
                ]
            },
            {
                id: "extend-problem",
                title: "The Problem We Encountered During Extend",
                paragraphs: [
                    "During this production, one Extend result showed a second oversized Veo mark in the extended section, separate from the smaller mark already visible in the output. This is only an observation from this production attempt; I am not treating it as a general behavior, an officially confirmed bug, or evidence of a particular policy.",
                    "I used the final frame of the previous scene that had completed normally as the starting image for an independent new video. In that result, the large additional mark did not appear, and I connected the separately generated scene during editing."
                ],
                images: [
                    {
                        src: extendCapture,
                        alt: "Extended video frame showing both a small Veo mark and a second oversized Veo mark in the lower-right corner",
                        caption: "During one Extend attempt, a second oversized Veo mark appeared in addition to the smaller mark already visible in the output.",
                        fit: "contain",
                        presentation: "portrait"
                    }
                ]
            },
            {
                id: "music-and-finish",
                title: "Music and the Final Finish",
                paragraphs: [
                    "I shaped the music around soft felt piano, acoustic guitar, a subtle music box and strings. The arrangement stays gentle so the warmth of the room remains central, then follows the final zoom-out without adding a dramatic peak that would interrupt the sleeping moment.",
                    "The finished short already contains the final music mix. The separate player below is provided only so visitors can listen to the track on its own; neither the video nor the audio starts automatically."
                ],
                audio: {
                    src: audio,
                    title: "Sunbeam Paws Lullaby",
                    description: "Listen to “Sunbeam Paws Lullaby,” the gentle instrumental track created for the finished short."
                }
            },
            {
                id: "source-files-and-selection",
                title: "What the Saved Generations Show",
                paragraphs: [
                    "The production folder preserves the final 32.323-second 1080 × 1920 H.264/AAC master alongside a 15-second 720 × 1280 intermediate scene and an 8-second kitten-cuddling result. Other retained filenames describe the retriever blinking while seated and falling asleep on the rug. Together, these files confirm that the performance was built and reviewed as separate actions before the vertical master was exported.",
                    "The accepted sequence was not chosen only because the two animals looked appealing in a still. The dog needed to finish lowering its body before the kitten entered, the front leg needed to remain readable, and the kitten needed a clear path into the frame. The ending was kept only when both bodies could hold a quiet pose without a new large transformation."
                ],
                table: {
                    title: "Evidence retained from this production",
                    headers: [
                        "Material",
                        "Measured format",
                        "What it confirms"
                    ],
                    rows: [
                        [
                            "Intermediate scene",
                            "15.000 sec · 720 × 1280",
                            "The vertical action was reviewed before the final assembly."
                        ],
                        [
                            "Kitten contact shot",
                            "8.000 sec · 720 × 1280",
                            "The second character’s entrance and contact were tested as a separate beat."
                        ],
                        [
                            "Published master",
                            "32.323 sec · 1080 × 1920",
                            "The final edit combines the approved beats in native 9:16."
                        ]
                    ]
                }
            },
            {
                id: "lessons",
                title: "What I Learned From This Production",
                paragraphs: [
                    "For an emotional short, the speed of a small action mattered more than the number of actions. Separating complex behavior into individual shots made the work easier to review, and preparing the required pose and open space in the previous scene's last frame made the kitten's entrance more practical.",
                    "When the Extend output presented a problem in this production, generating an independent new scene from a normal last frame gave me a usable alternative. The final image needed only breathing, tiny ear movement and a restrained camera move to hold the feeling."
                ],
                bullets: [
                    "Plan one readable action for each short generation.",
                    "Protect the body pose and physical space needed by the next action.",
                    "Reduce large contact gestures when they introduce unnecessary body changes.",
                    "Judge the final quiet shot by rhythm and continuity, not by the amount of motion."
                ]
            }
        ],
        faqs: [
            {
                question: "Why was the falling-asleep action split into several shots?",
                answer: "The first version moved too quickly. Separate sleepy, lowering and settling beats made the physical transition and emotional timing easier to read."
            },
            {
                question: "Did the oversized Veo mark appear in every result?",
                answer: "No such general claim is made here. It was observed in one Extend result from this production, while the independently generated scene made from the previous normal last frame did not show the large additional mark."
            },
            {
                question: "Does the separate music player add music to the video?",
                answer: "No. The finished video already contains its final soundtrack, and the separate player is a user-controlled way to hear the instrumental track on its own."
            }
        ],
        related: [
            {
                label: "Watch the Finished Short",
                title: "A Golden Retriever Fell Asleep… Then a Tiny Kitten Joined Him",
                href: "/shorts/cozy-retriever-kitten-sleep-short"
            },
            {
                label: "Meet the Cast",
                title: "Explore FourFeetz Characters",
                href: "/characters"
            },
            {
                label: "Tool Workflow",
                title: "Google Flow Complete Production Guide",
                href: "/insights/google-flow-complete-guide"
            },
            {
                label: "Related Production Story",
                title: "HARU & LUNA by the Rainy Window",
                href: "/insights/haru-luna-rainy-window-ai-pet-video"
            }
        ]
    },
    ko: {
        slug,
        published,
        updated,
        eyebrow: "FourFeetz 제작 노트",
        category: "제작 경험",
        title: "리트리버와 아기 고양이가 함께 잠드는 쇼츠 제작기",
        shortTitle: "리트리버와 아기 고양이 쇼츠 제작기",
        description: "작은 행동을 여러 신으로 나누어 32초 세로형 동물 이야기를 만들고, Extend 출력 문제를 해결한 뒤 오리지널 음악으로 마무리한 실제 제작 경험입니다.",
        hero,
        heroAlt: "따뜻한 오후 햇살 속에서 어린 골든리트리버와 아기 치즈태비 고양이가 함께 잠든 모습",
        heroFit: "contain",
        readTime: "약 10분",
        verdict: "리트리버가 졸고, 엎드리고, 자세를 잡은 다음에야 고양이가 다가와 기대도록 작은 행동을 차례로 나눈 것이 가장 따뜻하고 자연스러운 결과를 만들었습니다.",
        tags: [
            "AI 영상 제작",
            "동물 쇼츠",
            "스토리텔링",
            "Google Flow",
            "Veo"
        ],
        keywords: [
            "동물 쇼츠 제작",
            "리트리버 고양이 영상",
            "AI 영상 제작 경험",
            "세로형 동물 이야기"
        ],
        tools: [
            "Google Flow",
            "Veo"
        ],
        characters: [],
        featuredVideo: {
            name: "리트리버가 잠들자 아기 고양이가 다가왔어요",
            description: "따뜻한 오후 햇살 속에서 어린 리트리버가 잠들고 아기 치즈태비 고양이가 다가와 곁에 눕는 포근한 쇼츠입니다.",
            thumbnailUrl: hero,
            contentUrl: video,
            duration: "PT32.323S",
            uploadDate
        },
        sections: [
            {
                id: "production-goal",
                title: "제작 목표",
                paragraphs: [
                    "따뜻한 오후 햇살이 드는 거실에서 어린 골든리트리버가 졸다가 엎드리고, 아기 치즈태비 고양이가 다가와 앞다리에 기대어 함께 잠드는 아주 작은 이야기를 만들고 싶었습니다. 완성본은 대사 없는 32.323초 길이의 9:16 쇼츠이므로 감정은 자세와 타이밍, 빛과 두 동물이 나누는 공간만으로 전달해야 했습니다.",
                    "아래 완성 쇼츠는 원래의 세로 구도와 최종 음악 믹스를 그대로 담았습니다. 재생은 방문자가 직접 시작합니다."
                ],
                videos: [
                    {
                        src: video,
                        poster: hero,
                        title: "리트리버가 잠들자 아기 고양이가 다가왔어요",
                        caption: "원래의 9:16 구도와 최종 사운드트랙을 유지한 32초 완성 쇼츠입니다.",
                        presentation: "portrait"
                    }
                ]
            },
            {
                id: "first-problem",
                title: "처음 발생한 문제: 너무 빠르게 잠드는 동작",
                paragraphs: [
                    "첫 생성에서는 앉아 있던 리트리버가 잠드는 자세로 너무 빠르게 넘어갔습니다. 단순해 보이는 잠들기라는 지시 안에도 짧은 순간에 결정해야 할 신체 움직임이 많아 포근하게 졸기보다 급하게 쓰러지는 느낌이 났습니다.",
                    "그래서 엎드리기 전에 별도의 졸음 장면을 넣었습니다. 앉은 자세를 유지한 채 눈꺼풀이 무거워지고, 목의 힘이 풀리며, 고개가 천천히 내려갔다가 다시 드는 작은 동작부터 보여주었습니다. 이 준비가 생기자 다음 움직임도 자연스럽게 받아들여졌습니다."
                ]
            },
            {
                id: "separate-actions",
                title: "동작을 여러 신으로 분리한 과정",
                paragraphs: [
                    "복잡한 동작을 한 번에 생성하지 않고 앉아서 조는 장면, 앞다리 쪽으로 천천히 엎드리는 장면, 자세를 잡는 장면, 고양이의 등장, 함께 잠든 마지막 자세로 나누었습니다.",
                    "고양이가 자연스럽게 들어올 공간을 만들기 위해 리트리버가 배를 바닥에 댄 자세를 유지하게 했습니다. 몸 전체를 옆으로 눕히지 않아 앞다리와 열린 공간이 분명하게 남았고, 고양이가 들어와 기대는 동작을 별도의 큰 신체 변화 없이 이어갈 수 있었습니다."
                ],
                steps: [
                    "앉은 상태에서 리트리버가 천천히 조는 모습을 보여줍니다.",
                    "옆으로 구르지 않고 앞다리 쪽으로 가슴을 낮춥니다.",
                    "두 번째 캐릭터가 들어오기 전에 자세를 안정시킵니다.",
                    "고양이가 앞다리 옆의 열린 공간으로 들어오게 합니다.",
                    "작은 호흡과 마지막 줌아웃만 남긴 채 함께 잠든 자세를 유지합니다."
                ]
            },
            {
                id: "reduce-transformations",
                title: "신체 변형을 줄인 방법",
                paragraphs: [
                    "리트리버가 앞발로 고양이를 끌어안게 하면 다리와 발이 변형될 가능성이 커서 해당 동작은 사용하지 않았습니다. 대신 고양이가 스스로 리트리버의 앞다리에 얼굴을 가볍게 비비고, 몸을 낮춘 다음 머리를 기대어 잠들도록 만들었습니다.",
                    "마지막 장면에서는 동작을 많이 넣지 않았습니다. 두 동물의 미세한 호흡, 고양이 귀의 아주 작은 움직임과 매우 느린 줌아웃만으로 장면이 살아 있으면서도 포근한 자세가 흐트러지지 않게 했습니다."
                ]
            },
            {
                id: "extend-problem",
                title: "Extend 과정에서 겪은 문제",
                paragraphs: [
                    "이번 제작 과정의 한 Extend 결과에서 기존 출력에 보이던 작은 표시와 별도로 큰 Veo 표시가 연장 구간에 나타나는 현상을 실제로 관찰했습니다. 이는 이번 제작 시도의 관찰 내용일 뿐이며, 전체 서비스에서 항상 일어나는 현상이나 공식적으로 확인된 버그 또는 특정 정책이라고 판단하지 않았습니다.",
                    "정상적으로 완성된 이전 신의 마지막 프레임을 시작 이미지로 사용해 독립된 새 영상을 생성했습니다. 그 결과에서는 큰 추가 표시가 나타나지 않았고, 별도로 생성한 장면은 편집 과정에서 직접 연결했습니다."
                ],
                images: [
                    {
                        src: extendCapture,
                        alt: "화면 오른쪽 아래에 작은 Veo 표시와 큰 Veo 표시가 함께 나타난 연장 영상 화면",
                        caption: "한 차례의 Extend 작업에서 기존의 작은 표시와 별도로 큰 Veo 표시가 추가로 나타난 실제 출력 화면입니다.",
                        fit: "contain",
                        presentation: "portrait"
                    }
                ]
            },
            {
                id: "music-and-finish",
                title: "음악과 마무리",
                paragraphs: [
                    "음악은 부드러운 펠트 피아노, 어쿠스틱 기타, 은은한 뮤직박스와 스트링을 중심으로 구성했습니다. 거실의 따뜻함이 중심에 남도록 잔잔한 흐름을 유지하고, 잠든 장면을 깨우는 강한 절정 없이 마지막 줌아웃의 방향과 자연스럽게 맞췄습니다.",
                    "완성 쇼츠에는 이미 최종 음악이 포함되어 있습니다. 아래 플레이어는 곡만 따로 들어볼 수 있도록 제공하며 영상과 오디오는 모두 자동으로 재생되지 않습니다."
                ],
                audio: {
                    src: audio,
                    title: "Sunbeam Paws Lullaby",
                    description: "완성된 쇼츠를 위해 제작한 잔잔한 연주곡 ‘Sunbeam Paws Lullaby’를 들어보세요."
                }
            },
            {
                id: "source-files-and-selection",
                title: "보관된 생성 결과에서 확인한 제작 순서",
                paragraphs: [
                    "제작 폴더에는 32.323초 길이의 1080×1920 H.264/AAC 최종본과 함께 15초 길이의 720×1280 중간 장면, 고양이가 기대는 8초 결과가 남아 있습니다. 다른 파일명에는 앉은 리트리버의 눈 깜빡임과 러그 위에서 잠드는 동작이 구분되어 있습니다. 이를 통해 완성본을 내보내기 전에 행동을 각각 만들고 검토한 작업 순서를 확인할 수 있습니다.",
                    "최종 장면은 두 동물이 한 프레임에서 예쁘게 보인다는 이유만으로 선택하지 않았습니다. 강아지가 몸을 낮추는 동작을 먼저 끝내야 했고, 앞다리가 분명하게 보여야 했으며, 고양이가 들어올 경로가 열려 있어야 했습니다. 마지막에는 두 몸이 다시 크게 변하지 않고 조용한 자세를 유지하는 결과만 남겼습니다."
                ],
                table: {
                    title: "이번 제작에서 남은 근거 자료",
                    headers: [
                        "자료",
                        "확인된 형식",
                        "확인할 수 있는 내용"
                    ],
                    rows: [
                        [
                            "중간 장면",
                            "15.000초 · 720×1280",
                            "최종 조립 전에 세로형 동작을 따로 검토했습니다."
                        ],
                        [
                            "고양이 접촉 장면",
                            "8.000초 · 720×1280",
                            "두 번째 캐릭터의 진입과 접촉을 별도 행동으로 시험했습니다."
                        ],
                        [
                            "게시 최종본",
                            "32.323초 · 1080×1920",
                            "승인한 행동을 네이티브 9:16 편집으로 연결했습니다."
                        ]
                    ]
                }
            },
            {
                id: "lessons",
                title: "이번 제작에서 얻은 교훈",
                paragraphs: [
                    "감성적인 영상일수록 동작의 수보다 작은 동작의 속도가 중요했습니다. 복잡한 행동을 여러 신으로 분리하니 검토가 쉬워졌고, 다음 신에 필요한 자세와 공간을 이전 신의 마지막 프레임에 미리 준비하는 방식이 고양이의 등장을 만드는 데 실용적이었습니다.",
                    "이번 Extend 결과에서 문제가 생겼을 때는 정상 마지막 프레임으로 독립된 새 장면을 만드는 방식이 사용할 수 있는 대안이 되었습니다. 마지막 장면은 호흡과 작은 귀 움직임, 절제된 카메라 이동만 남겨도 충분히 따뜻했습니다."
                ],
                bullets: [
                    "짧은 생성 하나에는 눈으로 읽을 수 있는 행동 하나를 계획합니다.",
                    "다음 행동에 필요한 몸의 자세와 물리적 공간을 미리 지킵니다.",
                    "불필요한 신체 변화를 만드는 큰 접촉 동작은 줄입니다.",
                    "마지막 고요한 장면은 움직임의 양보다 리듬과 연속성으로 판단합니다."
                ]
            }
        ],
        faqs: [
            {
                question: "잠드는 동작을 여러 장면으로 나눈 이유는 무엇인가요?",
                answer: "첫 결과의 움직임이 너무 빨랐기 때문입니다. 조는 모습, 몸을 낮추는 동작과 자세를 잡는 순간을 분리해 신체 변화와 감정의 속도를 읽기 쉽게 만들었습니다."
            },
            {
                question: "큰 Veo 표시가 모든 결과에서 나타났나요?",
                answer: "그렇게 일반화하지 않습니다. 이번 제작의 한 Extend 결과에서 관찰했으며, 정상적인 이전 마지막 프레임으로 만든 독립 영상에서는 큰 추가 표시가 나타나지 않았습니다."
            },
            {
                question: "별도 음악 플레이어가 영상에 음악을 다시 더하나요?",
                answer: "아닙니다. 완성 영상에는 최종 음악이 이미 포함되어 있으며, 별도 플레이어는 방문자가 연주곡만 직접 선택해 들을 수 있도록 제공합니다."
            }
        ],
        related: [
            {
                label: "완성 쇼츠",
                title: "리트리버가 잠들자 아기 고양이가 다가왔어요",
                href: "/ko/shorts/cozy-retriever-kitten-sleep-short"
            },
            {
                label: "등장 동물",
                title: "FourFeetz 캐릭터 둘러보기",
                href: "/ko/characters"
            },
            {
                label: "도구 제작 가이드",
                title: "Google Flow 실제 제작 가이드",
                href: "/ko/insights/google-flow-complete-guide"
            },
            {
                label: "관련 제작기",
                title: "HARU와 LUNA의 비 오는 창가 제작기",
                href: "/ko/insights/haru-luna-rainy-window-ai-pet-video"
            }
        ]
    }
};
}),
"[project]/lib/experienceProductionGuides.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "experienceProductionGuideSlugs",
    ()=>experienceProductionGuideSlugs,
    "experienceProductionGuides",
    ()=>experienceProductionGuides
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$haruLunaRainyWindowInsight$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/haruLunaRainyWindowInsight.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cozyRetrieverKittenInsight$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/cozyRetrieverKittenInsight.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$calmingFireplaceRainInsight$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/calmingFireplaceRainInsight.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$haruPoriTwoCharacterInsight$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/haruPoriTwoCharacterInsight.ts [app-rsc] (ecmascript)");
;
;
;
;
const experienceProductionGuideSlugs = [
    "calming-dog-music-puppy-kitten-fireplace-rain",
    "cozy-retriever-kitten-sleep-short",
    "haru-luna-rainy-window-ai-pet-video",
    "why-fourfeetz-starts-animal-shorts-first-shot",
    "oli-swimming-scene-lessons",
    "google-flow-one-action-eight-second-scenes",
    "haru-relaxing-videos-calm-natural",
    "character-consistency-haru-ruru-milo",
    "haru-pori-two-character-scene"
];
const published = "2026-08-06";
const shared = {
    published,
    updated: published,
    category: "Production Guide"
};
const koreanShared = {
    published,
    updated: published,
    category: "제작 가이드"
};
const experienceProductionGuides = {
    "calming-dog-music-puppy-kitten-fireplace-rain": __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$calmingFireplaceRainInsight$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["calmingFireplaceRainInsight"],
    "cozy-retriever-kitten-sleep-short": __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cozyRetrieverKittenInsight$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cozyRetrieverKittenInsight"],
    "haru-luna-rainy-window-ai-pet-video": __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$haruLunaRainyWindowInsight$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["haruLunaRainyWindowGuide"],
    "haru-pori-two-character-scene": __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$haruPoriTwoCharacterInsight$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["haruPoriTwoCharacterInsight"],
    "why-fourfeetz-starts-animal-shorts-first-shot": {
        en: {
            ...shared,
            slug: "why-fourfeetz-starts-animal-shorts-first-shot",
            eyebrow: "FourFeetz Production Notes",
            title: "Why FourFeetz Starts Every Animal Short With a First Shot",
            shortTitle: "Why Every Animal Short Starts With a First Shot",
            description: "A production account of how FourFeetz uses a native 9:16 First Shot to hold character appearance, lighting and composition together before animal-character motion begins.",
            hero: "/images/shorts/ruru/ruru-tries-to-be-scary-cover.png",
            heroAlt: "RURU peeking from behind a tree in the native vertical cover frame for a published FourFeetz short",
            heroCaption: "The published RURU short cover demonstrates a native vertical composition with the face, paws, tree edge and movement space available for First Shot review.",
            heroFit: "contain",
            heroPosition: "50% 50%",
            readTime: "10 min read",
            verdict: "The First Shot is the visual contract for a FourFeetz Short. Approving identity, light and composition in one 9:16 frame removes avoidable uncertainty before motion introduces new risks.",
            tags: [
                "First Shot",
                "AI Shorts",
                "9:16 Video",
                "Character Consistency"
            ],
            keywords: [
                "animal character First Shot",
                "9:16 AI Shorts workflow",
                "vertical character consistency",
                "FourFeetz production"
            ],
            tools: [
                "AI Image",
                "AI Video"
            ],
            characters: [
                "HARU",
                "RURU",
                "MILO"
            ],
            sections: [
                {
                    id: "what-we-tested",
                    title: "What We Tested: Motion With and Without a First Shot",
                    paragraphs: [
                        "FourFeetz tested animal-character scenes by comparing two starting conditions. In one, motion began from an approved 9:16 image. In the other, the scene depended more heavily on a written description to establish the character and the setting at the same time. The second approach could still produce an attractive clip, but the opening face, fur tone, background arrangement and light direction were more likely to become new interpretations rather than continuations of an approved design.",
                        "The useful lesson was not that a First Shot guarantees a perfect result. It was that the frame makes the production question specific. Instead of asking whether a clip generally looks good, the review can ask whether HARU still has the same visible age and proportions, whether the light comes from the approved direction, and whether the action remains inside the intended vertical corridor. That makes rejection and revision faster and more consistent."
                    ],
                    note: "FourFeetz treats the First Shot as review evidence, not as a public copy of the studio’s private character system or master prompt."
                },
                {
                    id: "what-went-wrong",
                    title: "What Went Wrong Without a Stable Visual Anchor",
                    paragraphs: [
                        "When too many scene facts had to be invented during motion, small differences accumulated. A face could become older or narrower, cream fur could shift warmer or grayer, and a quiet room could gain different furniture or window geometry. These changes were not always dramatic in a single frame. They became obvious when the clip was placed beside the preceding shot or compared with the character page.",
                        "Animal characters add a second difficulty because ears, paws, tails and fur boundaries are part of both identity and motion. A vague starting pose may leave a paw hidden or place the body too close to the edge. Once movement begins, the generation must solve anatomy and framing simultaneously. A polished camera move cannot compensate if the character’s recognizable silhouette has already changed."
                    ],
                    bullets: [
                        "Face drift: age, muzzle width, eye spacing or ear placement changes during the shot.",
                        "Color drift: fur and accessory colors react differently because the lighting baseline was not fixed.",
                        "Set drift: windows, furniture, paths or horizon lines are reconstructed between related scenes."
                    ]
                },
                {
                    id: "what-worked",
                    title: "What Worked: Approve Identity, Light and Composition Together",
                    paragraphs: [
                        "The most useful First Shots were not simply clean portraits. They showed the character at the size used in the final Short, with enough room for the planned action and a background that could remain stable. FourFeetz checks the face and silhouette first, then the visible lighting direction, ground contact, screen position and safe space above ears and below moving paws.",
                        "HARU Shorts use this frame to protect young proportions and a readable face before a restrained action begins. The same logic applies to other FourFeetz characters, but the review changes with the body type: a long tail needs room to remain visible, a compact animal needs clear ground contact, and a character with a small accessory needs a scale where that detail can survive phone viewing. The frame establishes those priorities without publishing the internal character bible."
                    ],
                    steps: [
                        "Approve one native 9:16 image at the intended viewing scale.",
                        "Check identity, lighting direction, ground contact and the action corridor.",
                        "Write a concise motion instruction that continues the approved frame instead of redesigning it.",
                        "Compare the opening, middle and final video frames with the First Shot."
                    ]
                },
                {
                    id: "production-criteria",
                    title: "The Practical Criteria Used for FourFeetz Shorts",
                    paragraphs: [
                        "A First Shot is approved only when it can support motion. A beautiful pose that leaves no room for a turn, hides important paws or places the face behind interface controls is not yet a production-ready frame. FourFeetz reviews the image at phone size and asks where the character can move without forcing a camera correction or leaving the 9:16 safe area.",
                        "The frame must also agree with adjacent material. If a Short follows an existing scene, screen direction, apparent character size, time of day and environmental structure are checked before generation. This does not remove variation; expression, pose and camera distance can still change. It keeps those changes inside the same recognizable character and story world."
                    ],
                    table: {
                        title: "First Shot approval questions",
                        headers: [
                            "Layer",
                            "Review question",
                            "Reason"
                        ],
                        rows: [
                            [
                                "Character",
                                "Is the face and silhouette immediately recognizable?",
                                "Motion should not begin from an identity compromise"
                            ],
                            [
                                "Lighting",
                                "Is the source and color of light readable?",
                                "Later frames need a stable visual direction"
                            ],
                            [
                                "Composition",
                                "Can the action remain inside the 9:16 safe area?",
                                "Editing cannot restore cropped anatomy"
                            ],
                            [
                                "Environment",
                                "Are important background lines and objects settled?",
                                "Extensions need continuity evidence"
                            ]
                        ]
                    }
                },
                {
                    id: "practical-takeaway",
                    title: "Practical Takeaway: Make the First Shot Earn Its Name",
                    paragraphs: [
                        "The First Shot is valuable because it converts an abstract idea into a frame the entire production can challenge. It should be rejected if identity is weak, accepted only when it supports the intended action, and kept beside the video during review. Starting motion earlier may feel faster, but unclear visual decisions often return as repeated generations and harder edits.",
                        "FourFeetz still expects imperfect video results after approval. Limbs can drift, a face can change late, or background motion can become too strong. The difference is that the team can identify where the result departed from the approved evidence and revise the smallest failing layer. That discipline is the practical value of starting every animal Short with a First Shot."
                    ]
                }
            ],
            faqs: [
                {
                    question: "Does a First Shot guarantee character consistency?",
                    answer: "No. It provides a stable visual reference and clearer rejection criteria, but the opening, middle and final video frames still require review."
                },
                {
                    question: "Why does FourFeetz create the First Shot in 9:16?",
                    answer: "The final viewing shape determines character scale, safe areas and movement space, so the frame is designed for Shorts before motion begins."
                },
                {
                    question: "Is the First Shot the same as a character sheet?",
                    answer: "No. A character sheet describes broader identity evidence; a First Shot commits that character to one specific environment, light and composition."
                }
            ],
            related: [
                {
                    label: "Related Character",
                    title: "Meet HARU",
                    href: "/characters/haru"
                },
                {
                    label: "Published Short",
                    title: "HARU First Journey — Vertical Cut",
                    href: "/shorts/haru-first-journey-vertical-cut"
                },
                {
                    label: "Published Short",
                    title: "RURU Tries to Be Scary",
                    href: "/shorts/ruru-tries-to-be-scary"
                },
                {
                    label: "Related Guide",
                    title: "Create AI Shorts in 9:16 From the Start",
                    href: "/insights/create-ai-shorts-9-16-from-start"
                }
            ]
        },
        ko: {
            ...koreanShared,
            slug: "why-fourfeetz-starts-animal-shorts-first-shot",
            eyebrow: "FourFeetz 제작 노트",
            title: "FourFeetz가 모든 동물 캐릭터 쇼츠를 First Shot으로 시작하는 이유",
            shortTitle: "동물 캐릭터 쇼츠를 First Shot으로 시작하는 이유",
            description: "FourFeetz가 동물 캐릭터 영상의 움직임을 만들기 전에 9:16 First Shot으로 외형, 조명과 구도를 함께 고정하는 실제 제작 방식을 정리합니다.",
            hero: "/images/shorts/ruru/ruru-tries-to-be-scary-cover.png",
            heroAlt: "공개된 FourFeetz 쇼츠의 세로형 커버 프레임에서 나무 뒤를 바라보는 RURU",
            heroCaption: "공개된 RURU 쇼츠 커버는 얼굴, 발, 나무 가장자리와 움직임 공간을 함께 확인할 수 있는 네이티브 세로 구도를 보여줍니다.",
            heroFit: "contain",
            heroPosition: "50% 50%",
            readTime: "약 10분",
            verdict: "First Shot은 FourFeetz 쇼츠의 시각적 계약서입니다. 하나의 9:16 프레임에서 정체성, 빛과 구도를 먼저 승인하면 움직임이 시작된 뒤 생길 불필요한 변수를 줄일 수 있습니다.",
            tags: [
                "First Shot",
                "AI 쇼츠",
                "9:16 영상",
                "캐릭터 일관성"
            ],
            keywords: [
                "동물 캐릭터 First Shot",
                "9:16 AI 쇼츠 제작",
                "세로 영상 캐릭터 일관성",
                "FourFeetz 제작"
            ],
            tools: [
                "AI 이미지",
                "AI 영상"
            ],
            characters: [
                "HARU",
                "RURU",
                "MILO"
            ],
            sections: [
                {
                    id: "what-we-tested",
                    title: "실제로 테스트한 것: First Shot이 있을 때와 없을 때",
                    paragraphs: [
                        "FourFeetz 제작 과정에서는 승인된 9:16 이미지에서 움직임을 시작한 경우와, 글로 된 설명이 캐릭터와 환경을 동시에 정하도록 맡긴 경우를 비교했습니다. 후자도 보기 좋은 장면이 나올 수 있었지만 첫 얼굴, 털 색, 배경 배치와 빛의 방향이 승인된 디자인의 연속이라기보다 새로운 해석이 될 가능성이 더 컸습니다.",
                        "First Shot이 모든 문제를 막아준다는 뜻은 아닙니다. 대신 검토 질문을 구체적으로 만들어 주었습니다. 영상이 막연히 좋아 보이는지 묻는 대신 HARU의 나이와 비율이 같은지, 빛이 정한 방향에서 오는지, 행동이 세로형 이동 범위 안에 남는지 확인할 수 있었습니다. 덕분에 거절 이유와 다음 수정 범위도 명확해졌습니다."
                    ],
                    note: "FourFeetz는 First Shot을 검토 근거로 사용하며, 비공개 캐릭터 시스템이나 마스터 프롬프트를 공개하는 자료로 사용하지 않습니다."
                },
                {
                    id: "what-went-wrong",
                    title: "문제가 생긴 방식: 안정적인 시각 기준 없이 움직임 시작하기",
                    paragraphs: [
                        "움직임을 만드는 동안 장면의 여러 조건까지 새로 결정하게 하면 작은 차이가 누적됐습니다. 얼굴이 더 나이 들거나 좁아지고, 크림색 털이 더 노랗거나 회색으로 바뀌며, 조용한 방의 가구와 창문 구조가 달라지기도 했습니다. 한 프레임에서는 작아 보이는 차이도 앞 장면이나 캐릭터 페이지와 나란히 놓으면 분명하게 드러났습니다.",
                        "동물 캐릭터는 귀, 발, 꼬리와 털의 경계가 외형이면서 동시에 움직임의 일부라는 어려움도 있습니다. 시작 자세가 불분명하면 발이 이미 가려져 있거나 몸이 화면 가장자리에 너무 가까울 수 있습니다. 이 상태에서 영상이 시작되면 신체 구조와 구도를 동시에 해결해야 하며, 화려한 카메라 이동도 달라진 실루엣을 되돌릴 수는 없습니다."
                    ],
                    bullets: [
                        "얼굴 변화: 나이, 주둥이 폭, 눈 간격이나 귀 위치가 달라집니다.",
                        "색 변화: 조명 기준이 없어 털과 소품 색이 장면마다 다르게 반응합니다.",
                        "배경 변화: 창문, 가구, 길이나 수평선이 관련 장면 사이에서 다시 구성됩니다."
                    ]
                },
                {
                    id: "what-worked",
                    title: "효과가 있었던 방법: 외형·조명·구도를 한 번에 승인하기",
                    paragraphs: [
                        "유용한 First Shot은 깨끗한 캐릭터 초상화에 그치지 않았습니다. 최종 쇼츠에서 사용할 크기로 캐릭터를 보여주고, 행동할 공간과 유지 가능한 배경을 함께 담아야 했습니다. FourFeetz는 얼굴과 실루엣을 먼저 확인한 뒤 빛의 방향, 바닥과 발의 접촉, 화면 속 위치, 귀 위와 움직이는 발 아래의 여백을 점검합니다.",
                        "HARU 쇼츠에서는 어린 체형과 알아보기 쉬운 얼굴을 지킨 뒤 작은 행동을 시작합니다. 다른 캐릭터에도 같은 원칙을 적용하지만 몸 형태에 따라 검토 기준은 달라집니다. 긴 꼬리는 화면 안에 남을 공간이 필요하고, 작은 동물은 바닥 접촉이 분명해야 하며, 소품이 중요한 캐릭터는 휴대전화에서도 그 특징이 보이는 크기가 필요합니다."
                    ],
                    steps: [
                        "최종 시청 크기를 고려한 9:16 이미지 하나를 승인합니다.",
                        "정체성, 조명 방향, 바닥 접촉과 행동 범위를 확인합니다.",
                        "승인된 화면을 다시 설명하지 않고 다음 행동만 간결하게 지시합니다.",
                        "영상의 시작, 중간과 마지막을 First Shot과 비교합니다."
                    ]
                },
                {
                    id: "production-criteria",
                    title: "FourFeetz 쇼츠에 적용한 실무 승인 기준",
                    paragraphs: [
                        "First Shot은 실제 움직임을 감당할 수 있어야 승인됩니다. 자세가 아름다워도 움직일 공간이 없거나 중요한 발이 가려지고 얼굴이 플랫폼 UI 영역에 놓이면 아직 제작 가능한 화면이 아닙니다. 휴대전화 크기로 줄여 본 뒤 카메라 보정 없이 캐릭터가 9:16 안전 영역 안에서 행동할 수 있는지 확인합니다.",
                        "앞뒤 장면과의 관계도 중요합니다. 기존 장면에 이어지는 쇼츠라면 화면 방향, 캐릭터의 상대적 크기, 시간대와 배경 구조를 영상 생성 전에 비교합니다. 표정과 자세, 카메라 거리는 달라질 수 있지만 그 변화가 같은 캐릭터와 같은 이야기 세계 안에서 일어나도록 기준을 세웁니다."
                    ],
                    table: {
                        title: "First Shot 승인 질문",
                        headers: [
                            "항목",
                            "확인 질문",
                            "이유"
                        ],
                        rows: [
                            [
                                "캐릭터",
                                "얼굴과 실루엣을 즉시 알아볼 수 있는가?",
                                "정체성이 약한 상태에서 움직임을 시작하지 않습니다"
                            ],
                            [
                                "조명",
                                "광원의 방향과 색을 읽을 수 있는가?",
                                "이후 프레임이 이어받을 시각 방향이 필요합니다"
                            ],
                            [
                                "구도",
                                "행동이 9:16 안전 영역 안에 남는가?",
                                "편집으로 잘린 신체를 복원할 수 없습니다"
                            ],
                            [
                                "환경",
                                "중요한 배경선과 물체가 정해졌는가?",
                                "Extend에도 연속성 근거가 필요합니다"
                            ]
                        ]
                    }
                },
                {
                    id: "practical-takeaway",
                    title: "실전 핵심 정리: 이름뿐인 First Shot으로 끝내지 않기",
                    paragraphs: [
                        "First Shot의 가치는 추상적인 아이디어를 제작 전체가 검토할 수 있는 한 장의 화면으로 바꾸는 데 있습니다. 정체성이 약하면 거절하고, 행동을 담을 수 있을 때만 승인하며, 영상 검토에서도 옆에 두고 비교해야 합니다. 움직임부터 빠르게 시작하면 처음에는 시간을 아낀 것처럼 보여도 불명확한 결정이 반복 생성과 어려운 편집으로 돌아올 수 있습니다.",
                        "승인 뒤에도 완벽하지 않은 결과는 생깁니다. 발이 달라지거나 후반부 얼굴이 변하고 배경 움직임이 과해질 수 있습니다. 다만 어느 지점에서 승인된 기준을 벗어났는지 찾고 실패한 범위만 수정할 수 있습니다. 이것이 FourFeetz가 모든 동물 캐릭터 쇼츠를 First Shot으로 시작하는 실무적인 이유입니다."
                    ]
                }
            ],
            faqs: [
                {
                    question: "First Shot이 있으면 캐릭터 일관성이 항상 유지되나요?",
                    answer: "아닙니다. 안정적인 비교 기준을 제공하지만 영상의 시작, 중간과 마지막 프레임은 별도로 검토해야 합니다."
                },
                {
                    question: "왜 9:16으로 First Shot을 만드나요?",
                    answer: "최종 시청 비율이 캐릭터 크기, 안전 영역과 이동 공간을 결정하므로 움직임을 만들기 전에 쇼츠 화면으로 설계합니다."
                },
                {
                    question: "First Shot과 캐릭터 시트는 같은 자료인가요?",
                    answer: "아닙니다. 캐릭터 시트는 넓은 정체성 근거이고 First Shot은 특정 환경, 조명과 구도에 캐릭터를 배치한 장면 기준입니다."
                }
            ],
            related: [
                {
                    label: "관련 캐릭터",
                    title: "HARU 캐릭터 보기",
                    href: "/ko/characters/haru"
                },
                {
                    label: "공개 쇼츠",
                    title: "HARU First Journey — Vertical Cut",
                    href: "/ko/shorts/haru-first-journey-vertical-cut"
                },
                {
                    label: "공개 쇼츠",
                    title: "RURU Tries to Be Scary",
                    href: "/ko/shorts/ruru-tries-to-be-scary"
                },
                {
                    label: "관련 가이드",
                    title: "AI 쇼츠를 처음부터 9:16으로 제작하는 이유",
                    href: "/ko/insights/create-ai-shorts-9-16-from-start"
                }
            ]
        }
    },
    "oli-swimming-scene-lessons": {
        en: {
            ...shared,
            slug: "oli-swimming-scene-lessons",
            eyebrow: "FourFeetz Production Case Study",
            title: "What We Learned From OLI’s Swimming Scene",
            shortTitle: "What We Learned From OLI’s Swimming Scene",
            description: "A candid FourFeetz case study on unstable legs and body shape in OLI’s swimming and backstroke tests, and why simpler action produced a more convincing scene.",
            hero: "/images/insights/production/oli-creek-first-shot.png",
            heroAlt: "OLI standing on a mossy rock beside a sunlit forest stream in the approved First Shot",
            heroPosition: "50% 48%",
            readTime: "11 min read",
            verdict: "OLI’s swimming test improved when the shot stopped asking for a complete athletic performance. A stable view and one readable action protected the character better than complex full-body motion.",
            tags: [
                "OLI",
                "Animal Motion",
                "AI Video Failures",
                "Production Review"
            ],
            keywords: [
                "OLI swimming scene",
                "AI animal motion",
                "otter animation",
                "AI video body deformation"
            ],
            tools: [
                "AI Video",
                "Video Editing"
            ],
            characters: [
                "OLI"
            ],
            sections: [
                {
                    id: "what-we-tested",
                    title: "What We Tested: Swimming and Backstroke as Full-Body Actions",
                    paragraphs: [
                        "OLI is an otter, so swimming feels like an obvious action for the character. The production challenge was that an audience also knows how an otter should move through water. The first tests asked the scene to coordinate the head, spine, front paws, rear legs, tail, water surface and forward travel within one short clip. Backstroke added a second layer because the belly, legs and face remained exposed while the body rotated and floated.",
                        "The tests were reviewed as character performances, not as isolated technical demos. FourFeetz compared the opening reference with the middle and final frames, slowed the motion around kicks and turns, and watched the silhouette against the water. That review showed that a pleasant first second could hide unstable anatomy later in the take."
                    ],
                    images: [
                        {
                            src: "/images/insights/production/oli-backstroke-test.png",
                            alt: "OLI floating on his back in a clear forest stream during a FourFeetz swimming motion test",
                            caption: "Vertical production image from OLI’s swimming and backstroke test. Keeping the full body visible made it possible to review leg position, torso shape and contact with the water.",
                            fit: "contain",
                            presentation: "portrait"
                        }
                    ]
                },
                {
                    id: "what-went-wrong",
                    title: "What Went Wrong: Legs, Body Shape and Water Contact",
                    paragraphs: [
                        "The most visible problem was the rear-leg motion. During stronger kicks, a leg could change length, merge with the body or move in a rhythm that did not match forward travel. In the backstroke tests, the torso sometimes became too long or flat while the legs searched for a plausible position. The result remained recognizable as an otter in individual frames but stopped feeling like the same physical OLI in motion.",
                        "Water made those errors harder to judge and easier to overlook. Reflections and splashes could briefly hide a broken contact point, while an attractive ripple suggested realism that the body mechanics did not support. FourFeetz therefore reviewed the character silhouette separately from the water effects. If the body was not convincing without the splash, the shot was not accepted because of the splash."
                    ],
                    bullets: [
                        "Rear legs changed length or attached at an unclear point during stronger kicks.",
                        "The torso stretched or flattened when the shot combined rotation, floating and travel.",
                        "Splashes and reflections hid short anatomy failures at normal playback speed.",
                        "The face remained readable while the body stopped matching the approved OLI proportions."
                    ]
                },
                {
                    id: "what-worked",
                    title: "What Worked: One Simple Action in a Stable Composition",
                    paragraphs: [
                        "The more reliable version reduced the performance to one readable aquatic action. Instead of asking OLI to turn, accelerate, roll onto the back and kick across the frame, the shot held a stable angle and limited the movement to a gentle float, a short paddle or a restrained change in gaze. The water still communicated the setting, but it no longer competed with several simultaneous body decisions.",
                        "A stable camera also made quality review honest. With less orbiting or tracking, body length, leg placement and the orange pouch could be compared from one moment to the next. The calmer result was less spectacular on paper, yet it felt more like a deliberate OLI performance and connected more cleanly to neighboring shots."
                    ],
                    steps: [
                        "Choose the one aquatic action the audience must understand.",
                        "Use a side, three-quarter or gently elevated view that keeps the body silhouette readable.",
                        "Keep the camera fixed while testing anatomy and water contact.",
                        "Add a second small action only after the first remains stable through the full clip."
                    ]
                },
                {
                    id: "revision",
                    title: "How the Unsuccessful Takes Were Revised",
                    paragraphs: [
                        "Not every failed take required the same response. If the body remained stable and a late kick became awkward, trimming the ending could preserve the usable action. If the legs changed throughout the clip or the torso no longer matched OLI, the shot was replaced. A cut to a separately approved angle was more honest than hiding a structural problem with a longer dissolve.",
                        "The revision notes described the first visible failure rather than calling the whole video strange. That distinction mattered. A camera problem could be solved by locking the frame; an action problem by removing a turn; an anatomy problem by generating a new source. Changing one relevant layer at a time provided clearer evidence than rewriting the entire scene description."
                    ],
                    table: {
                        title: "OLI swimming review decisions",
                        headers: [
                            "Observed result",
                            "Decision",
                            "Reason"
                        ],
                        rows: [
                            [
                                "Stable body, late awkward kick",
                                "Trim and retest the edit",
                                "The usable action remains intact"
                            ],
                            [
                                "Legs drift through most of the clip",
                                "Replace the shot",
                                "Editing cannot restore anatomy"
                            ],
                            [
                                "Backstroke changes the torso shape",
                                "Redesign as a simpler float",
                                "The full-body request is carrying too much risk"
                            ],
                            [
                                "Good body, excessive camera motion",
                                "Retest with a locked camera",
                                "The performance needs a stable review baseline"
                            ]
                        ]
                    }
                },
                {
                    id: "practical-takeaway",
                    title: "Practical Takeaway: Design Animal Action for Reviewability",
                    paragraphs: [
                        "An action scene is not successful because it contains the most movement. It succeeds when the audience can read the action and continue believing in the character. For an animal body, that means preserving the silhouette, believable contact points and a consistent scale while the environment responds in a controlled way.",
                        "OLI’s tests led FourFeetz to ask a simple question before generation: can the essential body relationship be inspected throughout this shot? If the answer is no because the camera spins, limbs overlap and water effects cover the body, the scene is simplified before production. That choice saves time and usually creates a calmer, more credible result."
                    ],
                    bullets: [
                        "Keep the full body visible when limb mechanics are the main risk.",
                        "Limit the shot to one primary action and no more than one small supporting action.",
                        "Review at normal speed, reduced speed and on representative still frames.",
                        "Do not accept attractive water effects as a substitute for stable character anatomy."
                    ]
                }
            ],
            faqs: [
                {
                    question: "Why was OLI’s backstroke harder than a simple float?",
                    answer: "Backstroke exposed the torso and legs while combining rotation, buoyancy and travel, giving the generation more body relationships to solve at once."
                },
                {
                    question: "Can editing repair distorted legs?",
                    answer: "A late isolated error may be trimmed, but continuing changes in leg length, attachment or torso shape normally require a replacement shot."
                },
                {
                    question: "Should every swimming shot use a fixed camera?",
                    answer: "No, but a fixed camera is a useful baseline when anatomy and character consistency are the highest production risks."
                }
            ],
            related: [
                {
                    label: "Character Library",
                    title: "Explore FourFeetz Characters",
                    href: "/characters"
                },
                {
                    label: "Related Guide",
                    title: "Common AI Video Generation Failures",
                    href: "/insights/common-ai-video-generation-failures"
                },
                {
                    label: "Related Guide",
                    title: "Reduce Character Inconsistency",
                    href: "/insights/reduce-character-inconsistency-ai-video"
                },
                {
                    label: "All Characters",
                    title: "Explore FourFeetz Characters",
                    href: "/characters"
                }
            ]
        },
        ko: {
            ...koreanShared,
            slug: "oli-swimming-scene-lessons",
            eyebrow: "FourFeetz 제작 사례",
            title: "OLI 수영 장면에서 배운 것",
            shortTitle: "OLI 수영 장면에서 배운 것",
            description: "OLI의 수영과 배영 테스트에서 다리와 신체 형태가 어색해졌던 문제, 그리고 단순한 행동과 안정된 구도가 더 설득력 있었던 이유를 기록합니다.",
            hero: "/images/insights/production/oli-creek-first-shot.png",
            heroAlt: "햇살이 드는 숲속 개울가의 이끼 낀 바위 위에 서 있는 OLI First Shot",
            heroPosition: "50% 48%",
            readTime: "약 11분",
            verdict: "OLI 수영 장면은 완전한 운동 동작을 한 번에 요구하지 않을 때 좋아졌습니다. 안정된 시점과 하나의 읽기 쉬운 행동이 복잡한 전신 움직임보다 캐릭터를 잘 지켰습니다.",
            tags: [
                "OLI",
                "동물 움직임",
                "AI 영상 실패",
                "제작 검토"
            ],
            keywords: [
                "OLI 수영 장면",
                "AI 동물 움직임",
                "수달 애니메이션",
                "AI 영상 신체 변형"
            ],
            tools: [
                "AI 영상",
                "영상 편집"
            ],
            characters: [
                "OLI"
            ],
            sections: [
                {
                    id: "what-we-tested",
                    title: "실제로 테스트한 것: 전신 수영과 배영 동작",
                    paragraphs: [
                        "OLI는 수달이기 때문에 수영은 자연스럽게 떠올릴 수 있는 행동입니다. 하지만 시청자도 수달이 물에서 어떻게 움직여야 하는지 알고 있다는 점이 제작 난도를 높였습니다. 첫 테스트는 짧은 장면 안에서 머리, 척추, 앞발, 뒷다리, 꼬리, 수면과 전진을 함께 움직이도록 구성했습니다. 배영은 몸을 돌린 상태에서 배와 다리, 얼굴이 모두 보인다는 어려움까지 더해졌습니다.",
                        "이 테스트는 기술 시연이 아니라 OLI의 연기로 검토했습니다. 시작 기준 이미지와 중간·마지막 프레임을 비교하고, 발차기와 회전 구간을 느리게 재생하며, 물을 배경으로 한 실루엣을 따로 확인했습니다. 첫 1초가 자연스러워도 뒤에서 신체 구조가 무너질 수 있다는 점이 분명했습니다."
                    ],
                    images: [
                        {
                            src: "/images/insights/production/oli-backstroke-test.png",
                            alt: "FourFeetz 수영 동작 테스트에서 맑은 숲속 개울에 배영 자세로 떠 있는 OLI",
                            caption: "OLI 수영·배영 테스트의 세로형 제작 이미지입니다. 전신을 화면에 유지해 다리 위치, 몸통 형태와 물의 접촉을 함께 검토했습니다.",
                            fit: "contain",
                            presentation: "portrait"
                        }
                    ]
                },
                {
                    id: "what-went-wrong",
                    title: "문제가 생긴 부분: 다리 움직임·몸 형태·물과의 접촉",
                    paragraphs: [
                        "가장 눈에 띈 문제는 뒷다리였습니다. 강하게 발을 찰 때 다리 길이가 달라지거나 몸과 합쳐지고, 전진 속도와 맞지 않는 리듬으로 움직이는 결과가 나왔습니다. 배영에서는 회전과 부유를 함께 해결하는 동안 몸통이 너무 길거나 납작해지기도 했습니다. 한 프레임에서는 수달로 보이지만 움직임 전체에서는 같은 OLI의 몸으로 느껴지지 않았습니다.",
                        "물은 오류를 숨기면서 판단을 어렵게 했습니다. 반사와 물보라가 잘못된 접촉 지점을 잠깐 가렸고, 보기 좋은 물결이 실제보다 더 자연스러운 인상을 만들었습니다. FourFeetz는 물 효과와 캐릭터 실루엣을 분리해 검토했습니다. 물보라를 제외했을 때 몸이 설득력 없다면 물보라가 좋다는 이유로 장면을 승인하지 않았습니다."
                    ],
                    bullets: [
                        "강한 발차기에서 뒷다리 길이와 몸에 붙는 위치가 달라졌습니다.",
                        "회전, 부유와 전진을 함께 요구하면 몸통이 늘어나거나 납작해졌습니다.",
                        "물보라와 반사가 짧은 신체 오류를 정상 속도에서 가렸습니다.",
                        "얼굴은 맞아도 몸이 승인된 OLI 비율에서 벗어나는 결과가 있었습니다."
                    ]
                },
                {
                    id: "what-worked",
                    title: "효과가 있었던 방법: 안정된 구도에서 한 가지 행동만 보여주기",
                    paragraphs: [
                        "더 안정적인 버전은 물속 행동을 하나로 줄였습니다. OLI가 방향을 바꾸고 속도를 높이며 배영으로 돌아누워 화면을 가로지르게 하지 않고, 고정된 각도에서 천천히 뜨기, 짧게 물을 젓기 또는 시선을 조금 바꾸는 행동만 사용했습니다. 물은 장소를 보여주되 여러 신체 결정을 동시에 요구하지 않게 했습니다.",
                        "카메라를 안정시키면 검토도 솔직해졌습니다. 회전과 추적을 줄인 상태에서 몸 길이, 다리 위치와 주황색 파우치가 처음부터 끝까지 같은지 비교할 수 있었습니다. 설명만 보면 덜 화려한 장면이지만 OLI가 의도적으로 행동하는 느낌이 강했고 앞뒤 장면에도 더 깨끗하게 이어졌습니다."
                    ],
                    steps: [
                        "시청자가 반드시 이해해야 할 물속 행동 하나를 정합니다.",
                        "몸의 실루엣이 보이는 측면이나 3/4 시점을 선택합니다.",
                        "신체와 물의 접촉을 확인하는 동안 카메라를 고정합니다.",
                        "첫 행동이 전체 클립에서 안정된 뒤 작은 보조 행동 하나만 추가합니다."
                    ]
                },
                {
                    id: "revision",
                    title: "완벽하지 않았던 결과를 수정한 기준",
                    paragraphs: [
                        "실패한 결과를 모두 같은 방식으로 처리하지는 않았습니다. 몸이 안정적이고 마지막 발차기만 어색하면 끝부분을 잘라 사용 가능한 행동을 살릴 수 있었습니다. 반대로 다리가 영상 전체에서 달라지거나 몸통이 OLI의 형태를 잃으면 장면을 교체했습니다. 긴 디졸브로 구조 문제를 숨기기보다 별도로 승인한 각도로 컷을 나누는 편이 더 정직했습니다.",
                        "수정 기록에는 영상 전체가 이상하다고 적는 대신 처음 보인 실패를 적었습니다. 카메라 문제는 고정 구도로, 행동 문제는 회전 제거로, 신체 문제는 새로운 원본 제작으로 대응했습니다. 장면 설명 전체를 다시 쓰지 않고 관련 조건 하나만 바꾸면 어느 선택이 실제 개선을 만들었는지 확인하기 쉬웠습니다."
                    ],
                    table: {
                        title: "OLI 수영 장면의 수정 판단",
                        headers: [
                            "확인된 결과",
                            "선택",
                            "이유"
                        ],
                        rows: [
                            [
                                "몸은 안정적이고 마지막 발차기만 어색함",
                                "자른 뒤 편집 재확인",
                                "사용 가능한 행동이 남습니다"
                            ],
                            [
                                "영상 대부분에서 다리가 달라짐",
                                "장면 교체",
                                "편집으로 신체 구조를 복원할 수 없습니다"
                            ],
                            [
                                "배영 중 몸통 형태가 바뀜",
                                "단순한 부유 동작으로 재설계",
                                "전신 동작의 부담이 너무 큽니다"
                            ],
                            [
                                "몸은 좋지만 카메라 이동이 과함",
                                "고정 카메라로 다시 테스트",
                                "안정적인 검토 기준이 필요합니다"
                            ]
                        ]
                    }
                },
                {
                    id: "practical-takeaway",
                    title: "실전 핵심 정리: 검토할 수 있는 동물 액션 설계하기",
                    paragraphs: [
                        "액션 장면은 움직임이 많다고 성공하는 것이 아닙니다. 시청자가 행동을 이해하면서 같은 캐릭터라고 계속 믿을 수 있어야 합니다. 동물 신체에서는 실루엣, 설득력 있는 접촉 지점과 일정한 크기를 지키고 환경 반응은 통제된 범위 안에 두는 것이 중요했습니다.",
                        "OLI 테스트 이후 FourFeetz는 생성 전에 핵심 신체 관계를 장면 전체에서 확인할 수 있는지 묻습니다. 카메라가 회전하고 다리가 겹치며 물 효과가 몸을 가려 확인하기 어렵다면 제작 전에 행동을 단순화합니다. 이 선택이 반복 생성을 줄이고 더 차분하면서 믿을 수 있는 결과를 만들었습니다."
                    ],
                    bullets: [
                        "팔다리 움직임이 가장 큰 위험이면 전신이 보이게 구성합니다.",
                        "주된 행동 하나와 작은 보조 행동 하나까지만 사용합니다.",
                        "정상 속도, 느린 속도와 대표 프레임에서 각각 확인합니다.",
                        "좋은 물 효과를 불안정한 신체 구조의 대체물로 승인하지 않습니다."
                    ]
                }
            ],
            faqs: [
                {
                    question: "OLI의 배영이 단순히 뜨는 장면보다 어려웠던 이유는 무엇인가요?",
                    answer: "몸통과 다리가 모두 보이는 상태에서 회전, 부력과 전진을 함께 해결해야 했기 때문입니다."
                },
                {
                    question: "편집으로 어색한 다리를 고칠 수 있나요?",
                    answer: "끝부분의 짧은 오류는 자를 수 있지만 다리 길이, 연결 위치나 몸통 형태가 계속 바뀌면 장면을 교체해야 합니다."
                },
                {
                    question: "수영 장면은 항상 카메라를 고정해야 하나요?",
                    answer: "항상 그렇지는 않지만 신체 구조와 정체성이 가장 큰 위험일 때 고정 카메라가 유용한 기준이 됩니다."
                }
            ],
            related: [
                {
                    label: "캐릭터 라이브러리",
                    title: "FourFeetz 캐릭터 보기",
                    href: "/ko/characters"
                },
                {
                    label: "관련 가이드",
                    title: "AI 영상 생성 실패 사례",
                    href: "/ko/insights/common-ai-video-generation-failures"
                },
                {
                    label: "관련 가이드",
                    title: "캐릭터 일관성 문제 줄이기",
                    href: "/ko/insights/reduce-character-inconsistency-ai-video"
                },
                {
                    label: "캐릭터 전체",
                    title: "FourFeetz 캐릭터 둘러보기",
                    href: "/ko/characters"
                }
            ]
        }
    },
    "google-flow-one-action-eight-second-scenes": {
        en: {
            ...shared,
            slug: "google-flow-one-action-eight-second-scenes",
            eyebrow: "FourFeetz Workflow",
            title: "Our Google Flow Workflow: One Clear Action per 8-Second Scene",
            shortTitle: "One Clear Action per 8-Second Google Flow Scene",
            description: "How FourFeetz plans one readable action for the first eight seconds, holds the camera steady and uses Extend only after the final pose can support the next beat.",
            hero: "/images/works/haru-first-journey/gallery/first-step.png",
            heroAlt: "HARU placing one paw outside an open car in a published First Journey film frame",
            heroCaption: "A published HARU production frame isolates one readable action—the first step from the car—so body mechanics, direction and the next edit beat can be reviewed together.",
            heroPosition: "50% 50%",
            readTime: "12 min read",
            verdict: "Google Flow became more dependable for FourFeetz when each eight-second scene had one destination. Extend then continued a stable performance instead of rescuing an overloaded first clip.",
            tags: [
                "Google Flow",
                "Extend",
                "8-Second Scene",
                "AI Video Workflow"
            ],
            keywords: [
                "Google Flow workflow",
                "8 second AI video",
                "Google Flow Extend",
                "one action video prompt"
            ],
            tools: [
                "Google Flow",
                "CapCut"
            ],
            characters: [
                "HARU",
                "RURU",
                "OLI"
            ],
            sections: [
                {
                    id: "what-we-tested",
                    title: "What We Tested: One Long Performance Versus One Clear Action",
                    paragraphs: [
                        "Early scene plans often read well as a sentence: a character enters, notices an object, turns, reacts and moves toward a new destination. Inside an eight-second generation, however, that sentence becomes several anatomy, timing and camera problems. FourFeetz compared those overloaded plans with scenes built around one observable action and a clear final pose.",
                        "The simpler scene did not have to be motionless. HARU could take a few careful steps while breathing and blinking, or RURU could peek out and make one small retreat. The difference was that every supporting movement belonged to the same story beat. The final second no longer had to rush through an unfinished reaction merely to satisfy the written list of events."
                    ]
                },
                {
                    id: "what-went-wrong",
                    title: "What Went Wrong: Too Many Body and Camera Changes",
                    paragraphs: [
                        "When a scene combined a large posture change, travel across the frame and a camera move, legs and paws were more likely to lose structure. Faces could also drift during a fast turn or after a brief exit from the composition. Even when the middle looked energetic, the last frame often landed on an unbalanced pose that was difficult for Extend to continue.",
                        "Unplanned camera motion made the same problem harder to diagnose. A push-in or orbit changed character scale, viewing angle, background geometry and light at once. Stabilizing the finished clip could reduce shake, but it could not restore the original body proportions or reconstruct the environment that had changed during the move."
                    ],
                    bullets: [
                        "Several story beats competed for the same eight seconds.",
                        "Large turns and travel increased paw, leg and face drift.",
                        "The last pose was rushed or physically unbalanced.",
                        "Camera movement hid the first point where continuity failed."
                    ]
                },
                {
                    id: "what-worked",
                    title: "What Worked: Lock the Camera and Give the Scene One Destination",
                    paragraphs: [
                        "FourFeetz now defines the first eight seconds with one primary action, one end state and a restrained camera. A character may perform the action once or repeat a small motion twice when that repetition is natural, but the shot does not introduce a second major event. The fixed or gently controlled camera leaves more of the generation’s effort available for the character and makes the result easier to compare with the First Shot.",
                        "The action is written as a continuation of visible evidence. The approved environment, light and character appearance are not reinvented in a long block of new description. The instruction identifies what happens next, what remains still and where the performance should settle. This protects continuity without exposing the studio’s private master prompts or internal settings."
                    ],
                    steps: [
                        "Describe one action that can be recognized without captions.",
                        "Choose the stable pose or quiet state that should end the first eight seconds.",
                        "Keep the camera fixed unless its movement is the main story action.",
                        "Review the final second before deciding whether Extend is appropriate."
                    ]
                },
                {
                    id: "extend",
                    title: "How Extend Is Used After the First Eight Seconds",
                    paragraphs: [
                        "Extend works best when the last frame contains usable evidence: a balanced body, a readable face, visible limbs and a camera that has completed its move. The next instruction continues the same action or begins one modest follow-up beat. It does not ask for a new location, a dramatic angle change and a different body pose at the same time.",
                        "The join is checked at normal speed, without sound and frame by frame. FourFeetz compares face, age, ears, paws, accessories, background lines, shadow direction and camera speed across the handoff. If Extend returns a smooth motion with a different character, the take is rejected. Visual continuity is part of the performance, not a finishing detail."
                    ],
                    table: {
                        title: "Extend decision guide",
                        headers: [
                            "End of first clip",
                            "Next step",
                            "Reason"
                        ],
                        rows: [
                            [
                                "Balanced pose, same action continues",
                                "Use Extend",
                                "The last frame can support continuation"
                            ],
                            [
                                "Large posture change is unfinished",
                                "Regenerate or trim first",
                                "Extend would inherit unstable anatomy"
                            ],
                            [
                                "New location or camera angle",
                                "Create a separate First Shot",
                                "The scene needs new visual evidence"
                            ],
                            [
                                "Identity changed before the end",
                                "Replace the failing source",
                                "A smooth join cannot restore the character"
                            ]
                        ]
                    }
                },
                {
                    id: "practical-takeaway",
                    title: "Practical Takeaway: Keep an Honest Record of Imperfect Results",
                    paragraphs: [
                        "This workflow did not make every generation usable. Some clips began correctly and developed a different face near the end. Others kept the character but added unwanted camera drift or left a paw in an unstable position. FourFeetz recorded the first failure, then decided whether the usable portion could be trimmed, whether the action needed to be simplified, or whether the entire shot required replacement.",
                        "CapCut supports the final assembly, timing, short transitions and loop checks, but it is not treated as a repair tool for broken anatomy. A clean edit can connect two valid clips; it cannot make an invalid body correct. The practical lesson is to give each eight-second scene a job it can complete and let editing refine successful material rather than conceal failed generation."
                    ]
                }
            ],
            faqs: [
                {
                    question: "Does one action mean the character must remain almost still?",
                    answer: "No. Breathing, blinking, a small gaze change or a second restrained repetition can support the primary action without creating another story beat."
                },
                {
                    question: "When should FourFeetz use Extend?",
                    answer: "When the action, environment and camera genuinely continue from a stable final pose with consistent character identity."
                },
                {
                    question: "Can CapCut fix a bad Extend result?",
                    answer: "It can refine timing and connect valid clips, but it cannot repair a changed face, malformed limb or rebuilt environment."
                }
            ],
            related: [
                {
                    label: "Related Guide",
                    title: "Extend AI Video Scenes in Google Flow",
                    href: "/insights/extend-ai-video-scenes-google-flow"
                },
                {
                    label: "Production Example",
                    title: "HARU — Snowy Hearth Nap",
                    href: "/works/haru-snowy-hearth-nap"
                },
                {
                    label: "Related Character",
                    title: "Meet HARU",
                    href: "/characters/haru"
                },
                {
                    label: "All Videos",
                    title: "Watch FourFeetz Videos",
                    href: "/videos"
                }
            ]
        },
        ko: {
            ...koreanShared,
            slug: "google-flow-one-action-eight-second-scenes",
            eyebrow: "FourFeetz 제작 방식",
            title: "Google Flow 제작 방식: 8초 장면에는 한 가지 행동만",
            shortTitle: "Google Flow 8초 장면에는 한 가지 행동만",
            description: "FourFeetz가 첫 8초에 하나의 행동을 집중시키고 카메라를 안정적으로 유지한 뒤, 마지막 자세가 준비됐을 때 Extend로 이어가는 제작 방식을 설명합니다.",
            hero: "/images/works/haru-first-journey/gallery/first-step.png",
            heroAlt: "공개된 First Journey 필름 프레임에서 자동차 밖으로 한 발을 내딛는 HARU",
            heroCaption: "공개된 HARU 제작 프레임은 자동차에서 내딛는 한 가지 행동을 분명히 보여 주어 신체 움직임, 방향과 다음 편집 장면을 함께 검토할 수 있습니다.",
            heroPosition: "50% 50%",
            readTime: "약 12분",
            verdict: "FourFeetz의 Google Flow 결과는 8초 장면마다 하나의 도착점을 정했을 때 안정됐습니다. Extend는 과도한 첫 장면을 복구하는 기능이 아니라 안정된 연기를 이어가는 방식으로 사용했습니다.",
            tags: [
                "Google Flow",
                "Extend",
                "8초 장면",
                "AI 영상 제작"
            ],
            keywords: [
                "Google Flow 제작 방식",
                "8초 AI 영상",
                "Google Flow Extend",
                "한 가지 행동 영상"
            ],
            tools: [
                "Google Flow",
                "CapCut"
            ],
            characters: [
                "HARU",
                "RURU",
                "OLI"
            ],
            sections: [
                {
                    id: "what-we-tested",
                    title: "실제로 테스트한 것: 긴 연기와 한 가지 분명한 행동",
                    paragraphs: [
                        "초기 장면 계획은 문장으로 읽으면 자연스러웠습니다. 캐릭터가 들어오고, 물체를 발견하고, 몸을 돌려 반응한 뒤 새로운 목적지로 움직이는 식입니다. 하지만 8초 생성 안에서는 이 문장이 여러 신체 구조, 타이밍과 카메라 문제로 나뉘었습니다. FourFeetz는 이런 계획과 하나의 눈에 보이는 행동, 분명한 마지막 자세를 가진 장면을 비교했습니다.",
                        "단순한 장면이 멈춰 있어야 한다는 뜻은 아닙니다. HARU가 몇 걸음 천천히 움직이며 호흡하고 눈을 깜빡이거나, RURU가 몸을 내밀어 한 번 보고 조금 물러날 수 있습니다. 중요한 차이는 모든 보조 움직임이 같은 이야기 순간에 속한다는 점입니다. 마지막 1초가 적어 둔 사건을 모두 끝내기 위해 급하게 무너지지 않았습니다."
                    ]
                },
                {
                    id: "what-went-wrong",
                    title: "문제가 생긴 방식: 많은 신체 변화와 카메라 이동",
                    paragraphs: [
                        "큰 자세 변화, 화면을 가로지르는 이동과 카메라 움직임을 함께 넣으면 다리와 발 구조가 달라질 가능성이 커졌습니다. 빠르게 몸을 돌리거나 화면 밖으로 잠깐 나갔다 돌아올 때 얼굴도 바뀔 수 있었습니다. 중간 장면이 활기차 보여도 마지막 프레임이 균형을 잃으면 Extend가 이어가기 어려웠습니다.",
                        "계획하지 않은 카메라 이동은 실패 원인을 찾기도 어렵게 했습니다. 줌인이나 회전은 캐릭터 크기, 보는 각도, 배경 구조와 조명을 한 번에 바꿉니다. 완성 영상의 흔들림을 줄일 수는 있어도 이동 중 달라진 신체 비율과 새로 구성된 배경을 원래대로 복원할 수는 없었습니다."
                    ],
                    bullets: [
                        "여러 이야기 사건이 같은 8초 안에서 경쟁했습니다.",
                        "큰 회전과 이동이 발, 다리와 얼굴 변화를 늘렸습니다.",
                        "마지막 자세가 급하게 끝나거나 물리적으로 불안정했습니다.",
                        "카메라 이동이 연속성이 처음 깨진 지점을 가렸습니다."
                    ]
                },
                {
                    id: "what-worked",
                    title: "효과가 있었던 방법: 카메라를 고정하고 한 가지 도착점 정하기",
                    paragraphs: [
                        "FourFeetz는 첫 8초에 하나의 주된 행동, 하나의 마지막 상태와 절제된 카메라를 정합니다. 자연스러운 경우 같은 작은 행동을 두 번 반복할 수 있지만 두 번째 큰 사건은 넣지 않습니다. 고정되거나 천천히 통제된 카메라는 생성이 캐릭터에 집중하도록 돕고 결과를 First Shot과 비교하기도 쉽게 했습니다.",
                        "행동 지시는 화면에 이미 보이는 근거의 연속으로 작성합니다. 승인된 환경, 조명과 캐릭터 외형을 긴 새로운 설명으로 다시 만들지 않습니다. 다음에 일어날 행동, 움직이지 않아야 할 요소와 연기가 도착할 상태를 간결하게 정합니다. 이 원칙은 비공개 마스터 프롬프트나 내부 설정값을 공개하지 않고도 설명할 수 있는 제작 기준입니다."
                    ],
                    steps: [
                        "자막 없이도 알아볼 수 있는 행동 하나를 정합니다.",
                        "첫 8초가 끝날 안정적인 자세나 조용한 상태를 고릅니다.",
                        "카메라 움직임 자체가 핵심 행동이 아니라면 고정합니다.",
                        "Extend를 결정하기 전에 마지막 1초를 검토합니다."
                    ]
                },
                {
                    id: "extend",
                    title: "첫 8초 뒤에 Extend를 연결하는 기준",
                    paragraphs: [
                        "Extend는 마지막 프레임에 이어받을 정보가 있을 때 가장 안정적이었습니다. 몸의 균형이 잡히고 얼굴과 팔다리가 보이며 카메라 이동이 끝난 상태입니다. 다음 지시는 같은 행동을 계속하거나 작은 후속 행동 하나를 시작합니다. 새로운 장소, 큰 각도 변화와 다른 몸 자세를 동시에 요구하지 않습니다.",
                        "연결부는 정상 속도, 소리를 끈 상태와 프레임 단위로 확인합니다. 얼굴, 나이, 귀, 발, 소품, 배경선, 그림자 방향과 카메라 속도를 비교합니다. 움직임이 부드러워도 다른 캐릭터가 된 결과는 사용하지 않습니다. 시각적 연속성은 후반 장식이 아니라 캐릭터 연기의 일부입니다."
                    ],
                    table: {
                        title: "Extend 선택 기준",
                        headers: [
                            "첫 클립의 끝",
                            "다음 선택",
                            "이유"
                        ],
                        rows: [
                            [
                                "안정된 자세에서 같은 행동이 계속됨",
                                "Extend 사용",
                                "마지막 프레임이 연속 동작을 지지합니다"
                            ],
                            [
                                "큰 자세 변화가 끝나지 않음",
                                "먼저 재생성하거나 자르기",
                                "불안정한 신체를 이어받게 됩니다"
                            ],
                            [
                                "새 장소 또는 카메라 각도",
                                "별도 First Shot 제작",
                                "새로운 시각 근거가 필요합니다"
                            ],
                            [
                                "끝나기 전에 정체성이 달라짐",
                                "실패한 원본 교체",
                                "부드러운 연결도 캐릭터를 복원하지 못합니다"
                            ]
                        ]
                    }
                },
                {
                    id: "practical-takeaway",
                    title: "실전 핵심 정리: 완벽하지 않았던 결과도 정확히 기록하기",
                    paragraphs: [
                        "이 방식도 모든 결과를 사용 가능하게 만들지는 않았습니다. 처음에는 맞지만 끝에서 얼굴이 달라진 영상이 있었고, 캐릭터는 유지됐지만 불필요한 카메라 이동이 생기거나 발이 불안정한 자세로 끝나는 경우도 있었습니다. FourFeetz는 처음 실패한 지점을 기록하고 사용 가능한 범위를 자를지, 행동을 더 단순하게 할지, 전체 장면을 교체할지 결정했습니다.",
                        "CapCut은 최종 조립, 타이밍, 짧은 전환과 루프 확인에 사용하지만 잘못된 신체를 고치는 도구로 다루지 않습니다. 깨끗한 편집은 정상인 두 클립을 이어줄 수 있지만 잘못된 몸을 올바르게 만들 수는 없습니다. 각 8초 장면에 완수할 수 있는 한 가지 역할을 주고, 편집은 성공한 재료를 다듬는 데 사용하는 것이 핵심입니다."
                    ]
                }
            ],
            faqs: [
                {
                    question: "한 가지 행동이면 캐릭터가 거의 움직이지 않아야 하나요?",
                    answer: "아닙니다. 호흡, 눈 깜빡임, 작은 시선 변화나 같은 행동의 절제된 반복은 새로운 사건을 만들지 않으면서 주된 행동을 도울 수 있습니다."
                },
                {
                    question: "FourFeetz는 언제 Extend를 사용하나요?",
                    answer: "안정된 마지막 자세에서 캐릭터 정체성, 행동, 환경과 카메라가 실제로 이어질 때 사용합니다."
                },
                {
                    question: "CapCut으로 실패한 Extend 결과를 고칠 수 있나요?",
                    answer: "타이밍과 정상 클립의 연결은 보완할 수 있지만 달라진 얼굴, 잘못된 팔다리와 바뀐 환경은 복원할 수 없습니다."
                }
            ],
            related: [
                {
                    label: "관련 가이드",
                    title: "Google Flow에서 장면을 연장하는 방법",
                    href: "/ko/insights/extend-ai-video-scenes-google-flow"
                },
                {
                    label: "실제 제작 영상",
                    title: "HARU — Snowy Hearth Nap",
                    href: "/ko/films/haru-snowy-hearth-nap"
                },
                {
                    label: "관련 캐릭터",
                    title: "HARU 캐릭터 보기",
                    href: "/ko/characters/haru"
                },
                {
                    label: "전체 영상",
                    title: "FourFeetz 영상 보기",
                    href: "/ko/videos"
                }
            ]
        }
    },
    "haru-relaxing-videos-calm-natural": {
        en: {
            ...shared,
            slug: "haru-relaxing-videos-calm-natural",
            eyebrow: "FourFeetz Relax Moments",
            title: "How We Keep HARU Relaxing Videos Calm and Natural",
            shortTitle: "How HARU Relaxing Videos Stay Calm and Natural",
            description: "A FourFeetz production guide to resting poses, breathing, blinking, stable framing and the limited role CapCut plays in finishing HARU’s relaxing video loops.",
            hero: "/images/works/haru-relax-moments-ep03/first-shot.webp",
            heroAlt: "HARU resting beside a teddy bear near a warm fireplace in a published FourFeetz relaxing video",
            readTime: "11 min read",
            verdict: "HARU feels calm when the scene protects a comfortable resting pose and lets breathing, blinking and quiet environmental motion carry the time. The loop begins in production and is only finished in the edit.",
            tags: [
                "HARU",
                "Relaxing Video",
                "Seamless Loop",
                "CapCut"
            ],
            keywords: [
                "HARU relaxing video",
                "AI video breathing loop",
                "CapCut seamless loop",
                "calm animal animation"
            ],
            tools: [
                "Google Flow",
                "CapCut"
            ],
            characters: [
                "HARU"
            ],
            sections: [
                {
                    id: "what-we-tested",
                    title: "What We Tested: Quiet Performance Instead of Visible Plot",
                    paragraphs: [
                        "A relaxing video creates a different production problem from a narrative Short. The scene needs enough movement to feel alive, but a strong before-and-after action can make the viewer wait for a reset. FourFeetz tested HARU resting with larger changes such as standing, turning and settling again, then compared those takes with a comfortable pose supported by breathing, blinking and a small head or ear adjustment.",
                        "The restrained version held attention through atmosphere rather than event. HARU could remain recognizably awake or sleepy without repeatedly changing state. The fireplace, window and room provided context, but their motion stayed weaker than the character’s subtle breathing. This created a scene that could continue for several cycles without making HARU look trapped in a repeated task."
                    ]
                },
                {
                    id: "what-went-wrong",
                    title: "What Went Wrong: Large Pose Changes Broke the Calm",
                    paragraphs: [
                        "When HARU lifted the body, turned and lowered the head within one short source clip, the beginning and ending no longer shared a compatible silhouette. A dissolve between those states produced a transparent double body, sliding paws or a face that briefly appeared twice. Extending the transition made the ghosting softer but also longer and more noticeable.",
                        "Large movement could also disturb identity before the edit. The head-to-body ratio, ear position or collar could change while the model solved a new pose. A warm, attractive room did not make those changes acceptable. FourFeetz returned to the source and simplified the performance rather than asking a long crossfade to hide a structural difference."
                    ],
                    bullets: [
                        "Standing or turning created incompatible first and final silhouettes.",
                        "Paw placement shifted when the body settled into a new pose.",
                        "Long dissolves exposed two faces, ears or bodies at once.",
                        "Changing light or fireplace intensity revealed the restart before the character did."
                    ]
                },
                {
                    id: "what-worked",
                    title: "What Worked: Resting Pose, Blinking and Breathing",
                    paragraphs: [
                        "The reliable approach begins with a First Shot that already contains the final emotional state: HARU is comfortable, supported by the floor or cushion, and framed so the face, paws and collar remain readable. The motion instruction then adds small changes that can return near their starting condition. Breathing gives the body a slow rhythm, blinking prevents the face from feeling frozen, and a restrained ear movement can add life without changing the pose.",
                        "The camera remains fixed and environmental motion is isolated. In the snowy fireplace production, the fire could move gently and snow remained outside the closed window. Keeping those layers controlled prevented the room from becoming busier than HARU and made it easier to identify whether a flicker belonged to the intended ambience or to a continuity failure."
                    ],
                    steps: [
                        "Approve a comfortable pose that can be held for the entire source clip.",
                        "Choose breathing or blinking as the primary repeating motion.",
                        "Keep camera, background geometry and light direction stable.",
                        "Review face, ears, paws and collar through several repeated cycles."
                    ]
                },
                {
                    id: "capcut",
                    title: "Where CapCut Helps—and Where It Does Not",
                    paragraphs: [
                        "FourFeetz uses CapCut to assemble the final timeline, compare nearby in and out points, adjust a short dissolve, balance ambience and check repeated playback. The generated clip’s first and last frames are not assumed to be the best loop points. Trimming inward often removes the setup or the moment where HARU’s pose begins to drift.",
                        "CapCut improves a loop only when the source regions are already compatible. It can soften a small breathing or fur difference and align audio ambience, but it cannot repair a changed face, missing paw or different light direction. When overlap creates duplication, the response is to choose new points, shorten the usable take or replace the source—not to keep extending the dissolve."
                    ],
                    table: {
                        title: "Editing decision for a HARU relaxing loop",
                        headers: [
                            "Difference at the join",
                            "CapCut response",
                            "Production decision"
                        ],
                        rows: [
                            [
                                "Small breathing phase difference",
                                "Short dissolve and timing adjustment",
                                "Keep if identity remains stable"
                            ],
                            [
                                "Audio click or level jump",
                                "Crossfade and rebalance ambience",
                                "Review with repeated playback"
                            ],
                            [
                                "Large head or paw position change",
                                "Do not lengthen the dissolve",
                                "Choose new points or replace the clip"
                            ],
                            [
                                "Different face or collar",
                                "No editorial repair",
                                "Reject the source"
                            ]
                        ]
                    }
                },
                {
                    id: "practical-takeaway",
                    title: "Practical Takeaway: Calm Is Built From Controlled Change",
                    paragraphs: [
                        "Not every HARU take became a finished loop. Some were shortened because the final posture drifted; others were replaced because the overlap doubled a face or moved the paws. A few useful clips needed several nearby edit points tested before the breathing rhythm felt continuous. FourFeetz records those revisions because a relaxing result can hide a very selective production process.",
                        "The finished video should make the technique disappear. The viewer notices a warm room, a resting puppy and time passing gently—not the restart. That outcome comes from limiting change at the source, checking several cycles in context and using CapCut for timing and finishing rather than as a cover for failed character generation."
                    ]
                }
            ],
            faqs: [
                {
                    question: "Why avoid large pose changes in a relaxing video?",
                    answer: "They create a strong destination, increase identity risk and make the beginning and end difficult to overlap without visible duplication."
                },
                {
                    question: "Which HARU movements are most suitable for a loop?",
                    answer: "Breathing, blinking and restrained ear or head adjustments are useful because they can return close to the starting state."
                },
                {
                    question: "What does CapCut do in the FourFeetz loop workflow?",
                    answer: "It supports trimming, timing, short dissolves, ambience and repeated-playback review; it does not repair broken anatomy or identity."
                }
            ],
            related: [
                {
                    label: "Watch the Film",
                    title: "HARU — Snowy Hearth Nap",
                    href: "/works/haru-snowy-hearth-nap"
                },
                {
                    label: "All Videos",
                    title: "Watch FourFeetz Videos",
                    href: "/videos"
                },
                {
                    label: "Related Character",
                    title: "Meet HARU",
                    href: "/characters/haru"
                },
                {
                    label: "Related Guide",
                    title: "Seamless Loops for Relaxing AI Videos",
                    href: "/insights/seamless-loops-relaxing-ai-videos"
                }
            ]
        },
        ko: {
            ...koreanShared,
            slug: "haru-relaxing-videos-calm-natural",
            eyebrow: "FourFeetz Relax Moments",
            title: "HARU 릴렉스 영상을 차분하고 자연스럽게 만드는 방법",
            shortTitle: "HARU 릴렉스 영상을 차분하고 자연스럽게 만드는 방법",
            description: "HARU 릴렉스 영상에서 편안한 자세, 호흡, 눈 깜빡임과 안정된 구도를 사용하는 이유, 그리고 CapCut으로 루프를 마무리하는 범위를 정리합니다.",
            hero: "/images/works/haru-relax-moments-ep03/first-shot.webp",
            heroAlt: "FourFeetz 릴렉스 영상에서 벽난로 옆 곰 인형과 함께 쉬는 HARU",
            readTime: "약 11분",
            verdict: "HARU의 편안한 자세를 지키고 호흡, 눈 깜빡임과 조용한 환경 움직임으로 시간을 채울 때 영상이 차분해졌습니다. 루프는 제작 단계에서 시작하고 편집에서는 마무리만 합니다.",
            tags: [
                "HARU",
                "릴렉스 영상",
                "자연스러운 루프",
                "CapCut"
            ],
            keywords: [
                "HARU 릴렉스 영상",
                "AI 영상 호흡 루프",
                "CapCut 자연스러운 루프",
                "차분한 동물 애니메이션"
            ],
            tools: [
                "Google Flow",
                "CapCut"
            ],
            characters: [
                "HARU"
            ],
            sections: [
                {
                    id: "what-we-tested",
                    title: "실제로 테스트한 것: 눈에 띄는 사건 대신 조용한 연기",
                    paragraphs: [
                        "릴렉스 영상은 이야기형 쇼츠와 다른 문제를 만듭니다. 살아 있는 느낌을 줄 움직임은 필요하지만 시작과 끝이 분명한 행동은 시청자가 재시작을 기다리게 할 수 있습니다. FourFeetz는 HARU가 일어서고 몸을 돌린 뒤 다시 눕는 큰 변화와, 편안한 자세에서 호흡·눈 깜빡임·작은 머리나 귀 움직임만 사용하는 방식을 비교했습니다.",
                        "절제된 버전은 사건이 아니라 분위기로 시간을 유지했습니다. HARU는 같은 상태를 기계적으로 반복하지 않으면서 깨어 있거나 졸린 느낌을 보여줄 수 있었습니다. 벽난로, 창문과 방은 상황을 설명하지만 그 움직임은 HARU의 작은 호흡보다 약하게 두었습니다. 덕분에 여러 번 반복해도 갇힌 행동처럼 보이지 않았습니다."
                    ]
                },
                {
                    id: "what-went-wrong",
                    title: "문제가 생긴 방식: 큰 자세 변화가 차분함을 깨뜨렸습니다",
                    paragraphs: [
                        "짧은 원본 안에서 HARU가 몸을 들고 방향을 바꾼 뒤 머리를 내리면 처음과 끝의 실루엣이 서로 이어지기 어려웠습니다. 두 상태를 디졸브하면 투명한 몸이 겹치고 발이 미끄러지거나 얼굴이 잠깐 두 개로 보였습니다. 전환을 길게 하면 잔상이 부드러워지는 대신 더 오래 보여 오히려 눈에 띄었습니다.",
                        "큰 움직임은 편집 전에 정체성도 흔들 수 있었습니다. 새로운 자세를 해결하는 동안 머리와 몸의 비율, 귀 위치나 목걸이가 달라지는 결과가 나왔습니다. 방과 조명이 따뜻하게 보여도 이 변화는 사용하지 않았습니다. 긴 전환으로 구조 문제를 숨기지 않고 원본 행동을 단순하게 다시 설계했습니다."
                    ],
                    bullets: [
                        "일어서기와 회전은 처음과 끝의 실루엣을 다르게 만들었습니다.",
                        "몸을 다시 눕히는 동안 발의 접촉 위치가 달라졌습니다.",
                        "긴 디졸브에서 얼굴, 귀와 몸이 두 개로 보였습니다.",
                        "조명이나 벽난로 밝기 변화가 캐릭터보다 먼저 반복 지점을 드러냈습니다."
                    ]
                },
                {
                    id: "what-worked",
                    title: "효과가 있었던 방법: 편안한 자세·눈 깜빡임·호흡",
                    paragraphs: [
                        "안정적인 방식은 First Shot에 이미 최종 감정 상태를 담는 것입니다. HARU가 편안하게 쉬고, 바닥이나 쿠션에 몸이 지지되며, 얼굴과 발, 목걸이를 읽을 수 있어야 합니다. 이후 시작 상태로 돌아오기 쉬운 작은 변화를 더합니다. 호흡은 몸에 느린 리듬을 주고, 눈 깜빡임은 얼굴이 멈춘 것처럼 보이는 문제를 줄이며, 작은 귀 움직임은 자세를 바꾸지 않고 생기를 더합니다.",
                        "카메라는 고정하고 환경 움직임을 분리했습니다. 눈 내리는 벽난로 영상에서는 불꽃이 잔잔하게 움직이고 눈은 닫힌 창문 바깥에만 남도록 구성했습니다. 배경이 HARU보다 바빠지지 않았고, 화면의 깜빡임이 의도한 분위기인지 연속성 오류인지 확인하기도 쉬웠습니다."
                    ],
                    steps: [
                        "원본 전체에서 유지할 수 있는 편안한 자세를 승인합니다.",
                        "호흡이나 눈 깜빡임을 주된 반복 움직임으로 정합니다.",
                        "카메라, 배경 구조와 조명 방향을 안정적으로 유지합니다.",
                        "얼굴, 귀, 발과 목걸이를 여러 번 반복해 보며 확인합니다."
                    ]
                },
                {
                    id: "capcut",
                    title: "CapCut이 도움이 되는 범위와 해결하지 못하는 문제",
                    paragraphs: [
                        "FourFeetz는 CapCut에서 최종 타임라인을 조립하고 가까운 시작점과 끝점을 비교하며, 짧은 디졸브와 앰비언스를 조정한 뒤 반복 재생합니다. 생성 영상의 첫 프레임과 마지막 프레임이 가장 좋은 루프 지점이라고 가정하지 않습니다. 안쪽으로 자르면 준비 동작이나 HARU 자세가 달라지기 시작하는 부분을 제외할 수 있습니다.",
                        "CapCut은 원본 구간이 이미 서로 연결 가능할 때만 루프를 개선합니다. 작은 호흡과 털 차이를 부드럽게 하고 소리의 흐름을 맞출 수 있지만, 달라진 얼굴과 사라진 발, 다른 조명 방향을 고칠 수는 없습니다. 겹침에서 중복이 보이면 디졸브를 늘리지 않고 새 지점을 고르거나 사용 구간을 줄이고 원본을 교체합니다."
                    ],
                    table: {
                        title: "HARU 릴렉스 루프 편집 판단",
                        headers: [
                            "연결부의 차이",
                            "CapCut 대응",
                            "제작 판단"
                        ],
                        rows: [
                            [
                                "작은 호흡 시점 차이",
                                "짧은 디졸브와 타이밍 조정",
                                "정체성이 유지되면 사용"
                            ],
                            [
                                "소리 클릭 또는 음량 변화",
                                "크로스페이드와 앰비언스 조정",
                                "반복 재생으로 확인"
                            ],
                            [
                                "큰 머리 또는 발 위치 차이",
                                "디졸브를 늘리지 않음",
                                "새 지점 선택 또는 클립 교체"
                            ],
                            [
                                "다른 얼굴 또는 목걸이",
                                "편집으로 수정하지 않음",
                                "원본 거절"
                            ]
                        ]
                    }
                },
                {
                    id: "practical-takeaway",
                    title: "실전 핵심 정리: 차분함은 통제된 변화에서 나옵니다",
                    paragraphs: [
                        "모든 HARU 결과가 완성 루프가 된 것은 아닙니다. 마지막 자세가 달라져 길이를 줄인 영상이 있었고, 겹침에서 얼굴이 두 개가 되거나 발이 이동해 교체한 결과도 있었습니다. 호흡 리듬이 이어지는 지점을 찾기 위해 가까운 편집점을 여러 번 비교한 클립도 있습니다. FourFeetz는 차분한 완성본 뒤에 이런 선택 과정이 있었다는 점을 제작 기록에 남깁니다.",
                        "완성 영상에서는 기술이 보이지 않아야 합니다. 시청자는 재시작이 아니라 따뜻한 방과 쉬는 강아지, 천천히 흐르는 시간을 느껴야 합니다. 원본에서 변화를 제한하고 여러 번 반복해 확인하며, CapCut은 실패를 숨기는 대신 타이밍과 마무리에 사용하는 것이 핵심입니다."
                    ]
                }
            ],
            faqs: [
                {
                    question: "릴렉스 영상에서 큰 자세 변화를 피하는 이유는 무엇인가요?",
                    answer: "큰 행동은 시작과 끝을 분명하게 만들고 정체성 위험을 높이며, 두 구간을 중복 없이 겹치기 어렵게 합니다."
                },
                {
                    question: "HARU 루프에 적합한 움직임은 무엇인가요?",
                    answer: "호흡, 눈 깜빡임과 작은 귀 또는 머리 움직임은 시작 상태와 가까운 지점으로 돌아오기 쉬워 유용합니다."
                },
                {
                    question: "FourFeetz 루프 제작에서 CapCut은 어떤 역할을 하나요?",
                    answer: "자르기, 타이밍, 짧은 디졸브, 앰비언스와 반복 검토를 지원하지만 잘못된 신체와 정체성을 고치지는 않습니다."
                }
            ],
            related: [
                {
                    label: "실제 영상",
                    title: "HARU — Snowy Hearth Nap",
                    href: "/ko/films/haru-snowy-hearth-nap"
                },
                {
                    label: "전체 영상",
                    title: "FourFeetz 영상 보기",
                    href: "/ko/videos"
                },
                {
                    label: "관련 캐릭터",
                    title: "HARU 캐릭터 보기",
                    href: "/ko/characters/haru"
                },
                {
                    label: "관련 가이드",
                    title: "힐링 AI 영상 루프 제작 방법",
                    href: "/ko/insights/seamless-loops-relaxing-ai-videos"
                }
            ]
        }
    },
    "character-consistency-haru-ruru-milo": {
        en: {
            ...shared,
            slug: "character-consistency-haru-ruru-milo",
            eyebrow: "FourFeetz Character Production",
            title: "Character Consistency: What Worked Across HARU, RURU, and MILO",
            shortTitle: "What Worked Across HARU, RURU, and MILO",
            description: "A real FourFeetz production review of reference images, stable environments, concise action directions and honest rejection criteria across three different animal characters.",
            hero: "/images/insights/production/character-consistency-family.png",
            heroAlt: "A group of FourFeetz animal characters used to illustrate cross-character consistency review",
            heroPosition: "50% 50%",
            readTime: "13 min read",
            verdict: "HARU, RURU and MILO did not become consistent through one longer description. Each improved when an approved image carried appearance, the environment stayed stable and the action asked the character to solve fewer new relationships.",
            tags: [
                "Character Consistency",
                "HARU",
                "RURU",
                "MILO"
            ],
            keywords: [
                "HARU RURU MILO consistency",
                "AI animal character consistency",
                "reference image workflow",
                "consistent AI characters"
            ],
            tools: [
                "AI Image",
                "AI Video",
                "Video Editing"
            ],
            characters: [
                "HARU",
                "RURU",
                "MILO"
            ],
            sections: [
                {
                    id: "what-we-tested",
                    title: "What We Tested: More Description Versus Better Visual Evidence",
                    paragraphs: [
                        "When a generated character drifted, the tempting response was to repeat more appearance details in the next instruction. FourFeetz tested that approach against a simpler workflow: choose one approved reference for the shot, preserve the visible environment and describe the next action briefly. The shorter instruction did not remove the need for review, but it reduced the number of new appearance decisions competing with the image.",
                        "The comparison was useful across very different bodies. HARU’s young puppy proportions, RURU’s patterned face and long striped tail, and MILO’s small round silhouette each failed in different ways. A universal paragraph could not protect every character equally. Clear visual evidence and character-specific review questions were more dependable than repeating a large block of generic detail."
                    ],
                    note: "This article discusses public production principles and visible review criteria. FourFeetz’s full character bibles, master prompts and internal settings remain private."
                },
                {
                    id: "what-went-wrong",
                    title: "What Went Wrong: Re-describing the Character Inside Every Shot",
                    paragraphs: [
                        "New appearance wording sometimes acted like a redesign request. A slightly different adjective could change apparent age, fur volume or facial expression even when the intention was only to strengthen consistency. If the environment also changed and the character performed a complex action, it became difficult to identify which instruction had caused the drift.",
                        "The results were not always obviously broken. HARU could remain a cream puppy but look older. RURU could keep red fur while losing the balance of cream face markings or tail scale. MILO could remain recognizable as a small animal while becoming too tall or losing the compact silhouette. FourFeetz rejected these polished near-matches because consistency is measured against the character, not against a general species label."
                    ],
                    bullets: [
                        "Appearance wording introduced a new age, coat volume or expression baseline.",
                        "A new environment changed scale, light and color at the same time.",
                        "Complex action hid when ears, paws, tail or face first changed.",
                        "Attractive near-matches were mistaken for consistent performances until compared side by side."
                    ]
                },
                {
                    id: "what-worked",
                    title: "What Worked: Reference Image, Same Environment, Concise Action",
                    paragraphs: [
                        "The stable workflow gives each source a clear responsibility. The approved image carries the visible character appearance and starting composition. The environment remains the same unless a new scene is deliberately planned. The text identifies one action and the elements that should remain still. This keeps the instruction focused on performance rather than asking the generation to recreate the character from prose.",
                        "A concise action is also easier to reject precisely. If RURU peeks from behind a tree, the review can focus on face markings, tail, paws and the single shift in weight. If MILO makes one small movement in a simple setting, the round body and scale remain visible. If HARU settles into a resting pose, the face, ears and collar can be checked without a moving camera changing every relationship."
                    ],
                    steps: [
                        "Select the approved image that best matches the required angle and environment.",
                        "Preserve the visible setting instead of restating it with competing new details.",
                        "Describe one primary action and, when needed, one restrained supporting movement.",
                        "Review identity before motion beauty, lighting polish or editorial rhythm."
                    ]
                },
                {
                    id: "character-differences",
                    title: "Why the Background and Action Stay Simple for Different Characters",
                    paragraphs: [
                        "Simple staging does not make the characters behave the same. It creates room to protect what is distinctive. HARU benefits from low, readable framing that keeps young proportions and grounded paws clear. RURU needs enough space for the striped tail and face pattern to remain visible without crossing busy branches. MILO’s compact body needs a clean scale reference so a small change in camera distance does not make the character feel like a different size.",
                        "The background is simplified for the same reason. Moving leaves, strong wind, shifting light and passing objects may all be appropriate later, but adding them during the first motion test creates more edges and occlusions around fur, paws and tails. FourFeetz first secures a stable character performance, then tests one environmental change as a separate production decision."
                    ],
                    table: {
                        title: "Character-specific review focus",
                        headers: [
                            "Character",
                            "Protected evidence",
                            "Useful simple staging"
                        ],
                        rows: [
                            [
                                "HARU",
                                "Young proportions, face, ears, paws and collar",
                                "Low stable camera with one grounded action"
                            ],
                            [
                                "RURU",
                                "Face markings, dark paws and striped tail",
                                "Open silhouette with restrained foliage motion"
                            ],
                            [
                                "MILO",
                                "Compact round body, face and relative scale",
                                "Simple background with a clear size reference"
                            ]
                        ]
                    }
                },
                {
                    id: "practical-takeaway",
                    title: "Practical Takeaway: Consistency Includes Honest Rejection",
                    paragraphs: [
                        "The results were not perfect on every attempt. Some HARU clips changed age after a turn. Some RURU tests preserved the face but altered the tail or paws. Some MILO results looked appealing in isolation but became too tall beside the approved reference. FourFeetz did not describe these as finished character work simply because the images were polished.",
                        "The correction depends on the first broken layer. A late edge defect may be trimmed. An unstable camera can be retested while keeping the same action. A changed face, body scale or signature pattern requires a replacement source. The repeatable lesson across all three characters is to preserve clear evidence, reduce simultaneous change and judge the entire performance—not the best single frame."
                    ],
                    bullets: [
                        "Accept variation in pose and expression only when identity remains recognizable.",
                        "Trim disposable edge errors; replace central identity and anatomy failures.",
                        "Compare opening, middle and final frames with the approved reference.",
                        "Record why a polished result was rejected so the next test changes one relevant condition."
                    ]
                }
            ],
            faqs: [
                {
                    question: "Does FourFeetz use the same consistency description for every character?",
                    answer: "No. The workflow is shared, but review priorities change with each character’s body, markings, accessories and behavior."
                },
                {
                    question: "Why not repeat every appearance detail in every motion instruction?",
                    answer: "The approved image already carries visible appearance evidence, while new wording can compete with it and unintentionally redesign age, proportions or fur."
                },
                {
                    question: "What happens when a result is attractive but inconsistent?",
                    answer: "It is rejected or treated as a test. A polished near-match is not used as finished character work when identity has changed."
                }
            ],
            related: [
                {
                    label: "Related Character",
                    title: "Meet HARU",
                    href: "/characters/haru"
                },
                {
                    label: "Related Character",
                    title: "Meet RURU",
                    href: "/characters/ruru"
                },
                {
                    label: "Related Character",
                    title: "Meet MILO",
                    href: "/characters/milo"
                },
                {
                    label: "Related Guide",
                    title: "How We Reduce Character Inconsistency",
                    href: "/insights/reduce-character-inconsistency-ai-video"
                }
            ]
        },
        ko: {
            ...koreanShared,
            slug: "character-consistency-haru-ruru-milo",
            eyebrow: "FourFeetz 캐릭터 제작",
            title: "HARU·RURU·MILO 제작에서 효과가 있었던 캐릭터 일관성 방법",
            shortTitle: "HARU·RURU·MILO 캐릭터 일관성 제작 방법",
            description: "서로 다른 세 동물 캐릭터를 제작하며 기준 이미지, 같은 환경, 간결한 행동 지시와 솔직한 거절 기준이 어떻게 작동했는지 정리합니다.",
            hero: "/images/insights/production/character-consistency-family.png",
            heroAlt: "여러 FourFeetz 동물 캐릭터의 일관성을 비교하는 제작 이미지",
            heroPosition: "50% 50%",
            readTime: "약 13분",
            verdict: "HARU, RURU와 MILO의 일관성은 더 긴 외형 설명 하나로 만들어지지 않았습니다. 승인된 이미지가 외형을 맡고, 환경을 유지하며, 행동이 새로 해결해야 할 관계를 줄였을 때 결과가 좋아졌습니다.",
            tags: [
                "캐릭터 일관성",
                "HARU",
                "RURU",
                "MILO"
            ],
            keywords: [
                "HARU RURU MILO 일관성",
                "AI 동물 캐릭터 일관성",
                "기준 이미지 제작",
                "일관된 AI 캐릭터"
            ],
            tools: [
                "AI 이미지",
                "AI 영상",
                "영상 편집"
            ],
            characters: [
                "HARU",
                "RURU",
                "MILO"
            ],
            sections: [
                {
                    id: "what-we-tested",
                    title: "실제로 테스트한 것: 더 많은 설명과 더 나은 시각 근거",
                    paragraphs: [
                        "생성된 캐릭터가 달라지면 다음 지시에 외형 설명을 더 많이 반복하고 싶어집니다. FourFeetz는 이 방식과 장면에 맞는 승인된 기준 이미지 하나를 선택하고, 화면에 보이는 환경을 유지하며, 다음 행동만 짧게 설명하는 방식을 비교했습니다. 간결한 지시도 검토는 필요했지만 기준 이미지와 경쟁하는 새로운 외형 결정을 줄였습니다.",
                        "서로 다른 몸을 가진 캐릭터에서 비교했기 때문에 더 의미가 있었습니다. HARU의 어린 강아지 비율, RURU의 얼굴 무늬와 긴 줄무늬 꼬리, MILO의 작고 둥근 실루엣은 서로 다른 방식으로 실패했습니다. 하나의 공통 문단은 모든 캐릭터를 똑같이 지키지 못했습니다. 분명한 시각 근거와 캐릭터별 검토 질문이 긴 일반 설명보다 안정적이었습니다."
                    ],
                    note: "이 글은 공개 가능한 제작 원칙과 눈으로 확인할 기준만 다룹니다. FourFeetz의 전체 캐릭터 바이블, 마스터 프롬프트와 내부 설정값은 공개하지 않습니다."
                },
                {
                    id: "what-went-wrong",
                    title: "문제가 생긴 방식: 장면마다 캐릭터 외형을 새로 설명하기",
                    paragraphs: [
                        "새로운 외형 문장은 의도하지 않게 재설계 요청처럼 작동하기도 했습니다. 일관성을 강화하려고 쓴 다른 형용사가 나이, 털의 부피나 기본 표정을 바꿀 수 있었습니다. 환경까지 달라지고 복잡한 행동을 함께 수행하면 어느 지시가 외형 변화를 만들었는지 구분하기도 어려웠습니다.",
                        "결과가 항상 명백하게 망가진 것은 아니었습니다. HARU는 크림색 강아지로 남아도 더 나이 들어 보였고, RURU는 붉은 털을 유지하면서 얼굴의 크림색 무늬나 꼬리 크기가 달라졌습니다. MILO는 작은 동물로 알아볼 수 있어도 키가 커지거나 둥근 실루엣을 잃었습니다. FourFeetz는 일반적인 동물 종류가 아니라 실제 캐릭터를 기준으로 이런 보기 좋은 유사 결과를 거절했습니다."
                    ],
                    bullets: [
                        "외형 문장이 새로운 나이, 털 부피나 기본 표정을 만들었습니다.",
                        "새 환경이 크기, 조명과 색을 동시에 바꿨습니다.",
                        "복잡한 행동이 귀, 발, 꼬리와 얼굴이 처음 바뀐 순간을 가렸습니다.",
                        "나란히 비교하기 전에는 보기 좋은 유사 결과를 일관된 연기로 착각하기 쉬웠습니다."
                    ]
                },
                {
                    id: "what-worked",
                    title: "효과가 있었던 방법: 기준 이미지·같은 환경·간결한 행동",
                    paragraphs: [
                        "안정적인 방식은 자료마다 역할을 분명하게 나눕니다. 승인된 이미지는 화면에 보이는 캐릭터 외형과 시작 구도를 담당합니다. 새로운 장면을 계획한 경우가 아니라면 환경은 그대로 유지합니다. 글은 하나의 행동과 움직이지 않아야 할 요소를 정합니다. 생성이 글만으로 캐릭터를 다시 만들지 않고 연기에 집중하도록 했습니다.",
                        "간결한 행동은 거절 이유도 정확하게 만듭니다. RURU가 나무 뒤에서 몸을 내밀면 얼굴 무늬, 꼬리, 발과 한 번의 체중 이동에 집중할 수 있습니다. MILO가 단순한 배경에서 한 번 작게 움직이면 둥근 몸과 크기가 계속 보입니다. HARU가 편안히 눕는 장면은 움직이는 카메라가 모든 관계를 바꾸지 않아 얼굴, 귀와 목걸이를 확인하기 쉽습니다."
                    ],
                    steps: [
                        "필요한 각도와 환경에 가장 가까운 승인 이미지를 선택합니다.",
                        "경쟁하는 새 설명을 더하지 않고 화면에 보이는 환경을 유지합니다.",
                        "주된 행동 하나와 필요할 때 작은 보조 움직임 하나만 적습니다.",
                        "움직임의 아름다움, 조명 효과와 편집 리듬보다 정체성을 먼저 검토합니다."
                    ]
                },
                {
                    id: "character-differences",
                    title: "캐릭터마다 배경과 행동을 단순하게 설계한 이유",
                    paragraphs: [
                        "단순한 장면이 캐릭터를 똑같이 행동하게 만드는 것은 아닙니다. 각 캐릭터의 차이를 지킬 공간을 만듭니다. HARU는 어린 비율과 바닥에 닿은 발이 보이는 낮고 안정적인 구도가 유리했습니다. RURU는 복잡한 나뭇가지와 겹치지 않으면서 줄무늬 꼬리와 얼굴 무늬가 보일 공간이 필요했습니다. MILO는 카메라 거리의 작은 변화로 크기가 달라 보이지 않도록 단순한 비교 대상이 필요했습니다.",
                        "배경도 같은 이유로 단순하게 시작합니다. 움직이는 잎, 강한 바람, 변하는 빛과 지나가는 물체는 이후에 필요한 연출일 수 있습니다. 하지만 첫 영상 테스트부터 모두 넣으면 털, 발과 꼬리 주변에 더 많은 경계와 가림이 생깁니다. FourFeetz는 안정적인 캐릭터 연기를 먼저 확보하고 환경 변화 하나를 별도의 제작 선택으로 시험했습니다."
                    ],
                    table: {
                        title: "캐릭터별 검토 항목",
                        headers: [
                            "캐릭터",
                            "지켜야 할 근거",
                            "유용했던 단순한 연출"
                        ],
                        rows: [
                            [
                                "HARU",
                                "어린 비율, 얼굴, 귀, 발과 목걸이",
                                "낮고 안정된 카메라에서 바닥에 닿는 행동 하나"
                            ],
                            [
                                "RURU",
                                "얼굴 무늬, 어두운 발과 줄무늬 꼬리",
                                "실루엣이 열리고 나뭇잎 움직임이 작은 구도"
                            ],
                            [
                                "MILO",
                                "작고 둥근 몸, 얼굴과 상대적 크기",
                                "크기 비교가 분명한 단순한 배경"
                            ]
                        ]
                    }
                },
                {
                    id: "practical-takeaway",
                    title: "실전 핵심 정리: 일관성에는 솔직한 거절도 포함됩니다",
                    paragraphs: [
                        "모든 시도에서 완벽한 결과가 나오지는 않았습니다. 몸을 돌린 뒤 HARU의 나이가 달라진 영상이 있었고, RURU의 얼굴은 맞지만 꼬리나 발이 달라진 테스트도 있었습니다. MILO는 한 장만 보면 매력적이지만 기준 이미지 옆에서 키가 너무 커 보이는 결과가 있었습니다. FourFeetz는 화면이 세련됐다는 이유로 이런 결과를 완성된 캐릭터 영상이라고 기록하지 않았습니다.",
                        "수정은 처음 깨진 부분에 맞춰 결정합니다. 끝부분의 제거 가능한 오류는 자를 수 있고, 불안정한 카메라는 같은 행동을 유지한 채 다시 시험할 수 있습니다. 얼굴, 몸 크기나 대표 무늬가 달라지면 원본을 교체합니다. 세 캐릭터에 공통으로 남은 원칙은 분명한 근거를 유지하고 동시에 바뀌는 요소를 줄이며 가장 좋은 한 프레임이 아니라 전체 연기를 판단하는 것입니다."
                    ],
                    bullets: [
                        "정체성이 유지될 때만 자세와 표정의 변화를 받아들입니다.",
                        "제거 가능한 끝부분 오류는 자르고 중심 정체성과 신체 오류는 교체합니다.",
                        "시작, 중간과 마지막 프레임을 승인된 기준 이미지와 비교합니다.",
                        "보기 좋은 결과를 거절한 이유를 기록하고 다음 테스트에서 관련 조건 하나만 바꿉니다."
                    ]
                }
            ],
            faqs: [
                {
                    question: "FourFeetz는 모든 캐릭터에 같은 일관성 설명을 사용하나요?",
                    answer: "아닙니다. 제작 흐름은 공유하지만 검토 우선순위는 각 캐릭터의 몸, 무늬, 소품과 행동에 따라 달라집니다."
                },
                {
                    question: "영상 지시마다 모든 외형 특징을 반복하지 않는 이유는 무엇인가요?",
                    answer: "승인된 이미지가 이미 외형 근거를 담고 있으며 새로운 문장이 그 근거와 경쟁해 나이, 비율과 털을 의도하지 않게 바꿀 수 있기 때문입니다."
                },
                {
                    question: "보기 좋지만 일관되지 않은 결과는 어떻게 처리하나요?",
                    answer: "완성본으로 사용하지 않고 거절하거나 테스트로 기록합니다. 정체성이 달라진 유사 결과는 세련돼 보여도 공식 캐릭터 연기가 아닙니다."
                }
            ],
            related: [
                {
                    label: "관련 캐릭터",
                    title: "HARU 캐릭터 보기",
                    href: "/ko/characters/haru"
                },
                {
                    label: "관련 캐릭터",
                    title: "RURU 캐릭터 보기",
                    href: "/ko/characters/ruru"
                },
                {
                    label: "관련 캐릭터",
                    title: "MILO 캐릭터 보기",
                    href: "/ko/characters/milo"
                },
                {
                    label: "관련 가이드",
                    title: "AI 영상 캐릭터 일관성 문제 줄이기",
                    href: "/ko/insights/reduce-character-inconsistency-ai-video"
                }
            ]
        }
    }
};
}),
"[project]/lib/films.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "films",
    ()=>films,
    "getFilm",
    ()=>getFilm
]);
const films = [
    {
        slug: "moonlit-lake-puppy-kitten",
        title: "Moonlit Lake — Puppy & Kitten by the Fire",
        koreanTitle: "달빛 호수 — 모닥불 곁의 강아지와 고양이",
        category: "FourFeetz Relax Moments",
        duration: "6 min 26 sec",
        description: "A quiet FourFeetz Relax Moments film set beside a moonlit lake, with a puppy on a cushion, a kitten nearby, a warm fire, and two Moonlit Lake music tracks.",
        video: "/videos/films/moonlit-lake-puppy-kitten/moonlit-lake-puppy-kitten.mp4",
        thumbnail: "/images/works/moonlit-lake-puppy-kitten/cover.png",
        heroImage: "/images/works/moonlit-lake-puppy-kitten/cover.png",
        character: "Puppy & Kitten",
        tools: [],
        productionNotes: [
            {
                label: "Series",
                value: "FourFeetz Relax Moments · Episode 5"
            },
            {
                label: "Format",
                value: "1920 × 1080 · H.264 video with AAC audio"
            },
            {
                label: "Runtime",
                value: "6 minutes 25.568 seconds"
            },
            {
                label: "Music",
                value: "Moonlit Lake — Part 1 and Part 2 are both used in the finished film and available separately in the music library."
            },
            {
                label: "Artwork",
                value: "The supplied moonlit lake image is used as the film poster and music cover."
            }
        ],
        gallery: [
            {
                title: "Moonlit Lake Cover Artwork",
                image: "/images/works/moonlit-lake-puppy-kitten/cover.png"
            }
        ],
        release: "September 2026",
        status: "Released",
        language: "Music & Ambience",
        resolution: "Full HD",
        badges: [
            "NEW",
            "RELAX MOMENTS EP.05"
        ],
        watchDescription: "Watch the complete six-minute Moonlit Lake film with both original music tracks. Playback starts only when you press play.",
        musicSlugs: [
            "moonlit-lake-part-1",
            "moonlit-lake-part-2"
        ],
        publishedAt: "2026-09-17",
        uploadDate: "2026-09-17T18:03:27+09:00",
        updatedAt: "2026-09-17",
        publishStatus: "published"
    },
    {
        slug: "calming-dog-music-puppy-kitten-fireplace-rain",
        title: "Calming Music for Dogs 🐶 Puppy & Kitten Sleeping by the Fireplace in the Rain | FourFeetz Relax Moments",
        koreanTitle: "강아지를 위한 편안한 음악 🐶 빗소리와 벽난로 옆에서 잠든 강아지와 아기 고양이",
        category: "FourFeetz Relax Moments",
        duration: "50 sec",
        description: "A peaceful puppy and kitten sleep beside a warm fireplace while gentle rain falls outside. Soft calming music, warm firelight and quiet rain create a relaxing moment for dogs, pets and anyone who needs a peaceful break.",
        video: "/videos/films/calming-fireplace-rain-puppy-kitten/calming-fireplace-rain-puppy-kitten.mp4",
        thumbnail: "/images/works/calming-fireplace-rain-puppy-kitten/puppy-kitten-fireplace-rain-poster.jpg",
        heroImage: "/images/works/calming-fireplace-rain-puppy-kitten/puppy-kitten-fireplace-rain-poster.jpg",
        character: "Puppy & Kitten",
        tools: [],
        productionNotes: [
            {
                label: "Series",
                value: "FourFeetz Relax Moments · Episode 4"
            },
            {
                label: "Format",
                value: "1920 × 1080 · 16:9 · 30 fps · H.264/AVC with AAC audio"
            },
            {
                label: "Runtime",
                value: "50.016 seconds"
            },
            {
                label: "Visual Direction",
                value: "Warm firelight indoors, gentle rain beyond the window, and restrained animal movement."
            },
            {
                label: "Sound Direction",
                value: "Calming music stays beneath the quiet fireplace-and-rain atmosphere."
            }
        ],
        gallery: [
            {
                title: "First Shot",
                image: "/images/works/calming-fireplace-rain-puppy-kitten/puppy-kitten-fireplace-rain-first-shot.png"
            },
            {
                title: "Puppy & Kitten Resting",
                image: "/images/works/calming-fireplace-rain-puppy-kitten/puppy-kitten-fireplace-rain-poster.jpg"
            }
        ],
        release: "August 2026",
        status: "Released",
        language: "Music & Ambience",
        resolution: "Full HD",
        badges: [
            "NEW",
            "RELAX MOMENTS"
        ],
        watchDescription: "A 50-second rainy-day relaxation film with a puppy and kitten sleeping beside a warm fireplace. Viewer-controlled playback preserves a quiet, unhurried start.",
        relatedInsights: [
            {
                title: "How We Created a Calming Fireplace and Rain Moment for Dogs",
                description: "The visual and sound direction behind this quiet rainy-day Relax Moments scene.",
                href: "/insights/calming-dog-music-puppy-kitten-fireplace-rain"
            }
        ],
        musicSlugs: [
            "calming-fireplace-rain-for-dogs"
        ],
        publishedAt: "2026-08-11",
        uploadDate: "2026-08-11T21:52:23+09:00",
        updatedAt: "2026-08-11",
        publishStatus: "published"
    },
    {
        slug: "haru-snowy-hearth-nap",
        title: "HARU — Snowy Hearth Nap",
        category: "FourFeetz Relax Moments",
        duration: "4 min 04 sec",
        description: "HARU settles beside his teddy bear and drifts to sleep by a warm stone fireplace while gentle snow falls beyond the window. A quiet winter film shaped for resting, studying, and peaceful breaks.",
        video: "/videos/films/haru-relax-moments-ep03/snowy-fireplace-nap.mp4",
        thumbnail: "/images/works/haru-relax-moments-ep03/first-shot.webp",
        heroImage: "/images/works/haru-relax-moments-ep03/first-shot.webp",
        character: "HARU",
        characterSlugs: [
            "haru"
        ],
        tools: [
            "Google Flow",
            "Veo 3.1 Lite",
            "CapCut",
            "Suno",
            "ChatGPT"
        ],
        productionNotes: [
            {
                label: "Series",
                value: "FourFeetz Relax Moments · EP.03"
            },
            {
                label: "AI Workflow",
                value: "First Shot · Google Flow · Veo 3.1 Lite Extend"
            },
            {
                label: "Motion",
                value: "One sleepy yawn followed by restrained breathing in a seamless resting loop."
            },
            {
                label: "Environment",
                value: "Static camera, warm fireplace movement, and snow isolated to the closed window."
            },
            {
                label: "Sound",
                value: "Original music, gentle fireplace ambience, and the natural puppy yawn."
            },
            {
                label: "Finishing",
                value: "Loop assembly, window masking, sound mix, and final delivery in CapCut."
            }
        ],
        gallery: [
            {
                title: "Original Fireplace Concept",
                image: "/images/works/haru-relax-moments-ep03/concept-first-shot.webp"
            },
            {
                title: "Approved First Shot",
                image: "/images/works/haru-relax-moments-ep03/first-shot.webp"
            },
            {
                title: "Sleeping Beside Teddy",
                image: "/images/works/haru-relax-moments-ep03/final-sleeping-shot.webp"
            }
        ],
        release: "July 2026",
        status: "Released",
        language: "No Dialogue",
        resolution: "Full HD",
        badges: [
            "NEW",
            "RELAX MOMENTS EP.03"
        ],
        watchDescription: "A four-minute winter relaxation film with HARU, a teddy bear, a softly moving fireplace, original music, and falling snow kept entirely beyond the closed window.",
        timeline: [
            {
                step: "First Shot",
                description: "Approve HARU's age, teddy bear, fireplace, winter window, lighting, and locked composition before motion."
            },
            {
                step: "Opening Motion",
                description: "Generate one restrained action: a sleepy yawn followed by HARU lowering his head beside the teddy bear."
            },
            {
                step: "Sleeping Loop",
                description: "Extend the final position with only subtle breathing while keeping the camera and room completely still."
            },
            {
                step: "Winter Composite",
                description: "Add gentle snowfall only to the window area so no snow or particles appear inside the room."
            },
            {
                step: "Music & Ambience",
                description: "Mix Snowy Hearth Nap beneath the fireplace crackle and preserve the quiet puppy yawn."
            },
            {
                step: "Final Review",
                description: "Check loop joins, collar continuity, window masking, audio balance, and the closing FourFeetz mark."
            }
        ],
        relatedInsights: [
            {
                title: "Turning a Short Scene Into a Relaxing Video",
                description: "How the approved First Shot, restrained resting loop, short dissolves, masking and ambience became the finished four-minute film.",
                href: "/insights/turning-short-scene-into-relaxing-video"
            },
            {
                title: "MagicLight, Seedance & Google Flow Production Test",
                description: "Why the final EP.03 workflow stayed with Google Flow after real scene tests in MagicLight and Seedance.",
                href: "/insights/magiclight-seedance-2-real-production-test"
            },
            {
                title: "Google Flow Complete Guide",
                description: "A production-focused guide to First Shot planning, controlled motion, and extensions.",
                href: "/insights/google-flow-complete-guide"
            },
            {
                title: "Writing Better Image-to-Video Prompts",
                description: "Lessons from restrained HARU motion and continuity-focused image-to-video work.",
                href: "/insights/image-to-video-prompts"
            }
        ],
        musicSlugs: [
            "snowy-hearth-nap"
        ],
        publishedAt: "2026-07-23",
        uploadDate: "2026-07-23T21:41:28+09:00",
        updatedAt: "2026-07-23",
        featured: true,
        publishStatus: "published"
    },
    {
        slug: "haru-first-journey",
        title: "HARU — First Journey",
        category: "Original AI Short Film",
        duration: "1 min 30 sec",
        description: "A young rescue puppy leaves the familiar world behind and begins a quiet journey toward a new home. Every road, every sunset, and every new place becomes part of HARU's very first memories. A gentle cinematic story about curiosity, courage, and the beginning of a lifelong adventure.",
        video: "/videos/films/haru/haru-first-journey.mp4",
        thumbnail: "/images/works/haru-first-journey/video-thumbnails/haru-first-journey.jpg",
        heroImage: "/images/works/haru-first-journey/detail-hero.png",
        character: "HARU",
        characterSlugs: [
            "haru"
        ],
        tools: [
            "Google Flow",
            "Runway",
            "Kling AI",
            "ChatGPT",
            "Suno",
            "CapCut",
            "Aleph 2.0"
        ],
        productionNotes: [
            {
                label: "Character",
                value: "HARU (Original FourFeetz Character)"
            },
            {
                label: "AI Workflow",
                value: "Google Flow · Runway · Kling AI · ChatGPT · Suno"
            },
            {
                label: "Enhancement",
                value: "Aleph 2.0 Relighting"
            },
            {
                label: "Goal",
                value: "Create a warm, realistic cinematic atmosphere with enhanced natural light and more film-like depth."
            }
        ],
        gallery: [
            {
                title: "Arrival",
                image: "/images/works/haru-first-journey/gallery/arrival.png"
            },
            {
                title: "Car Ride",
                image: "/images/works/haru-first-journey/gallery/car-ride.png"
            },
            {
                title: "Window Scene",
                image: "/images/works/haru-first-journey/gallery/window-scene.png"
            },
            {
                title: "Village Road",
                image: "/images/works/haru-first-journey/gallery/village-road.png"
            },
            {
                title: "First Step",
                image: "/images/works/haru-first-journey/gallery/first-step.png"
            },
            {
                title: "Sunset",
                image: "/images/works/haru-first-journey/gallery/sunset.png"
            }
        ],
        release: "July 2026",
        status: "Released",
        language: "English",
        resolution: "4K",
        badges: [
            "NEW",
            "ALEPH 2.0 ENHANCED"
        ],
        watchDescription: "The latest cinematic version of HARU's first journey. This edition was enhanced using Aleph 2.0 relighting to maximize natural lighting, depth, and cinematic atmosphere while preserving the original composition.",
        moreVideos: [
            {
                title: "Window Scene",
                description: "HARU quietly enjoys the countryside while looking through the open window.",
                video: "/videos/films/haru/haru-window-scene.mp4",
                thumbnail: "/images/works/haru-first-journey/video-thumbnails/haru-window-scene.jpg"
            },
            {
                title: "First Step Toward Home",
                description: "HARU takes the first step into a new home, marking the beginning of the journey.",
                video: "/videos/films/haru/haru_steps_toward_house.mp4",
                thumbnail: "/images/works/haru-first-journey/video-thumbnails/haru-steps-toward-house.jpg"
            }
        ],
        creativeGoals: [
            {
                title: "Creative Goals",
                description: "Tell a complete emotional story in ninety seconds, preserve natural animal behavior, and let landscapes carry meaning without relying on heavy dialogue or spectacle.",
                href: "#watch"
            },
            {
                title: "Character Design",
                description: "HARU's cream-white coat, warm eyes, puppy proportions, and brown scarf form a compact visual system designed to remain readable across models, lenses, and lighting conditions.",
                href: "#watch"
            }
        ],
        pipeline: [
            {
                title: "Image Generation",
                description: "Character sheets, environment references, and shot-specific stills establish identity, composition, and light before motion begins.",
                href: "#watch"
            },
            {
                title: "Animation Workflow",
                description: "Runway and Kling tests focus on one action and one camera move per shot, with approved final frames reused for continuity.",
                href: "#watch"
            },
            {
                title: "Music Production",
                description: "A restrained piano-and-guitar theme follows the emotional edit and leaves space for ambience and visual performance.",
                href: "#watch"
            },
            {
                title: "Editing",
                description: "CapCut assembles timing, sound, titles, reframing, and final delivery versions while preserving a clean 4K master.",
                href: "#watch"
            },
            {
                title: "Quality Review",
                description: "Every shot is checked for face, fur, scarf, lighting, screen direction, motion, and transition continuity.",
                href: "#watch"
            },
            {
                title: "Publishing",
                description: "The locked master becomes platform-specific cinema, vertical, captioned, and social editions without changing the story.",
                href: "#watch"
            }
        ],
        timeline: [
            {
                step: "Idea",
                description: "Define a quiet first-journey story built around curiosity, courage, and home."
            },
            {
                step: "Storyboard",
                description: "Map the emotional beats into a simple cinematic sequence."
            },
            {
                step: "Reference Images",
                description: "Prepare consistent HARU visuals, lighting, mood, and shot references."
            },
            {
                step: "Animation",
                description: "Generate controlled motion tests for each key moment."
            },
            {
                step: "Voice",
                description: "Shape the narration rhythm and tone for a gentle short film."
            },
            {
                step: "Music",
                description: "Create a warm musical theme that supports HARU's first memory."
            },
            {
                step: "Editing",
                description: "Refine timing, shot order, sound, color, and final pacing."
            },
            {
                step: "Publishing",
                description: "Prepare the film for the web and multi-platform social release."
            }
        ],
        relatedInsights: [
            {
                title: "How HARU Was Created",
                description: "A practical look at building FourFeetz Studios' first original character.",
                href: "/insights/how-haru-was-created"
            },
            {
                title: "Runway Gen-4.5 Review",
                description: "The current review of image consistency, motion quality, and production workflow.",
                href: "/insights/runway-gen45-review"
            },
            {
                title: "Image-to-Video Prompt Guide",
                description: "A framework for camera movement, subject motion, lighting, and continuity.",
                href: "/insights/image-to-video-prompts"
            }
        ],
        relatedResources: [
            {
                title: "Character Prompt",
                description: "Prompt systems for keeping HARU consistent across scenes.",
                href: "/resources/character-consistency-prompt-pack"
            },
            {
                title: "Workflow",
                description: "A repeatable AI short film pipeline from story to publishing.",
                href: "/resources/ai-short-film-workflow"
            },
            {
                title: "Production Notes",
                description: "A clean template for prompts, tools, settings, and results.",
                href: "/resources/production-notes-template"
            }
        ],
        musicSlugs: [
            "haru-main-theme"
        ],
        publishedAt: "2026-07-16",
        uploadDate: "2026-07-15T16:43:10+09:00",
        updatedAt: "2026-07-17",
        featured: true,
        publishStatus: "published",
        featuredRelease: {
            eyebrow: "Published Character Short",
            title: "HARU & PORI — A Golden Evening Together",
            koreanTitle: "HARU와 PORI — 함께한 황금빛 저녁",
            description: "Watch the published FourFeetz short in which HARU and PORI run and rest together in a flower-filled garden at golden hour.",
            koreanDescription: "황금빛 저녁의 꽃이 가득한 정원에서 HARU와 PORI가 함께 달리고 쉬는 공개 FourFeetz 쇼츠입니다.",
            href: "/shorts/haru-ep03-best-friends"
        }
    },
    {
        slug: "haru-relaxing-home",
        title: "HARU Relaxing at Home",
        category: "Long-form AI Film",
        duration: "4 min",
        description: "A calm long-form AI film featuring HARU resting peacefully in a cozy living room. Designed with subtle breathing, natural motion, and cinematic lighting for a relaxing viewing experience.",
        video: "/videos/films/haru/haru-relaxing-home.mp4",
        thumbnail: "/images/works/haru-relaxing-home/thumbnail.png",
        heroImage: "/images/works/haru-relaxing-home/thumbnail.png",
        character: "HARU",
        characterSlugs: [
            "haru"
        ],
        tools: [
            "Google Flow",
            "Aleph 2.0"
        ],
        productionNotes: [
            {
                label: "AI Workflow",
                value: "Google Flow"
            },
            {
                label: "Lighting",
                value: "Aleph 2.0 Cinematic Lighting"
            },
            {
                label: "Format",
                value: "Long-form Relaxation"
            },
            {
                label: "Camera",
                value: "Static Camera"
            },
            {
                label: "Motion",
                value: "Natural Breathing Animation"
            }
        ],
        gallery: [
            {
                title: "Relaxing at Home",
                image: "/images/works/haru-relaxing-home/thumbnail.png"
            }
        ],
        release: "July 2026",
        status: "Released",
        language: "No Dialogue",
        resolution: "Full HD",
        watchDescription: "A quiet long-form viewing experience built around natural breathing, a static camera, and warm cinematic light.",
        relatedInsights: [
            {
                title: "Why HARU's Relaxing Videos Stay Calm and Natural",
                description: "A production record about restrained motion, static framing, and the review criteria used for HARU relaxing scenes.",
                href: "/insights/haru-relaxing-videos-calm-natural"
            }
        ],
        publishedAt: "2026-07-16",
        uploadDate: "2026-07-16T21:03:55+09:00",
        featured: true,
        publishStatus: "published"
    }
];
function getFilm(slug) {
    return films.find((film)=>film.slug === slug);
}
}),
"[project]/lib/haruLunaRainyWindowInsight.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "haruLunaRainyWindowGuide",
    ()=>haruLunaRainyWindowGuide
]);
const slug = "haru-luna-rainy-window-ai-pet-video";
const published = "2026-08-06";
const updated = "2026-09-22";
const hero = "/images/insights/haru-luna-rainy-window-01-opening.webp";
const video = "/videos/shorts/haru-luna/haru-luna-rainy-evening-vertical-v2.mp4";
const haruLunaRainyWindowGuide = {
    en: {
        slug,
        title: "HARU and LUNA by the Rainy Window: Making a 32-Second AI Pet Film",
        shortTitle: "Making HARU and LUNA’s 32-Second Rainy-Window Film",
        description: "A behind-the-scenes look at preserving real pet features while fixing ear deformation, synchronized movement, and an unexpected extra animal in a short AI pet film.",
        eyebrow: "FourFeetz Production Story",
        hero,
        heroAlt: "HARU the puppy and LUNA the cat waiting beside a rainy window",
        heroFit: "cover",
        heroPosition: "50% 50%",
        published,
        updated,
        readTime: "10 min read",
        verdict: "The most reliable result came from separating fixed identity traits from flexible atmosphere, giving HARU and LUNA different reaction timing, and replacing narrative cues with concrete on-screen constraints when unwanted elements appeared.",
        category: "Production Guide",
        tags: [
            "AI Pet Video",
            "Character Consistency",
            "Google Flow",
            "Image to Video"
        ],
        keywords: [
            "AI pet video",
            "custom pet film",
            "Google Flow",
            "character consistency",
            "image to video"
        ],
        tools: [
            "Google Flow",
            "AI Image",
            "AI Video"
        ],
        characters: [
            "HARU",
            "LUNA"
        ],
        sections: [
            {
                id: "separating-atmosphere-identity",
                title: "Separating Atmosphere From Identity",
                paragraphs: [
                    "This 31.58-second vertical film shows HARU and LUNA quietly watching the rain on a warm evening. The finished scene looks simple, but preserving the two pets’ recognizable features while giving them natural, independent movement required several rounds of revision.",
                    "The first concept image had the mood we wanted: rain running down the glass, a cool blue exterior, and warm amber light inside. However, the animals did not look enough like the real HARU and LUNA. A later version followed the reference photos more closely but lost some of the cinematic atmosphere.",
                    "We solved this by separating the requirements. The original image guided the lighting, composition, and color. The reference photos guided facial structure, fur markings, ear shape, collars, and body proportions. Both animals were made smaller within the room, especially LUNA, and the name tags received stronger size and contrast.",
                    "The practical lesson was that ‘use the reference image’ is not precise enough. Stable features and flexible scene elements need to be identified separately."
                ]
            },
            {
                id: "ear-deformation",
                title: "One Small Instruction Changed HARU’s Ears",
                paragraphs: [
                    "An early prompt asked HARU’s ears to react slightly to a sound. The generated motion was exaggerated, making his naturally soft, folded ears stand upright. We removed the ear action and explicitly required the ears to remain floppy, folded downward, and unchanged throughout the shot.",
                    "When a body part defines a character’s identity, even a small movement request can become a visible design change. Keeping that part still was more reliable."
                ],
                images: [
                    {
                        src: "/images/insights/haru-luna-rainy-window-02-rain-watching.webp",
                        alt: "HARU and LUNA watching the rain with different reactions",
                        caption: "HARU and LUNA were directed with different reaction timing instead of matching movement.",
                        aspect: "video",
                        fit: "cover"
                    }
                ]
            },
            {
                id: "synchronized-reactions",
                title: "Synchronized Reactions Looked Artificial",
                paragraphs: [
                    "At first, both animals reacted to the same off-screen sound ‘together.’ The model interpreted that literally: their faces moved at the same speed and through nearly the same angle.",
                    "We redesigned the timing. HARU looked right with his eyes before making a small head turn. About one second later, LUNA blinked and shifted only her gaze. Giving each pet a different start time, speed, and movement range produced a more believable result."
                ],
                steps: [
                    "HARU looks to the right with his eyes before making a small head turn.",
                    "About one second later, LUNA blinks and shifts only her gaze.",
                    "Each pet receives a different start time, speed, and movement range."
                ]
            },
            {
                id: "unexpected-third-cat",
                title: "A Story Cue Created an Unexpected Third Cat",
                paragraphs: [
                    "The most surprising error was a new cat walking in from the hallway. Describing an entryway and an owner returning home encouraged the model to visualize a new arrival.",
                    "The revised prompt removed most of the narrative and defined only visible constraints: exactly two animals, an off-screen sound with no visible source, an empty and motionless hallway, and no new person, animal, silhouette, or reflection.",
                    "This showed us that emotional story language is not always helpful during troubleshooting. When an unwanted element keeps appearing, concrete screen conditions are more effective than additional narrative detail."
                ],
                bullets: [
                    "Keep exactly two animals in the scene: the existing HARU and LUNA.",
                    "Place the sound off screen without showing its source.",
                    "Keep the doorway and hallway empty and motionless.",
                    "Do not introduce a person, animal, silhouette, or reflection."
                ]
            },
            {
                id: "quieter-ending",
                title: "A Quieter Ending Worked Better",
                paragraphs: [
                    "We first tried to make both animals fall asleep. Their near-simultaneous posture changes felt mechanical. In the final version, only HARU lowers his head and closes his eyes. LUNA stays seated on the bench, preserving a more natural contrast between the two characters."
                ],
                images: [
                    {
                        src: "/images/insights/haru-luna-rainy-window-03-quiet-ending.webp",
                        alt: "HARU resting while LUNA remains seated by the rainy window",
                        caption: "The final shot lets HARU rest while LUNA holds her seated pose.",
                        aspect: "video",
                        fit: "cover"
                    }
                ]
            },
            {
                id: "archive-to-final",
                title: "What the Production Archive Confirms",
                paragraphs: [
                    "The retained production files include separate tests for animals reacting to a faint sound, watching an entryway, watching the rain, and running toward food bowls, plus 15-second and 23-second intermediate scene files. The published master is a separate 1080 × 1920 H.264/AAC file with a measured duration of 31.58 seconds. This file trail supports the sequence of testing described here without turning every discarded result into a performance claim.",
                    "The final selection was based on what remained visible in the completed edit: only HARU and LUNA stay in frame, their responses do not begin together, the vertical composition remains stable, and the ending holds two different poses. A technically valid clip was rejected when it introduced another animal or changed a defining feature, even if its rain and lighting looked attractive."
                ],
                bullets: [
                    "Check the exported master rather than relying on a working-file duration.",
                    "Reject an extra subject even when the rest of the atmosphere works.",
                    "Compare each character’s reaction start, movement range and final pose.",
                    "Keep the approved 9:16 frame readable from the opening through the ending."
                ]
            },
            {
                id: "practical-rules",
                title: "Practical Rules From This Production",
                paragraphs: [
                    "This small rainy-window film became a useful test of what it takes to keep real pets recognizable in motion. At FourFeetz Studio, the final image matters, but so does the careful iteration behind it—turning a pet photograph into a quiet memory that feels personal and believable."
                ],
                bullets: [
                    "Separate fixed identity traits from flexible scene direction.",
                    "Avoid unnecessary movement in ears, tails, or other shape-sensitive areas.",
                    "Do not give multiple characters the same action at the same time.",
                    "Specify different timing, speed, and range for each character.",
                    "Suggest off-screen events with sound or light while strictly limiting entrances.",
                    "Restart from a stable source frame instead of extending a clip that already contains an error.",
                    "A fixed camera and fewer actions make faces and proportions easier to preserve."
                ],
                videos: [
                    {
                        src: video,
                        poster: "/images/shorts/haru-luna/haru-luna-rainy-evening-vertical-v2-poster.webp",
                        title: "A Quiet Rainy Evening with HARU and LUNA",
                        caption: "The completed 9:16 short keeps the original sound and presents the final timing, restrained movement, and quiet ending described in this production story.",
                        presentation: "portrait"
                    }
                ]
            }
        ],
        faqs: [
            {
                question: "Why did HARU’s ears change during generation?",
                answer: "A small ear-reaction instruction was exaggerated into an identity change. Removing that motion and holding the naturally folded ear shape was more reliable."
            },
            {
                question: "How did FourFeetz make two pets react more naturally?",
                answer: "HARU and LUNA received different start times, speeds, and movement ranges instead of reacting together with the same head motion."
            },
            {
                question: "How was the unexpected extra cat removed?",
                answer: "The narrative about an arrival was replaced with visible constraints: exactly two animals, an empty hallway, an off-screen sound, and no new figure or reflection."
            }
        ],
        related: [
            {
                label: "Watch the Finished Short",
                title: "A Quiet Rainy Evening with HARU and LUNA",
                href: "/shorts/haru-luna-quiet-rainy-evening"
            },
            {
                label: "Related Character",
                title: "Meet HARU",
                href: "/characters/haru"
            },
            {
                label: "Related Character",
                title: "Meet LUNA",
                href: "/characters/luna"
            },
            {
                label: "Tool Workflow",
                title: "Google Flow Complete Production Guide",
                href: "/insights/google-flow-complete-guide"
            },
            {
                label: "Related Guide",
                title: "Common AI Video Generation Failures",
                href: "/insights/common-ai-video-generation-failures"
            },
            {
                label: "Related Guide",
                title: "Reduce Character Inconsistency in AI Video",
                href: "/insights/reduce-character-inconsistency-ai-video"
            }
        ]
    },
    ko: {
        slug,
        title: "비 오는 창가에서 기다리는 HARU와 LUNA: 32초 AI 반려동물 영상 제작기",
        shortTitle: "HARU와 LUNA의 32초 빗속 창가 영상 제작기",
        description: "실제 반려동물의 외형을 유지하면서 비 오는 저녁의 감성 영상을 만든 과정과, 귀 변형·동작 동기화·추가 동물 생성 오류를 줄인 방법을 정리했습니다.",
        eyebrow: "FourFeetz 제작 이야기",
        hero,
        heroAlt: "비 오는 저녁 창가에서 함께 기다리는 강아지 HARU와 고양이 LUNA",
        heroFit: "cover",
        heroPosition: "50% 50%",
        published,
        updated,
        readTime: "약 10분",
        verdict: "외형을 고정할 요소와 장면 분위기를 분리하고, HARU와 LUNA의 반응 타이밍을 다르게 설계했으며, 원치 않는 요소가 나타날 때는 서사 대신 화면 조건을 구체적으로 제한한 방식이 가장 안정적이었습니다.",
        category: "제작 가이드",
        tags: [
            "AI 반려동물 영상",
            "캐릭터 일관성",
            "Google Flow",
            "이미지 투 비디오"
        ],
        keywords: [
            "AI 반려동물 영상",
            "반려동물 추억 영상",
            "Google Flow",
            "캐릭터 일관성",
            "이미지 투 비디오"
        ],
        tools: [
            "Google Flow",
            "AI 이미지",
            "AI 영상"
        ],
        characters: [
            "HARU",
            "LUNA"
        ],
        sections: [
            {
                id: "separating-atmosphere-identity",
                title: "먼저 분위기와 외형의 우선순위를 나눴습니다",
                paragraphs: [
                    "이번 영상은 비 오는 저녁, 강아지 HARU와 고양이 LUNA가 창밖을 조용히 바라보는 31.58초짜리 세로 영상입니다. 완성된 장면은 단순해 보이지만, 두 반려동물의 얼굴과 체형을 유지하면서 자연스럽고 서로 다른 움직임을 만드는 데 여러 차례 수정이 필요했습니다.",
                    "처음 만든 이미지는 빗물이 흐르는 창문, 차가운 푸른빛의 바깥 풍경, 따뜻한 실내 조명이 잘 어우러졌습니다. 그러나 HARU와 LUNA의 실제 얼굴과는 차이가 있었습니다. 반대로 기준 사진을 강하게 반영하자 외형은 가까워졌지만, 처음 이미지가 가진 영화 같은 분위기가 약해졌습니다.",
                    "그래서 기준을 두 가지로 분리했습니다. 배경과 조명은 첫 이미지의 분위기를 유지했고, 얼굴·털 무늬·귀 모양·목걸이는 실제 기준 사진에 맞췄습니다. 두 동물이 공간에 비해 커 보이지 않도록 체형을 줄였고, 특히 LUNA는 더 작고 앳된 비율로 조정했습니다. 영상 중에도 이름을 알아볼 수 있도록 이름표의 크기와 대비도 높였습니다.",
                    "이 과정에서 배운 점은 ‘참조 이미지를 사용한다’는 한 문장만으로는 부족하다는 것입니다. 얼굴, 귀, 털 무늬처럼 반드시 유지할 요소와 조명, 구도처럼 장면마다 바뀌어도 되는 요소를 따로 지정해야 결과가 안정적이었습니다."
                ]
            },
            {
                id: "ear-deformation",
                title: "작은 문장 하나가 귀 모양을 바꿨습니다",
                paragraphs: [
                    "첫 영상 프롬프트에는 소리를 들은 HARU의 귀가 살짝 움직인다는 표현이 있었습니다. 생성 결과에서는 이 동작이 과장되어, 원래 아래로 접혀 있어야 할 HARU의 귀가 뾰족하게 서 버렸습니다.",
                    "수정할 때는 귀의 움직임 자체를 삭제하고 HARU의 부드러운 연갈색 귀가 영상 내내 아래로 접힌 상태를 유지하며, 서거나 뾰족해지거나 형태가 변하지 않는다는 조건을 명확하게 반복했습니다. AI 영상에서는 작은 동작도 외형 변화로 이어질 수 있어 캐릭터의 핵심 특징과 직접 연결된 부위는 움직임을 최소화하는 편이 안전했습니다."
                ],
                images: [
                    {
                        src: "/images/insights/haru-luna-rainy-window-02-rain-watching.webp",
                        alt: "서로 다른 타이밍으로 창밖을 바라보는 HARU와 LUNA",
                        caption: "같은 움직임을 맞추는 대신 HARU와 LUNA의 반응 시점을 다르게 설계했습니다.",
                        aspect: "video",
                        fit: "cover"
                    }
                ]
            },
            {
                id: "synchronized-reactions",
                title: "둘을 동시에 움직이자 오히려 부자연스러웠습니다",
                paragraphs: [
                    "처음에는 현관 쪽 소리에 HARU와 LUNA가 함께 반응하도록 했습니다. 하지만 ‘동시에’, ‘함께’라는 표현 때문에 두 동물의 얼굴이 같은 속도와 각도로 움직였습니다. 실제 반려동물의 반응이라기보다 같은 장치를 가진 인형처럼 보였습니다.",
                    "같은 사건에 반응하더라도 시작 시점, 속도, 움직임의 크기를 다르게 설계하자 훨씬 자연스러워졌습니다."
                ],
                steps: [
                    "HARU는 먼저 눈으로 오른쪽을 보고, 이어서 고개를 조금 돌립니다.",
                    "약 1초 뒤 LUNA는 천천히 눈을 깜빡인 다음 시선만 옮깁니다.",
                    "두 동물의 속도와 움직임 범위를 서로 다르게 제한합니다."
                ]
            },
            {
                id: "unexpected-third-cat",
                title: "‘주인이 돌아온다’는 설명이 새 고양이를 만들었습니다",
                paragraphs: [
                    "가장 예상하지 못한 오류는 오른쪽 통로에서 새로운 고양이가 등장한 장면이었습니다. 프롬프트에 현관과 주인의 귀가를 설명하자, 모델이 그 상황을 화면 안에 새로운 존재가 들어오는 장면으로 해석한 것입니다.",
                    "이를 해결하기 위해 이야기 설명을 줄이고 화면에서 확인할 수 있는 조건만 남겼습니다.",
                    "이 경험을 통해 감성적인 상황 설명이 항상 좋은 결과를 만드는 것은 아니라는 점을 확인했습니다. 오류가 반복될 때는 서사를 줄이고, 화면에 보여야 하는 것과 절대 나타나면 안 되는 것을 구체적으로 적는 편이 효과적이었습니다."
                ],
                bullets: [
                    "장면에는 기존 HARU와 LUNA, 정확히 두 동물만 존재합니다.",
                    "소리는 화면 오른쪽 바깥에서 들리며 출처는 보이지 않습니다.",
                    "문과 통로는 움직이지 않고 비어 있습니다.",
                    "사람, 동물, 그림자, 반사체가 새로 등장하지 않습니다."
                ]
            },
            {
                id: "quieter-ending",
                title: "마지막은 두 동물이 똑같이 잠들지 않도록 했습니다",
                paragraphs: [
                    "마무리 장면에서는 HARU와 LUNA가 함께 잠들도록 시도했습니다. 두 동물이 거의 같은 순간에 자세를 바꾸자 다시 동작이 인위적으로 보였습니다. 최종 영상에서는 HARU만 엎드린 자세에서 고개를 낮추고 눈을 감도록 했습니다. LUNA는 벤치에 앉은 자세와 시선을 유지해 두 캐릭터의 행동을 분리했습니다."
                ],
                images: [
                    {
                        src: "/images/insights/haru-luna-rainy-window-03-quiet-ending.webp",
                        alt: "눈을 감고 쉬는 HARU와 창가에 앉아 있는 LUNA",
                        caption: "마지막 장면에서는 HARU만 쉬고 LUNA는 앉은 자세를 유지합니다.",
                        aspect: "video",
                        fit: "cover"
                    }
                ]
            },
            {
                id: "archive-to-final",
                title: "제작 자료에서 확인한 테스트와 최종 선택 기준",
                paragraphs: [
                    "남아 있는 제작 파일에는 작은 소리에 반응하는 동물, 현관을 바라보는 장면, 빗속을 보는 장면, 밥그릇 쪽으로 달리는 장면을 각각 시험한 결과와 15초·23초 중간 장면이 포함되어 있습니다. 사이트에 게시된 최종본은 별도의 1080×1920 H.264/AAC 파일이며 실제 길이는 31.58초입니다. 이 파일 기록은 제작 과정의 순서를 뒷받침하지만 폐기한 결과를 모델 전체의 성능으로 일반화하지는 않습니다.",
                    "최종 장면은 완성 편집에서 직접 확인되는 기준으로 골랐습니다. 화면에는 HARU와 LUNA만 남고, 두 캐릭터의 반응이 동시에 시작되지 않으며, 세로 구도가 흔들리지 않고, 마지막에는 서로 다른 자세를 유지해야 했습니다. 비와 조명이 보기 좋아도 새 동물이 등장하거나 특징적인 부위가 달라진 결과는 제외했습니다."
                ],
                bullets: [
                    "작업 파일의 길이가 아니라 실제 내보낸 최종본을 확인합니다.",
                    "분위기가 좋아도 새로운 대상이 등장한 결과는 제외합니다.",
                    "각 캐릭터의 반응 시작, 움직임 범위와 마지막 자세를 비교합니다.",
                    "처음부터 끝까지 승인한 9:16 구도가 읽히는지 확인합니다."
                ]
            },
            {
                id: "practical-rules",
                title: "이번 제작에서 얻은 실전 기준",
                paragraphs: [
                    "이번 작업은 큰 사건 없이 창밖을 바라보는 짧은 영상이지만, 실제 반려동물의 특징을 지키는 데 필요한 판단을 확인할 수 있었습니다. FourFeetz Studio는 완성된 결과뿐 아니라 이런 반복적인 수정 과정까지 바탕으로, 사진 속 반려동물이 자연스럽게 움직이는 맞춤형 추억 영상을 제작합니다."
                ],
                bullets: [
                    "외형 고정 요소와 장면 연출 요소를 프롬프트에서 분리합니다.",
                    "귀, 꼬리처럼 형태가 쉽게 변하는 부위는 불필요하게 움직이지 않습니다.",
                    "여러 캐릭터에게 같은 동작을 한꺼번에 지시하지 않습니다.",
                    "서로 다른 시작 시점, 속도, 움직임 범위를 지정합니다.",
                    "화면 밖 사건은 소리나 빛으로만 암시하고, 등장 요소는 엄격히 제한합니다.",
                    "문제가 생긴 영상을 계속 연장하기보다 안정적인 첫 이미지나 마지막 프레임에서 다시 시작합니다.",
                    "카메라를 고정하고 한 장면의 동작 수를 줄이면 얼굴과 체형을 유지하기 쉽습니다."
                ],
                videos: [
                    {
                        src: video,
                        poster: "/images/shorts/haru-luna/haru-luna-rainy-evening-vertical-v2-poster.webp",
                        title: "비 오는 창가, 하루와 루나의 조용한 저녁",
                        caption: "완성된 9:16 쇼츠에서 이번 제작기에 기록한 서로 다른 반응 타이밍, 절제된 움직임과 조용한 마무리를 확인할 수 있습니다. 영상의 기존 오디오도 그대로 유지했습니다.",
                        presentation: "portrait"
                    }
                ]
            }
        ],
        faqs: [
            {
                question: "HARU의 귀 모양은 왜 달라졌나요?",
                answer: "귀가 소리에 반응한다는 작은 지시가 외형 변화로 과장됐기 때문입니다. 귀 움직임을 제거하고 아래로 접힌 형태를 유지하도록 제한한 방식이 더 안정적이었습니다."
            },
            {
                question: "두 반려동물의 반응을 자연스럽게 만든 방법은 무엇인가요?",
                answer: "HARU와 LUNA가 동시에 같은 각도로 움직이지 않도록 시작 시점, 속도와 움직임 범위를 서로 다르게 설계했습니다."
            },
            {
                question: "예상하지 못한 추가 고양이는 어떻게 제거했나요?",
                answer: "주인의 귀가라는 서사를 줄이고 정확히 두 동물만 존재하며 통로는 비어 있고 새로운 사람·동물·그림자·반사체가 나타나지 않는다는 화면 조건으로 바꿨습니다."
            }
        ],
        related: [
            {
                label: "완성 쇼츠",
                title: "비 오는 창가, HARU와 LUNA의 조용한 저녁",
                href: "/ko/shorts/haru-luna-quiet-rainy-evening"
            },
            {
                label: "관련 캐릭터",
                title: "HARU 캐릭터 보기",
                href: "/ko/characters/haru"
            },
            {
                label: "관련 캐릭터",
                title: "LUNA 캐릭터 보기",
                href: "/ko/characters/luna"
            },
            {
                label: "도구 제작 가이드",
                title: "Google Flow 실제 제작 가이드",
                href: "/ko/insights/google-flow-complete-guide"
            },
            {
                label: "관련 가이드",
                title: "AI 영상 생성에서 자주 생기는 문제",
                href: "/ko/insights/common-ai-video-generation-failures"
            },
            {
                label: "관련 가이드",
                title: "AI 영상 캐릭터 일관성 문제 줄이기",
                href: "/ko/insights/reduce-character-inconsistency-ai-video"
            }
        ]
    }
};
}),
"[project]/lib/haruPoriTwoCharacterInsight.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "haruPoriTwoCharacterInsight",
    ()=>haruPoriTwoCharacterInsight
]);
const slug = "haru-pori-two-character-scene";
const published = "2026-08-21";
const haruPoriTwoCharacterInsight = {
    en: {
        slug,
        eyebrow: "FourFeetz Production Record",
        category: "Production Record",
        title: "Keeping Two Animal Characters Clear in One Short Scene",
        shortTitle: "Keeping HARU and PORI Clear in One Short Scene",
        description: "A scene-based production record of how HARU and PORI remain distinct through scale, position, action, and golden-hour composition in a published vertical short.",
        hero: "/images/shorts/haru/short-003-cover.png",
        heroAlt: "HARU and PORI together among flowers in the vertical cover for A Golden Evening Together",
        heroCaption: "The published cover keeps HARU and PORI visible as separate silhouettes while the flower garden and evening light establish the shared setting.",
        published,
        updated: published,
        readTime: "8 min read",
        verdict: "A two-character short becomes readable when the frame gives each character a separate visual job. In A Golden Evening Together, body scale, screen position, action timing, and a quiet final pose explain the friendship without asking both characters to perform at once.",
        tags: [
            "HARU",
            "PORI",
            "Two-Character Scene",
            "Vertical Video",
            "Published Work"
        ],
        keywords: [
            "two animal characters in one scene",
            "HARU and PORI",
            "vertical character composition",
            "AI animated short production"
        ],
        tools: [
            "Google Flow",
            "Kling AI",
            "ChatGPT"
        ],
        characters: [
            "HARU",
            "PORI"
        ],
        sections: [
            {
                id: "the-published-scene",
                title: "The Production Question Was Readability, Not More Action",
                paragraphs: [
                    "A Golden Evening Together is an 18-second, 9:16 FourFeetz short in which HARU and PORI meet among flowers, run through the garden, and settle beside each other. The public sequence already contains a beginning, an active middle, and a resting finish. That compact arc gives the scene its meaning, but it also creates a practical question: can a viewer identify both characters quickly enough to understand that the moment is about their relationship?",
                    "HARU and PORI do not need labels inside the film. Their visible differences carry that work. HARU is a cream-white Jindo puppy with upright ears and a brown scarf. PORI is a smaller apricot poodle with curls and a green neckerchief. Those distinctions are documented on their public character pages and remain useful only when the framing does not hide them. The production task was therefore to protect recognizable shape, color, and placement while the garden and golden light remained part of the story."
                ],
                videos: [
                    {
                        src: "/videos/shorts/haru/short-003.mp4",
                        poster: "/images/shorts/haru/short-003-cover.png",
                        title: "Play HARU and PORI — A Golden Evening Together",
                        caption: "The finished public short is the primary evidence for the scene observations in this record.",
                        presentation: "portrait"
                    }
                ]
            },
            {
                id: "separate-silhouettes",
                title: "Let Size and Screen Position Do the First Explanation",
                paragraphs: [
                    "The finished frames do not make the two characters compete for the same patch of screen. HARU’s larger, pale body and upright ears produce one silhouette; PORI’s compact body and rounder apricot outline produce another. Space between those shapes matters. When two furry characters overlap in a narrow vertical frame, color boundaries and limbs can merge before the viewer has learned who is who.",
                    "A wider garden view gives the eye three levels of information in a useful order: two distinct figures, the direction of their shared attention, and the flower-filled environment around them. The background is detailed, but the warm flowers sit lower in the frame and do not replace the characters as the focal point. This is an observable choice in the published image, not a claim that every earlier composition failed."
                ],
                images: [
                    {
                        src: "/images/shorts/haru/short-003-wide.png",
                        alt: "Wide vertical scene with HARU and PORI separated clearly in a golden flower garden",
                        caption: "The wider scene preserves a readable gap between the characters and leaves enough garden context to establish place and mood.",
                        presentation: "portrait",
                        fit: "contain"
                    }
                ]
            },
            {
                id: "divide-the-action",
                title: "Give Each Beat One Dominant Reading",
                paragraphs: [
                    "Two characters moving together can look lively, yet simultaneous complex actions create ambiguity in a short scene. A turn, a crossing path, a camera move, and a reaction all occurring together can make it unclear which change matters. The published short uses a simpler progression: meeting, shared play, then rest. Each beat can be understood before the next one arrives.",
                    "This does not mean one character must become motionless. Small reactions can support the active character, but they should not cover a face, erase the gap between bodies, or reverse the established screen relationship without a reason. In a vertical edit, the useful question is not how much movement fits inside eighteen seconds. It is whether the viewer can still describe what each character is doing after a single viewing."
                ],
                note: "The repository does not contain rejected motion clips or a generation log for this short, so this record does not invent a failed take. It separates general production risk from choices visible in the finished work."
            },
            {
                id: "golden-hour-balance",
                title: "Use Golden-Hour Mood Without Washing Out Identity",
                paragraphs: [
                    "Golden-hour light ties the garden together, but atmosphere cannot come at the cost of character separation. HARU’s cream coat is already close to the brightest flowers and highlights. PORI’s apricot curls are close to the warmer background hues. The finished images keep the brown scarf, green neckerchief, facial areas, and body edges readable enough to resist that color overlap.",
                    "The quiet side-by-side frame is especially useful because the relationship is visible in distance and posture. The scene does not need a large gesture to announce friendship. Their shared resting direction, close placement, and the remaining distinction between pale and apricot fur carry the idea. The lower energy also gives the short a clear endpoint after the running beat."
                ],
                images: [
                    {
                        src: "/images/shorts/haru/short-003-together.png",
                        alt: "HARU and PORI resting side by side in golden evening light among garden flowers",
                        caption: "The final resting composition communicates closeness through posture and distance while preserving each character’s outline and color cues.",
                        presentation: "portrait",
                        fit: "contain"
                    }
                ]
            },
            {
                id: "reuse-the-review",
                title: "A Reusable Review Pass for Two-Character Shorts",
                paragraphs: [
                    "The lesson we carry forward is a review order, not a hidden prompt. First, pause on the opening and check whether both characters are identifiable at phone size. Next, watch without sound and name the dominant action in each beat. Then inspect crossings and contact: one body should not conceal the other character’s face or defining accessory at the moment the story depends on recognition.",
                    "Finally, compare the active beat with the ending. If every part has the same motion level, the relationship can feel like undifferentiated activity. A quieter final pose can reveal what the action was building toward. For HARU and PORI, the rest beside each other completes the idea established by the meeting and shared run: two different personalities have arrived in the same calm moment."
                ],
                bullets: [
                    "Can both silhouettes be named immediately on a phone-sized frame?",
                    "Does each beat have one dominant action and a readable response?",
                    "Are faces, scarves, neckerchiefs, and body edges clear during crossings?",
                    "Does the light preserve separation between fur and background?",
                    "Does the final pose explain the relationship rather than merely stop the motion?"
                ]
            }
        ],
        faqs: [
            {
                question: "Where can I watch the finished HARU and PORI short?",
                answer: "The complete 18-second vertical film is available on the FourFeetz short page for HARU & PORI — A Golden Evening Together."
            },
            {
                question: "Did FourFeetz document failed versions of this scene?",
                answer: "No rejected clips or generation-count record for this short are present in the public repository, so this article discusses risks as review criteria rather than claiming a specific failed take."
            },
            {
                question: "What is the simplest two-character check?",
                answer: "Pause at phone size and confirm that each character has a distinct silhouette, position, and visible identity cue before evaluating finer motion."
            }
        ],
        related: [
            {
                label: "Published Short",
                title: "Watch A Golden Evening Together",
                href: "/shorts/haru-ep03-best-friends"
            },
            {
                label: "Related Character",
                title: "Meet HARU",
                href: "/characters/haru"
            },
            {
                label: "Related Character",
                title: "Meet PORI",
                href: "/characters/pori"
            },
            {
                label: "Related Production Record",
                title: "How We Keep Animal Motions Simple",
                href: "/insights/why-we-keep-animal-motions-simple"
            }
        ]
    },
    ko: {
        slug,
        eyebrow: "FourFeetz 실제 제작 기록",
        category: "실제 제작 기록",
        title: "하나의 짧은 장면에서 두 동물 캐릭터를 분명하게 보여주는 방법",
        shortTitle: "HARU와 PORI를 한 장면에서 분명하게 보여주는 방법",
        description: "공개 쇼츠에서 HARU와 PORI를 몸 크기, 화면 위치, 행동과 황금빛 구도로 구분한 선택을 살펴보는 실제 제작 기록입니다.",
        hero: "/images/shorts/haru/short-003-cover.png",
        heroAlt: "황금빛 꽃밭에 함께 있는 HARU와 PORI를 담은 세로형 쇼츠 대표 이미지",
        heroCaption: "공개된 대표 이미지는 두 캐릭터의 실루엣을 분리해 보여주면서 꽃밭과 저녁빛으로 하나의 공간을 만듭니다.",
        published,
        updated: published,
        readTime: "약 8분",
        verdict: "두 캐릭터 장면은 각자에게 다른 시각적 역할을 줄 때 읽기 쉬워집니다. 이 작품은 몸 크기, 화면 위치, 행동 순서와 조용한 마지막 자세로 두 캐릭터의 관계를 설명합니다.",
        tags: [
            "HARU",
            "PORI",
            "두 캐릭터 장면",
            "세로 영상",
            "공개 작품"
        ],
        keywords: [
            "두 동물 캐릭터 장면",
            "HARU와 PORI",
            "세로 영상 캐릭터 구도",
            "AI 애니메이션 쇼츠 제작"
        ],
        tools: [
            "Google Flow",
            "Kling AI",
            "ChatGPT"
        ],
        characters: [
            "HARU",
            "PORI"
        ],
        sections: [
            {
                id: "published-scene",
                title: "더 많은 움직임보다 먼저 해결할 것은 가독성이었습니다",
                paragraphs: [
                    "A Golden Evening Together는 HARU와 PORI가 꽃밭에서 만나 함께 달리고, 나란히 쉬는 과정을 담은 18초 길이의 9:16 쇼츠입니다. 시작과 활동적인 중간, 잔잔한 마무리가 짧은 시간 안에 이어집니다. 이때 중요한 제작 질문은 동작을 얼마나 많이 넣을 수 있는지가 아니라, 시청자가 두 캐릭터를 빠르게 구분하고 둘의 관계를 이해할 수 있는지였습니다.",
                    "HARU는 곧게 선 귀와 크림색 털, 갈색 스카프가 특징인 진돗개 강아지이고 PORI는 살구색 곱슬털과 초록색 네커치프가 특징인 작은 푸들입니다. 두 캐릭터 페이지에 공개된 이 차이는 화면에서 가려지지 않을 때만 기능합니다. 그래서 꽃과 황금빛 분위기를 유지하면서도 형태, 색과 위치가 서로 섞이지 않도록 보는 일이 장면 검토의 출발점이 됩니다."
                ],
                videos: [
                    {
                        src: "/videos/shorts/haru/short-003.mp4",
                        poster: "/images/shorts/haru/short-003-cover.png",
                        title: "HARU와 PORI — A Golden Evening Together 재생",
                        caption: "이 기록의 장면 관찰은 저장소에 있는 실제 공개 쇼츠를 기준으로 합니다.",
                        presentation: "portrait"
                    }
                ]
            },
            {
                id: "silhouette-position",
                title: "몸 크기와 화면 위치가 먼저 차이를 설명하게 합니다",
                paragraphs: [
                    "완성 프레임에서 두 캐릭터는 같은 화면 자리를 차지하려고 경쟁하지 않습니다. HARU의 더 크고 밝은 몸과 곧게 선 귀는 하나의 실루엣을 만들고, PORI의 작은 체형과 둥근 살구색 윤곽은 다른 실루엣을 만듭니다. 좁은 세로 화면에서 털이 많은 두 동물이 겹치면 팔다리와 색 경계가 합쳐져 누가 누구인지 배우기도 전에 인상이 흐려질 수 있습니다.",
                    "넓은 정원 프레임은 두 인물, 함께 향하는 시선, 주변 꽃밭의 순서로 정보를 읽게 합니다. 배경의 디테일은 풍부하지만 꽃이 인물의 얼굴과 윤곽을 대신하지 않습니다. 이것은 공개 이미지에서 확인할 수 있는 완성 장면의 선택이며, 저장소에 없는 이전 구도가 실패했다고 주장하는 근거는 아닙니다."
                ],
                images: [
                    {
                        src: "/images/shorts/haru/short-003-wide.png",
                        alt: "황금빛 꽃밭에서 서로 구분되는 위치에 있는 HARU와 PORI의 넓은 세로 장면",
                        caption: "넓은 구도는 두 캐릭터 사이의 간격과 정원의 분위기를 함께 유지합니다.",
                        presentation: "portrait",
                        fit: "contain"
                    }
                ]
            },
            {
                id: "action-order",
                title: "한 장면에는 하나의 주된 읽을거리를 둡니다",
                paragraphs: [
                    "두 캐릭터가 동시에 복잡하게 움직이면 활기차 보일 수 있지만, 짧은 장면에서는 무엇을 봐야 하는지 불분명해집니다. 방향 전환, 동선 교차, 카메라 이동과 표정 반응이 한꺼번에 일어나면 중요한 변화가 묻힙니다. 공개 쇼츠는 만남, 함께 달리는 놀이, 휴식이라는 단순한 진행을 사용해 각 단계가 읽힌 뒤 다음 단계로 넘어갑니다.",
                    "한 캐릭터가 움직일 때 다른 캐릭터가 완전히 멈춰야 한다는 뜻은 아닙니다. 작은 반응은 주된 행동을 도울 수 있지만 얼굴을 가리거나 두 몸의 간격을 없애거나, 이유 없이 기존 화면 관계를 뒤집지 않아야 합니다. 18초 안에 몇 가지 동작을 넣었는지보다 한 번 본 뒤 각 캐릭터가 무엇을 했는지 말할 수 있는지가 더 실용적인 기준입니다."
                ],
                note: "저장소에는 이 쇼츠의 폐기 영상이나 생성 횟수 기록이 없습니다. 따라서 구체적인 실패본을 만들지 않고, 일반적인 위험과 완성 작품에서 확인되는 선택을 구분했습니다."
            },
            {
                id: "golden-light",
                title: "황금빛 분위기 속에서도 정체성 단서를 남깁니다",
                paragraphs: [
                    "황금빛 조명은 정원을 하나의 공간으로 묶지만 두 캐릭터의 구분을 약하게 만들 수도 있습니다. HARU의 크림색 털은 밝은 꽃과 하이라이트에 가깝고, PORI의 살구색 털은 따뜻한 배경색과 가깝습니다. 완성 이미지에서는 갈색 스카프, 초록색 네커치프, 얼굴과 몸의 가장자리가 남아 있어 비슷한 색조 안에서도 각 캐릭터를 찾을 수 있습니다.",
                    "나란히 누운 마지막 프레임은 관계를 보여주는 데 특히 유용합니다. 큰 제스처 없이도 같은 방향의 자세, 가까운 거리, 서로 다른 털색과 윤곽이 친밀함을 설명합니다. 앞선 달리기보다 에너지를 낮춘 덕분에 놀이가 어디로 도착했는지도 분명해집니다."
                ],
                images: [
                    {
                        src: "/images/shorts/haru/short-003-together.png",
                        alt: "황금빛 꽃밭에서 나란히 쉬는 HARU와 PORI",
                        caption: "마지막 휴식 구도는 각자의 윤곽을 유지하면서 자세와 거리로 친밀함을 보여줍니다.",
                        presentation: "portrait",
                        fit: "contain"
                    }
                ]
            },
            {
                id: "review-checklist",
                title: "다음 두 캐릭터 장면에도 사용할 검토 순서",
                paragraphs: [
                    "이 작품에서 가져갈 수 있는 것은 비공개 프롬프트가 아니라 검토 순서입니다. 먼저 첫 화면을 휴대전화 크기로 줄이고 두 캐릭터를 바로 구분할 수 있는지 봅니다. 다음에는 소리를 끄고 각 구간의 주된 행동을 한 문장으로 말해 봅니다. 동선이 교차하거나 몸이 닿는 순간에는 얼굴과 특징적인 소품이 이야기상 필요한 때 가려지지 않는지 확인합니다.",
                    "마지막으로 활동적인 구간과 끝 자세를 비교합니다. 모든 구간의 움직임 강도가 같으면 관계보다 활동량만 남기 쉽습니다. HARU와 PORI가 함께 쉬는 마지막 자세는 만남과 달리기가 향한 결과를 보여줍니다. 서로 다른 두 성격이 같은 잔잔한 순간에 도착했다는 것이 이 짧은 장면의 완성점입니다."
                ],
                bullets: [
                    "휴대전화 크기에서도 두 실루엣을 즉시 구분할 수 있는가",
                    "각 구간에 하나의 주된 행동과 읽기 쉬운 반응이 있는가",
                    "교차 순간에도 얼굴과 스카프, 네커치프가 보이는가",
                    "조명이 털과 배경의 경계를 지우지 않는가",
                    "마지막 자세가 단순한 정지가 아니라 관계를 설명하는가"
                ]
            }
        ],
        faqs: [
            {
                question: "완성된 HARU와 PORI 쇼츠는 어디에서 볼 수 있나요?",
                answer: "FourFeetz의 HARU & PORI — A Golden Evening Together 쇼츠 페이지에서 18초 세로 영상을 볼 수 있습니다."
            },
            {
                question: "이 장면의 실패본도 공개되어 있나요?",
                answer: "공개 저장소에는 폐기 영상이나 생성 횟수 기록이 없어, 이 글은 특정 실패를 주장하지 않고 위험 요소를 검토 기준으로 설명합니다."
            },
            {
                question: "가장 간단한 두 캐릭터 점검 방법은 무엇인가요?",
                answer: "휴대전화 크기로 프레임을 멈춘 뒤 두 캐릭터의 실루엣, 위치와 특징적인 단서가 각각 보이는지 먼저 확인합니다."
            }
        ],
        related: [
            {
                label: "공개 쇼츠",
                title: "A Golden Evening Together 보기",
                href: "/ko/shorts/haru-ep03-best-friends"
            },
            {
                label: "관련 캐릭터",
                title: "HARU 캐릭터 보기",
                href: "/ko/characters/haru"
            },
            {
                label: "관련 캐릭터",
                title: "PORI 캐릭터 보기",
                href: "/ko/characters/pori"
            },
            {
                label: "관련 제작 기록",
                title: "동물 캐릭터 움직임을 단순하게 유지하는 이유",
                href: "/ko/insights/why-we-keep-animal-motions-simple"
            }
        ]
    }
};
}),
"[project]/lib/heroVideos.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "koreanHeroVideos",
    ()=>koreanHeroVideos
]);
const koreanHeroVideos = {
    home: {
        src: "/images/works/haru-first-journey/haru.mp4",
        poster: "/images/works/haru-first-journey/hero.png",
        accessibleLabel: "HARU의 첫 여정을 담은 FourFeetz 공개 필름",
        posterAlt: "FourFeetz 오리지널 캐릭터 HARU의 첫 여정",
        badge: "FourFeetz 공개 제작 사례",
        title: "HARU — First Journey",
        description: "FourFeetz Studios가 공개한 오리지널 캐릭터 필름입니다.",
        ratio: "landscape",
        objectFit: "contain",
        preload: "auto"
    },
    myPetStory: {
        src: "/videos/shorts/haru-luna/haru-luna-rainy-evening-vertical-v2.mp4",
        poster: "/images/shorts/haru-luna/haru-luna-rainy-evening-vertical-v2-poster.webp",
        accessibleLabel: "비 오는 저녁을 함께 보내는 HARU와 LUNA의 공개 세로형 영상",
        posterAlt: "비 오는 창가에서 함께 시간을 보내는 HARU와 LUNA",
        badge: "FourFeetz 공개 제작 사례",
        title: "HARU & LUNA — Rainy Evening",
        description: "함께한 일상의 감정을 담은 FourFeetz 오리지널 캐릭터 공개 쇼츠입니다.",
        ratio: "portrait",
        objectFit: "contain",
        preload: "metadata"
    },
    petBusiness: {
        src: "/videos/services/pet-grooming-hotel-promo.mp4",
        poster: "/images/services/pet-grooming-hotel-cover.webp",
        accessibleLabel: "애견미용실과 반려동물 호텔을 위한 FourFeetz 세로형 홍보 콘셉트 영상",
        posterAlt: "밝은 애견미용실에서 편안하게 쉬는 푸들",
        badge: "서비스 콘셉트 영상",
        title: "애견미용실·호텔 홍보영상",
        description: "특정 고객 의뢰가 아닌 FourFeetz의 공개 업체용 제작 사례입니다.",
        ratio: "portrait",
        objectFit: "contain",
        preload: "metadata"
    }
};
}),
"[project]/lib/howHaruInsight.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "howHaruInsight",
    ()=>howHaruInsight
]);
const howHaruInsight = {
    slug: "how-haru-was-created",
    title: "How HARU Was Created: Building a Consistent AI Character for Film",
    shortTitle: "How HARU Was Created",
    description: "The official FourFeetz production story behind HARU: visual identity, failed character tests, reference sheets, first-shot images, character drift, camera and lighting review, and the path from still image to AI animation.",
    eyebrow: "FourFeetz Official Production Notes",
    hero: "/images/insights/premium/how-haru-hero.png",
    published: "2026-07-01",
    updated: "2026-07-19",
    readTime: "24 min read",
    verdict: "HARU became consistent when we stopped treating each image as a new illustration and started treating every shot as evidence for the same performer. A small set of protected identity traits, approved angle references, a first-shot image, and review in the edit did more for continuity than a longer prompt ever could.",
    category: "Behind the Scenes",
    tags: [
        "CHARACTERS",
        "AI VIDEO",
        "WORKFLOW",
        "FILMMAKING",
        "BEHIND THE SCENES"
    ],
    keywords: [
        "AI character consistency",
        "consistent AI character",
        "AI character development",
        "character drift in AI video",
        "AI animation character workflow",
        "creating a consistent character",
        "HARU FourFeetz"
    ],
    tools: [
        "ChatGPT",
        "Google Flow",
        "Runway",
        "Kling AI",
        "Suno",
        "CapCut"
    ],
    characters: [
        "HARU"
    ],
    sections: [
        {
            id: "introduction",
            title: "Introduction: HARU Is a Character, Not a Prompt",
            paragraphs: [
                "HARU began as a story need. FourFeetz wanted a small, emotionally readable character who could carry quiet films about first steps, new places, friendship, home, and curiosity. The character had to work in a close portrait, a wide landscape, a moving shot, a vertical edit, and a music cover without feeling redesigned each time.",
                "That requirement changed the work from image generation into character development. A beautiful puppy image was not enough. HARU needed a stable age, silhouette, face, coat, accessories, temperament, and way of moving. Each approved result also had to provide usable evidence for the next shot rather than becoming an isolated success.",
                "This article shares the practical, public layer of that process. It explains what we protected, what failed, how we reviewed drift, and why the first-shot image became the center of our AI animation workflow. Our proprietary master prompts, model weighting, internal cost totals, and full production system remain private."
            ],
            note: "The most important change was conceptual: we stopped asking whether an image was cute and started asking whether the audience would believe it was the same HARU."
        },
        {
            id: "why-we-created-haru",
            title: "Why We Created HARU",
            paragraphs: [
                "FourFeetz is being built as an AI animation studio, so its first lead character needed more than a recognizable thumbnail. HARU had to support a long-term world: original films, Shorts, music, production notes, and future scenes with other FourFeetz characters. The design needed enough specificity to be ownable and enough simplicity to survive different tools and formats.",
                "We chose a two-month-old Korean Jindo puppy as the starting idea because courage, loyalty, curiosity, and innocence fit the stories we wanted to tell. The goal was never documentary realism or a generic mascot. HARU would be gentle and brave, capable of wonder without exaggerated comedy, and expressive without changing into a different puppy from shot to shot.",
                "This story purpose became a production filter. When a test made HARU look older, more glamorous, more toy-like, or more like another breed, it could be attractive and still be wrong. Character development became the discipline of rejecting appealing alternatives that weakened the long-term identity."
            ]
        },
        {
            id: "first-character-tests",
            title: "The First Character Tests",
            paragraphs: [
                "The earliest tests explored coat length, ear shape, muzzle width, eye size, puppy proportions, scarf construction, and name-tag scale. Small changes produced surprisingly different personalities. A narrower muzzle could make HARU feel older. Oversized eyes pushed the design toward a toy. Darker ears or a heavier coat could shift the apparent breed.",
                "We learned not to approve a character from one front-facing portrait. A design that appeared convincing head-on could collapse in profile, lose the scarf from the back, or change body length while walking. We therefore moved from single portraits to turnarounds, expressions, actions, and close-up detail checks.",
                "Rejected images are not published here as anonymous decoration. Without context they could be mistaken for official references and re-enter the production chain. The public sheet below instead shows the categories we learned to test: angle, expression, action, materials, scale, and accessories."
            ],
            images: [
                {
                    src: "/images/insights/haru-character-sheet-v1.png",
                    alt: "HARU character sheet showing turnaround views, expressions, actions, poses, movement, accessories, palette, scale, and identity rules",
                    caption: "Public reference sheet v1.0. The turnaround, expression, movement, accessory, and scale panels reveal problems that a single hero portrait cannot expose.",
                    fit: "contain",
                    aspect: "landscape"
                }
            ]
        },
        {
            id: "visual-identity",
            title: "Defining HARU’s Visual Identity",
            paragraphs: [
                "We divided identity into traits that should remain stable and shot details that are allowed to change. Stable traits include HARU’s young age, compact puppy proportions, fluffy white-to-cream coat, light cream-brown ears, warm round brown eyes, softly folded ears, brown scarf, and small matte-gold bone tag engraved with HARU.",
                "Shot details include pose, expression, camera distance, environment, direction of light, and visible fur texture. Keeping those groups separate matters. If every property is flexible, a model may solve a new camera angle by redesigning the muzzle, ears, body, or accessories.",
                "Personality is identity too. HARU’s expressions should feel gentle, curious, friendly, and brave. A dramatic snarl, hyperactive performance, or fashion-like pose can preserve fur and tag while still breaking the character. We review behavior alongside appearance because the audience reads both as one performance."
            ],
            images: [
                {
                    src: "/images/insights/haru-official-face-pack.png",
                    alt: "HARU official face pack with front, three-quarter, side, back, curious, excited, surprised, wink, and gentle smile views",
                    caption: "Official public face pack used to compare facial structure, ear placement, scarf, tag, and expression across ten controlled views.",
                    fit: "contain",
                    aspect: "landscape"
                }
            ]
        },
        {
            id: "character-drift",
            title: "Character Drift and Failed Results",
            paragraphs: [
                "Character drift rarely arrives as one obvious failure. It accumulates through substitutions: ears become orange, the coat turns pure white, eyes enlarge, the muzzle shortens, the scarf becomes a collar, or the bone tag changes shape. A clip may preserve the face at the start and quietly change age or body proportions by the final frames.",
                "The most deceptive results were visually polished. Strong lighting and cinematic depth could hide that HARU no longer matched the reference. We learned to review identity before beauty: silhouette first, face second, coat and accessories third, then motion and finishing. If identity failed, color grading could not rescue the shot.",
                "We stopped describing failure as simply ‘wrong.’ A useful rejection note identifies physical drift: ear tips too saturated, muzzle too narrow, tag oversized, scarf missing at three-quarter back, or body too tall for a two-month-old puppy. Specific notes make the next controlled test more informative."
            ],
            table: {
                title: "Character drift review language",
                headers: [
                    "Review layer",
                    "Protected evidence",
                    "Common drift signal",
                    "Decision"
                ],
                rows: [
                    [
                        "Silhouette",
                        "Compact puppy scale and folded ears",
                        "Long legs or adult body",
                        "Reject before detail review"
                    ],
                    [
                        "Face",
                        "Eye spacing, muzzle width, gentle expression",
                        "Toy-like eyes or narrow muzzle",
                        "Return to approved angle"
                    ],
                    [
                        "Materials",
                        "Cream coat, light ear tips, brown scarf",
                        "Pure white fur or orange ears",
                        "Correct reference conflict"
                    ],
                    [
                        "Accessories",
                        "Small gold tag and old brown scarf",
                        "New collar, missing tag, wrong scale",
                        "Regenerate or redesign framing"
                    ],
                    [
                        "Behavior",
                        "Curious, gentle, brave",
                        "Aggressive or exaggerated acting",
                        "Rewrite the performance beat"
                    ]
                ]
            },
            note: "Before consistency rules, an attractive result was sometimes approved too early. After consistency rules, a shot must pass identity, performance, continuity, and edit reviews in that order."
        },
        {
            id: "consistent-character-system",
            title: "Building a Consistent Character System",
            paragraphs: [
                "The consistency system is a curated set of evidence, not a folder of every successful-looking image. We keep neutral front and three-quarter anchors, profile and back evidence, expression references, accessory details, scale notes, and approved scene frames. Each reference has a purpose, and conflicting references are removed rather than averaged together.",
                "For a new shot we select the smallest reference set that proves the required geometry. A front portrait is useful for a close facial beat but weak evidence for a walking profile. A turnaround helps with orientation, while a prior scene frame helps with environment, light, and editorial continuity. More references are not better if they disagree.",
                "The system separates identity facts from shot facts. Identity facts describe who HARU is. Shot facts describe what HARU is doing now. This keeps a new location, lens, or lighting instruction from competing with the features that make the character recognizable."
            ],
            visual: "consistency",
            images: [
                {
                    src: "/images/insights/haru-character-sheet.png",
                    alt: "Earlier public HARU reference sheet with front, three-quarter, side, and walking views plus color and accessory notes",
                    caption: "Earlier public reference sheet—not a rejected character. It established identity anchors, while later sheets expanded angle, action, and expression coverage.",
                    fit: "contain",
                    aspect: "standard"
                }
            ]
        },
        {
            id: "first-shot-image",
            title: "First Shot Image as the Main Reference",
            paragraphs: [
                "For animation, the most important working asset is often the first-shot image. It is where character identity, environment, camera height, composition, light direction, and the opening phase of action meet. Starting motion from an approved frame gives the video model less visual information to invent.",
                "We do not treat the first shot as a poster. It must leave room for movement, preserve screen direction, and support the intended ending. If HARU will step from a car toward a house, the frame needs believable paw placement, clearance around the body, a readable destination, and enough background structure to survive camera motion.",
                "The frame is reviewed at full size and at delivery size. Eyes, ear folds, scarf, and tag must survive close review, while silhouette and direction must remain legible on mobile. Only then does the image become the motion reference."
            ],
            images: [
                {
                    src: "/images/works/haru-first-journey/gallery/first-step.png",
                    alt: "Approved HARU first-shot frame stepping down from a vehicle in warm daylight",
                    caption: "Approved first-shot image from HARU: First Journey. Pose, doorway, light direction, and ground contact provide concrete evidence for the first movement.",
                    aspect: "video"
                }
            ],
            prompt: "Simplified educational example\n\nUse the supplied approved HARU frame as identity and composition evidence. HARU carefully places the front paw on the gravel, then shifts weight forward. Keep the young puppy proportions, cream coat, folded light-brown ears, brown scarf, and small gold HARU tag stable. Camera remains low and steady. Preserve the warm side light and car doorway. One subject action; no new objects or costume changes."
        },
        {
            id: "camera-lighting-composition",
            title: "Camera, Lighting, and Composition Tests",
            paragraphs: [
                "The same character can appear different under a high camera, wide lens, hard backlight, or deep shadow. We test camera and lighting as part of identity preservation, not decoration added after approval. Puppy-eye-level framing tends to protect HARU’s proportions; steep overhead views can compress the muzzle and enlarge the head.",
                "Lighting affects color identity. Warm sunset can push ears too orange, while a cool interior can erase the cream gradient in the coat. We compare face, ear tips, scarf, and tag against the approved reference, then decide whether a difference reads as believable illumination or a redesign.",
                "Composition determines what the model must invent. A clean three-quarter frame with visible paws and a stable horizon is easier to animate than an extreme crop with occluded accessories. When a shot demands unsupported geometry, we first ask whether a clearer camera angle can tell the same story."
            ],
            visual: "camera",
            images: [
                {
                    src: "/images/works/haru-first-journey/gallery/arrival.png",
                    alt: "HARU in a wide golden-hour arrival composition beside a car and country house",
                    caption: "Wide world frame: the low camera protects HARU’s scale while the path and house establish the direction of the journey.",
                    aspect: "video"
                },
                {
                    src: "/images/works/haru-first-journey/gallery/window-scene.png",
                    alt: "HARU in a quiet window scene with soft interior light and a close emotional composition",
                    caption: "Closer feeling frame: soft interior light changes the coat response, so face and accessory checks remain part of approval.",
                    aspect: "video"
                }
            ]
        },
        {
            id: "still-to-motion",
            title: "From Still Image to Moving Character",
            paragraphs: [
                "Image-to-video introduces drift over time. HARU can begin accurately, turn the head, and end with different ears, eyes, fur, or tag. Motion review therefore includes middle and final frames, not only the attractive opening thumbnail.",
                "We had better results when each clip carried one readable performance beat and one restrained camera behavior. A head turn plus a gentle push is testable. Running, barking, looking up, changing direction, and orbiting the camera in one request create too many opportunities to improvise anatomy and staging.",
                "The final seconds matter because an accepted end frame may become the reference for the next shot. We look for a stable body, complete paws, unchanged accessories, believable weight, and editorial breathing room. If the middle motion is appealing but the handoff frame is broken, the clip may still be unusable."
            ],
            images: [
                {
                    src: "/images/works/haru-first-journey/video-thumbnails/haru-steps-toward-house.jpg",
                    alt: "Final HARU video frame walking toward the house after an approved first-shot image",
                    caption: "First shot to video frame: the accepted motion preserves destination, light, scale, and a readable HARU silhouette for the edit.",
                    aspect: "video"
                }
            ]
        },
        {
            id: "before-after",
            title: "Before and After: What Changed in Our Decisions",
            paragraphs: [
                "The strongest before-and-after comparison is not a beauty upgrade. It is a decision upgrade. Before the system, we searched broadly, approved isolated favorites, and repaired continuity late. After the system, we define protected traits, select angle evidence, approve a first-shot image, test restrained motion, and review every candidate beside neighboring shots.",
                "The final HARU does not come from making every frame identical. Light, pose, expression, and camera distance still change. Consistency means those changes belong to the same young character and the same story world. Variation is useful when identity remains stable."
            ],
            table: {
                title: "Production practice before and after consistency rules",
                headers: [
                    "Stage",
                    "Before",
                    "After",
                    "Why it improved"
                ],
                rows: [
                    [
                        "Character approval",
                        "One appealing portrait",
                        "Turnaround, detail, scale, and expression evidence",
                        "Hidden angle failures appear earlier"
                    ],
                    [
                        "Shot setup",
                        "Text description alone",
                        "Approved first-shot image plus a physical brief",
                        "Less geometry is invented"
                    ],
                    [
                        "Motion",
                        "Many actions in one request",
                        "One performance beat and one camera behavior",
                        "Drift is easier to diagnose"
                    ],
                    [
                        "Review",
                        "Judge the clip alone",
                        "Compare identity and adjacent edit frames",
                        "Continuity becomes visible"
                    ],
                    [
                        "Finishing",
                        "Polish promising output",
                        "Finish only after identity and edit approval",
                        "Time is not spent rescuing unusable shots"
                    ]
                ]
            }
        },
        {
            id: "tools-workflow",
            title: "Tools and Production Workflow",
            paragraphs: [
                "No single tool created HARU. Story and continuity notes shape the brief; image tools prepare reference frames; Google Flow, Runway, and Kling AI serve different motion and scene-development needs; Suno supports music exploration; and CapCut supports timing, sound, captions, and delivery versions. The exact combination can change as tools change.",
                "The stable part is the approval pipeline: story intention, identity evidence, shot planning, first-shot image, motion test, continuity review, rough edit, sound, finishing, and publishing. A tool earns a place only when it solves the current production question without damaging approved work.",
                "We keep development and production separate. Early exploration may be broad. Once a direction is approved, production becomes narrower: named shots, controlled variables, clear rejection notes, and no upscaling until the edit proves the asset is needed."
            ],
            visual: "pipeline",
            table: {
                title: "Public FourFeetz character workflow",
                headers: [
                    "Gate",
                    "Evidence",
                    "Review question",
                    "Output"
                ],
                rows: [
                    [
                        "Story",
                        "Beat and audience feeling",
                        "What must HARU communicate?",
                        "One-sentence shot purpose"
                    ],
                    [
                        "Identity",
                        "Approved angle and detail references",
                        "Is this unmistakably HARU?",
                        "Reference set"
                    ],
                    [
                        "First shot",
                        "Composition and action start",
                        "Can it support motion and the edit?",
                        "Approved source image"
                    ],
                    [
                        "Motion",
                        "Short controlled tests",
                        "Does identity survive every phase?",
                        "Candidate clips"
                    ],
                    [
                        "Edit",
                        "Neighboring shots and sound",
                        "Does the sequence feel continuous?",
                        "Approved timeline"
                    ],
                    [
                        "Delivery",
                        "Horizontal and vertical previews",
                        "Is HARU legible on target?",
                        "Published master"
                    ]
                ]
            }
        },
        {
            id: "mistakes",
            title: "Mistakes We Made",
            paragraphs: [
                "We tried to solve identity with longer descriptions when the real problem was weak or conflicting visual evidence. We kept attractive generations that did not agree with the approved age or accessories. We sometimes evaluated motion only at normal speed and missed drift visible in individual frames.",
                "We also asked too much of one shot. Complex body action, expressive acting, environmental movement, and a dramatic camera move can each be reasonable, but combining them makes diagnosis difficult. When a result fails, the team cannot tell which instruction caused the instability.",
                "Another mistake was polishing before editing. Upscaling, sound design, and color work create attachment to a clip. The rough edit is a more honest test: if a shot does not advance the beat, preserve screen direction, or hand off cleanly, extra finish only makes rejection harder."
            ],
            note: "We do not publish a universal success rate, fixed generation cost, or exact production time. Those values change with shot difficulty, model, plan, resolution, and acceptance standard. We track them internally per accepted asset rather than present a fabricated benchmark."
        },
        {
            id: "improved-consistency",
            title: "What Actually Improved Consistency",
            paragraphs: [
                "The biggest improvement came from fewer, better references. A curated turnaround and expression set reduced conflict. The second came from approving the first-shot image before spending motion credits. The third came from writing rejection reasons in observable language and changing one major variable in the next test.",
                "Stable camera language helped too. We state starting distance, intended ending distance, subject action, and what remains still. Simple physical verbs outperform a pile of cinematic adjectives because they describe what can be checked in frames.",
                "Finally, review moved into the timeline. HARU does not need to match an abstract ideal in isolation; HARU must match preceding and following evidence. Adjacent frames reveal changes in size, screen direction, light, scarf, and emotional intensity that a standalone player can hide."
            ]
        },
        {
            id: "reviewing-material",
            title: "How We Review HARU Material",
            paragraphs: [
                "Our review order protects time. First we check silhouette and age: body length, leg height, head-to-body ratio, ear fold, and tail. Then we inspect face and expression. Next come coat color, ear gradient, scarf, tag, and scene continuity. Only after identity passes do we judge motion quality, camera, lighting, and emotional impact.",
                "Every candidate is viewed at full resolution, at normal speed, frame by frame around difficult motion, and at intended mobile size. We compare first, middle, and final frames. We also mute the clip to separate visual performance from music or sound that may make a weak result feel stronger.",
                "The final decision happens in context. A technically perfect clip can be rejected because it repeats the previous framing or interrupts emotional rhythm. A restrained clip may be selected because it preserves HARU and creates the cleanest transition."
            ],
            visual: "timeline"
        },
        {
            id: "protecting-identity",
            title: "Protecting the HARU Character Identity",
            paragraphs: [
                "HARU is managed as an original FourFeetz character, not a replaceable style preset. Official assets are separated from early tests, filenames and shot cards identify approval status, and public examples avoid exposing master prompts or internal weighting logic that encode the full production method.",
                "We avoid using an official HARU image to illustrate generic failure. When an earlier public sheet appears, it is labeled accurately. When a future article uses a rejected result, it must be marked ‘Early Test,’ ‘Rejected Result,’ ‘Character Drift Example,’ or ‘Before Consistency Rules’ so it cannot be mistaken for the current standard.",
                "Identity protection is an audience promise. Repeated recognition allows viewers to build a relationship with HARU. The value is not merely technical consistency; it is the trust that the same character has arrived in a new moment."
            ]
        },
        {
            id: "lessons",
            title: "What We Learned",
            paragraphs: [
                "A consistent AI character is built through selection as much as generation. The ability to reject a polished but off-model result is more valuable than endlessly adding instructions. Clear references, restrained shots, and documented decisions turn experimentation into repeatable production practice.",
                "Story remains the final authority. The scarf, tag, fur, and eyes matter because they keep HARU recognizable, but consistency has no value if the performance carries no feeling. The technical system should disappear behind a simple audience experience: HARU pauses, looks, chooses, and continues the journey.",
                "Tools will continue to change. A durable workflow preserves intent, evidence, and review criteria so the character can move between tools without being reinvented by each one."
            ]
        },
        {
            id: "future-development",
            title: "Future Character Development",
            paragraphs: [
                "Future HARU development will expand the evidence library carefully rather than redesign the character. New actions, seasonal environments, interactions, and camera distances will be approved as extensions of the existing identity. Each success can become reference evidence only after it agrees with what came before.",
                "The same principles will guide PORI, LUNA, HUGO, RURU, and MILO, but each character will need different protected traits and performance rules. A shared studio workflow should create coherence without making every member of the FourFeetz world behave or look the same.",
                "The long-term goal is a system that supports richer films while keeping audience recognition effortless. More complex scenes are valuable only when HARU still feels like HARU."
            ]
        },
        {
            id: "final-review",
            title: "Final Review",
            paragraphs: [
                "HARU was not created in one perfect generation. The character emerged through story choices, broad tests, specific rejection notes, public reference sheets, approved first-shot images, restrained motion, and repeated review inside real edits.",
                "For creators building a consistent AI character, the practical starting point is small: define the character’s purpose, protect a short list of observable traits, collect angle evidence, approve the source frame, request one motion beat, and review the result beside the shots around it. Complexity should be earned by stability.",
                "That approach gave FourFeetz a foundation for films, Shorts, music, and future characters without pretending the process is effortless. The result we value is not the largest number of generations. It is one believable character continuing the same journey."
            ]
        }
    ],
    faqs: [
        {
            question: "How do you keep an AI character consistent across images?",
            answer: "Use a curated reference set covering front, three-quarter, profile, back, expression, materials, accessories, and scale. Separate fixed identity traits from changeable shot details, and reject conflicting references instead of adding more of them."
        },
        {
            question: "What is character drift in AI video?",
            answer: "Character drift is a visible change in identity during or between generated shots. It can affect age, body proportions, face, ears, coat, accessories, or behavior even when the clip remains visually polished."
        },
        {
            question: "Why does FourFeetz use a first-shot image?",
            answer: "An approved first-shot image fixes character identity, environment, camera, composition, lighting, and the starting phase of action before motion generation. This reduces what the video model must invent and gives the team a clear review anchor."
        },
        {
            question: "Is a longer prompt the best way to improve AI character consistency?",
            answer: "Not by itself. In our work, curated visual evidence, simpler shot design, one controlled variable, and frame-by-frame review were more useful than adding descriptive language to a conflicted setup."
        },
        {
            question: "Which tools were used in the HARU workflow?",
            answer: "The public workflow includes ChatGPT for planning and continuity, image tools for reference development, Google Flow, Runway, and Kling AI for selected video tasks, Suno for music exploration, and CapCut for editing and delivery. The mix can change by scene."
        },
        {
            question: "Does FourFeetz publish its HARU master prompt or exact production cost?",
            answer: "No. We share beginner-to-intermediate production principles and simplified examples, but proprietary master prompts, weighting logic, the full continuity system, internal costs, and model-specific settings remain private."
        }
    ],
    related: [
        {
            label: "Related Film",
            title: "HARU: First Journey",
            href: "/works/haru-first-journey"
        },
        {
            label: "Related Shorts",
            title: "HARU Shorts",
            href: "/videos?type=shorts"
        },
        {
            label: "Related Music",
            title: "HARU Music Library",
            href: "/music"
        },
        {
            label: "Related Insight",
            title: "Character Consistency Guide",
            href: "/insights/character-consistency-guide"
        },
        {
            label: "Related Insight",
            title: "Google Flow Complete Guide",
            href: "/insights/google-flow-complete-guide"
        },
        {
            label: "Related Insight",
            title: "A Repeatable AI Video Workflow",
            href: "/insights/repeatable-ai-video-workflow"
        }
    ]
};
}),
"[project]/lib/insightClassification.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "classifyInsight",
    ()=>classifyInsight,
    "insightContentTypeLabels",
    ()=>insightContentTypeLabels,
    "isAnalysisContentType",
    ()=>isAnalysisContentType,
    "isProductionRecordSlug",
    ()=>isProductionRecordSlug
]);
const productionRecordSlugs = new Set([
    "animal-character-short-publishing-checklist",
    "calming-dog-music-puppy-kitten-fireplace-rain",
    "cozy-retriever-kitten-sleep-short",
    "from-first-image-to-final-short",
    "haru-luna-rainy-window-ai-pet-video",
    "haru-pori-two-character-scene",
    "haru-relaxing-videos-calm-natural",
    "how-haru-was-created",
    "magiclight-seedance-2-real-production-test",
    "oli-swimming-scene-lessons",
    "turning-short-scene-into-relaxing-video",
    "why-fourfeetz-starts-animal-shorts-first-shot",
    "dog-cat-comedy-short-production-notes",
    "pet-hotel-promo-video-production-notes",
    "protoface-real-production-experience",
    "seedance-2-pet-human-reference-test",
    "ai-pet-memorial-memory-film",
    "protoface-seedance-2-real-production-test",
    "protoface-multiple-ai-video-models-workflow",
    "protoface-capcut-youtube-production-workflow"
]);
const studioAnalysisSlugs = new Set([
    "best-ai-music-tools",
    "kling-ai-complete-review",
    "kling-vs-veo",
    "runway-gen45-review",
    "runway-gen-4-review",
    "veo3-complete-review"
]);
const toolUpdateSlugs = new Set([
    "adobe-firefly-agentic-studio",
    "elevenlabs-music-v2-references",
    "luma-ray-3-2-production-control",
    "runway-dev-ai-media-platform"
]);
function isProductionRecordSlug(slug) {
    return productionRecordSlugs.has(slug);
}
function classifyInsight(slug, group) {
    if (isProductionRecordSlug(slug)) return "production-record";
    if (studioAnalysisSlugs.has(slug)) return "studio-analysis";
    if (toolUpdateSlugs.has(slug)) return "tool-update";
    return group === "news" ? "studio-analysis" : "production-guide";
}
function isAnalysisContentType(contentType) {
    return contentType === "studio-analysis" || contentType === "tool-update";
}
const insightContentTypeLabels = {
    "production-record": {
        en: "Production Record",
        ko: "실제 제작 기록"
    },
    "production-guide": {
        en: "Production Guide",
        ko: "제작 가이드"
    },
    "studio-analysis": {
        en: "Studio Analysis",
        ko: "스튜디오 분석"
    },
    "tool-update": {
        en: "Tool Update",
        ko: "도구 업데이트"
    }
};
}),
"[project]/lib/insightGroups.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "insightGroups",
    ()=>insightGroups,
    "isInsightGroup",
    ()=>isInsightGroup
]);
const insightGroups = {
    guides: {
        en: {
            label: "Production Guides",
            badge: "Production Guide",
            title: "AI Animation Production Guides | FourFeetz",
            description: "Transferable planning, motion, continuity, editing, and publishing guidance generalized from FourFeetz production work."
        },
        ko: {
            label: "제작 가이드",
            badge: "제작 가이드",
            title: "AI 애니메이션 제작 가이드 | FourFeetz",
            description: "FourFeetz 제작 경험에서 일반화한 기획, 움직임, 연속성, 편집과 공개 방법을 정리합니다."
        }
    },
    news: {
        en: {
            label: "Studio Analysis / Tool Updates",
            badge: "Studio Analysis",
            title: "Studio Analysis & AI Tool Updates | FourFeetz",
            description: "Production-focused reviews and tool updates that separate documented studio use, confirmed announcements, and questions that still require testing."
        },
        ko: {
            label: "스튜디오 분석 / 도구 업데이트",
            badge: "스튜디오 분석",
            title: "스튜디오 분석과 AI 도구 업데이트 | FourFeetz",
            description: "기록된 실제 사용, 확인된 외부 발표와 앞으로 테스트할 질문을 구분해 제작 관점에서 분석합니다."
        }
    }
};
function isInsightGroup(value) {
    return value === "guides" || value === "news";
}
}),
"[project]/lib/insightLocalization.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "localizeInsightArticle",
    ()=>localizeInsightArticle,
    "localizeInsightArticles",
    ()=>localizeInsightArticles,
    "localizeInsightReadTime",
    ()=>localizeInsightReadTime
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$koreanInsightSummaries$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/koreanInsightSummaries.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$newProductionGuides$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/newProductionGuides.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$searchFocusedInsights$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/searchFocusedInsights.ts [app-rsc] (ecmascript)");
;
;
;
const koreanCategoryLabels = {
    "Production Guide": "제작 가이드",
    "Business Guide": "비즈니스 가이드",
    Experience: "실제 제작 경험",
    "Experience / AI Video": "실제 제작 경험 / AI 영상",
    "Experience / Tutorial": "실제 제작 경험 / 제작 가이드",
    Tutorial: "제작 가이드"
};
function localizeInsightReadTime(readTime) {
    const minutes = readTime.match(/\d+/)?.[0];
    return minutes ? `${minutes}분` : readTime;
}
function localizeInsightArticle(article, language) {
    if (language === "en") return article;
    const newGuide = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$newProductionGuides$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getNewProductionGuide"])(article.slug, "ko");
    const searchFocused = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$searchFocusedInsights$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isSearchFocusedInsightSlug"])(article.slug) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$searchFocusedInsights$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSearchFocusedInsight"])(article.slug, "ko") : undefined;
    const legacy = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$koreanInsightSummaries$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["koreanInsightSummaries"][article.slug];
    const category = newGuide?.category ?? searchFocused?.category ?? legacy?.category ?? article.category;
    return {
        ...article,
        title: newGuide?.shortTitle ?? searchFocused?.shortTitle ?? legacy?.title ?? article.title,
        category: koreanCategoryLabels[category] ?? category,
        readTime: newGuide?.readTime ?? searchFocused?.readTime ?? localizeInsightReadTime(article.readTime),
        description: newGuide?.description ?? searchFocused?.description ?? legacy?.summary[0] ?? article.description,
        imageAlt: newGuide?.heroAlt ? {
            ...article.imageAlt,
            ko: newGuide.heroAlt
        } : searchFocused?.heroAlt ? {
            ...article.imageAlt,
            ko: searchFocused.heroAlt
        } : legacy?.imageAlt ? {
            ...article.imageAlt,
            ko: legacy.imageAlt
        } : article.imageAlt
    };
}
function localizeInsightArticles(articles, language) {
    return articles.map((article)=>localizeInsightArticle(article, language));
}
}),
"[project]/lib/insights.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getKoreanInsightArticles",
    ()=>getKoreanInsightArticles,
    "getKoreanInsightsByGroup",
    ()=>getKoreanInsightsByGroup,
    "getProductionRecordInsights",
    ()=>getProductionRecordInsights,
    "getPublishedInsightArticles",
    ()=>getPublishedInsightArticles,
    "getPublishedInsightsByGroup",
    ()=>getPublishedInsightsByGroup,
    "hasKoreanInsightGroupContent",
    ()=>hasKoreanInsightGroupContent,
    "insightArticles",
    ()=>insightArticles
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$howHaruInsight$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/howHaruInsight.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$insightClassification$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/insightClassification.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$magicLightInsight$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/magicLightInsight.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$newProductionGuides$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/newProductionGuides.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$productionInsights$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/productionInsights.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$searchFocusedInsights$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/searchFocusedInsights.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$publishing$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/publishing.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$toolNewsInsights$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/toolNewsInsights.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$koreanInsightAvailability$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/koreanInsightAvailability.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$koreanMemorialInsights$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/koreanMemorialInsights.ts [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
function fromProductionInsight(article, imageAlt) {
    return {
        slug: article.slug,
        group: "guides",
        contentType: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$insightClassification$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["classifyInsight"])(article.slug, "guides"),
        hasPublishedWork: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$insightClassification$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["classifyInsight"])(article.slug, "guides") === "production-record",
        category: article.category,
        title: article.shortTitle,
        description: article.description,
        readTime: article.readTime,
        href: `/insights/${article.slug}`,
        image: article.hero,
        imageAlt: imageAlt ?? (article.heroAlt ? {
            en: article.heroAlt
        } : undefined),
        imageFit: article.heroFit,
        imagePosition: article.heroPosition,
        tags: article.tags,
        keywords: article.keywords,
        tools: article.tools,
        characters: article.characters,
        publishedAt: article.published,
        updatedAt: article.updated,
        featured: article.slug === "how-haru-was-created",
        publishStatus: "published"
    };
}
const insightArticles = [
    ...Object.values(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$toolNewsInsights$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["toolNewsInsights"]).map((article)=>({
            slug: article.slug,
            group: "news",
            contentType: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$insightClassification$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["classifyInsight"])(article.slug, "news"),
            hasPublishedWork: false,
            category: article.category,
            title: article.shortTitle,
            description: article.description,
            readTime: article.readTime,
            href: `/insights/${article.slug}`,
            image: article.hero,
            tags: article.tags,
            keywords: article.keywords,
            tools: article.tools,
            publishedAt: article.publishedAt,
            updatedAt: article.updatedAt,
            publishStatus: "published"
        })),
    fromProductionInsight(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$magicLightInsight$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["magicLightInsight"]),
    fromProductionInsight(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$howHaruInsight$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["howHaruInsight"]),
    ...Object.values(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$newProductionGuides$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["newProductionGuides"]).map((article)=>fromProductionInsight(article.en, {
            en: article.en.heroAlt,
            ko: article.ko.heroAlt
        })),
    ...Object.values(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$searchFocusedInsights$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["searchFocusedInsights"]).map((article)=>fromProductionInsight(article.en, {
            en: article.en.heroAlt,
            ko: article.ko.heroAlt
        })),
    ...Object.values(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$productionInsights$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["productionInsights"]).map((article)=>fromProductionInsight(article)),
    {
        slug: "kling-vs-veo",
        group: "guides",
        contentType: "studio-analysis",
        hasPublishedWork: false,
        category: "Tools",
        title: "Kling vs Veo",
        description: "A scene-by-scene planning comparison focused on motion realism, prompt control, continuity and production speed.",
        readTime: "12 min read",
        href: "/insights/kling-vs-veo",
        image: "/images/insights/kling-vs-veo.png",
        tags: [
            "Tools",
            "AI Video"
        ],
        keywords: [
            "Kling",
            "Veo",
            "comparison"
        ],
        tools: [
            "Kling AI",
            "Veo"
        ],
        publishStatus: "published"
    },
    {
        slug: "runway-gen-4-review",
        group: "guides",
        contentType: "studio-analysis",
        hasPublishedWork: false,
        category: "AI Video",
        title: "Runway Gen-4 Review",
        description: "A practical review of image consistency, motion quality, camera control, and production workflow.",
        readTime: "6 min read",
        href: "/insights/runway-gen45-review",
        image: "/images/insights/runway/09_og-image.png",
        tags: [
            "AI Video",
            "Tools",
            "Filmmaking"
        ],
        keywords: [
            "Runway",
            "Gen-4",
            "character consistency",
            "camera control"
        ],
        tools: [
            "Runway"
        ],
        publishStatus: "published",
        listed: false
    },
    {
        slug: "veo3-complete-review",
        group: "guides",
        contentType: "studio-analysis",
        hasPublishedWork: false,
        category: "AI Video",
        title: "Veo 3 Complete Review",
        description: "A production-focused review of image quality, motion, prompts, and camera control.",
        readTime: "",
        href: "/insights/veo3-complete-review",
        image: "/images/insights/veo3-complete-review.png",
        tags: [
            "AI Video",
            "Tools",
            "Filmmaking"
        ],
        keywords: [
            "Veo 3",
            "motion",
            "camera control",
            "review"
        ],
        tools: [
            "Veo"
        ],
        publishStatus: "published",
        listed: false
    }
];
function getPublishedInsightArticles(now = new Date()) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$publishing$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sortByFreshness"])(insightArticles.filter((article)=>article.listed !== false && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$publishing$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isPublishedContent"])(article, now)));
}
function getProductionRecordInsights(now = new Date()) {
    return getPublishedInsightArticles(now).filter((article)=>article.contentType === "production-record");
}
function getPublishedInsightsByGroup(group, now = new Date()) {
    return getPublishedInsightArticles(now).filter((article)=>group === "guides" ? article.contentType === "production-guide" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$insightClassification$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isAnalysisContentType"])(article.contentType));
}
function getKoreanInsightArticles(now = new Date()) {
    const koreanOnlyArticles = Object.values(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$koreanMemorialInsights$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["koreanMemorialInsights"]).map((article)=>({
            slug: article.slug,
            group: "guides",
            contentType: "production-guide",
            hasPublishedWork: false,
            category: article.category,
            title: article.shortTitle,
            description: article.description,
            readTime: article.readTime,
            href: `/ko/insights/${article.slug}`,
            image: article.hero,
            imageAlt: article.heroAlt ? {
                ko: article.heroAlt
            } : undefined,
            imageFit: article.heroFit,
            imagePosition: article.heroPosition,
            tags: article.tags,
            keywords: article.keywords,
            tools: article.tools,
            characters: article.characters,
            publishedAt: article.published,
            updatedAt: article.updated,
            publishStatus: "published"
        }));
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$publishing$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sortByFreshness"])([
        ...getPublishedInsightArticles(now).filter((article)=>!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$koreanInsightAvailability$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isKoreanInsightRedirect"])(article.slug)),
        ...koreanOnlyArticles
    ]);
}
function getKoreanInsightsByGroup(group, now = new Date()) {
    return getKoreanInsightArticles(now).filter((article)=>group === "guides" ? article.contentType === "production-guide" : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$insightClassification$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isAnalysisContentType"])(article.contentType));
}
function hasKoreanInsightGroupContent(group, now = new Date()) {
    return getKoreanInsightsByGroup(group, now).length > 0;
}
}),
"[project]/lib/koreanContent.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "koreanCharacters",
    ()=>koreanCharacters,
    "koreanFilmDescriptions",
    ()=>koreanFilmDescriptions,
    "koreanInsightDescriptions",
    ()=>koreanInsightDescriptions,
    "koreanMusicDescriptions",
    ()=>koreanMusicDescriptions,
    "koreanOrFallback",
    ()=>koreanOrFallback,
    "koreanResourceDescriptions",
    ()=>koreanResourceDescriptions,
    "koreanResourceTitles",
    ()=>koreanResourceTitles,
    "koreanShortDescriptions",
    ()=>koreanShortDescriptions,
    "koreanShortTitles",
    ()=>koreanShortTitles
]);
const koreanFilmDescriptions = {
    "moonlit-lake-puppy-kitten": "달빛이 비치는 호숫가에서 강아지는 쿠션 위에 앉아 있고 고양이는 곁을 지킵니다. 따뜻한 모닥불과 두 곡의 ‘Moonlit Lake’ 음악을 함께 감상하는 FourFeetz Relax Moments 5편입니다.",
    "calming-dog-music-puppy-kitten-fireplace-rain": "창밖에는 잔잔한 비가 내리고, 따뜻한 벽난로 옆에서는 강아지와 아기 고양이가 편안하게 잠들어 있습니다. 부드러운 음악과 빗소리, 따뜻한 불빛이 반려동물과 보호자 모두에게 평온한 휴식의 순간을 전합니다.",
    "haru-snowy-hearth-nap": "눈 내리는 창가와 따뜻한 벽난로 곁에서 HARU가 곰 인형과 함께 잠드는 조용한 겨울 힐링 영상입니다.",
    "haru-first-journey": "새로운 집을 향해 첫 여행을 시작한 구조견 HARU의 호기심과 용기를 담은 따뜻한 시네마틱 이야기입니다.",
    "haru-relaxing-home": "포근한 거실에서 편안히 쉬는 HARU의 자연스러운 호흡과 따뜻한 빛을 담은 힐링 영상입니다."
};
const koreanShortDescriptions = {
    "cat-memorial-video": "따뜻한 햇살과 꽃길 속에서 평화롭게 다시 만나는 순간을 담은 고양이 추모영상입니다.",
    "heavenly-steps-together": "소중한 반려동물의 사진과 이야기를 바탕으로 제작한 FourFeetz 반려동물 추모영상 예시입니다. 강아지·고양이 추모영상과 무지개다리 메모리얼 영상을 맞춤 제작합니다.",
    "haru-luna-teddy-bear-chase": "HARU가 LUNA의 곰인형을 훔쳐 마당으로 달아납니다. LUNA가 추격 끝에 도약해 곰인형을 되찾고 달아나자, 이번에는 HARU가 뒤쫓는 유쾌한 역할 반전 추격전입니다.",
    "puppy-cat-playtime-chaos": "놀고 싶은 골든리트리버 강아지가 시큰둥한 고양이에게 계속 다가가면서 조용한 거실이 유쾌한 소동으로 바뀌는 코믹 쇼츠입니다.",
    "oli-peaceful-swim": "아기 수달 OLI가 물 위를 부드럽게 떠다니며 여유로운 수영을 즐깁니다. 편안하게 감상할 수 있는 FourFeetz 쇼츠입니다.",
    "cozy-retriever-kitten-sleep-short": "따뜻한 오후 햇살 속에서 어린 리트리버가 천천히 잠듭니다. 잠시 후 아기 치즈태비 고양이가 다가와 앞다리에 기대어 누우며 포근한 낮잠을 함께합니다.",
    "haru-luna-quiet-rainy-evening": "비 오는 창가에서 HARU와 LUNA가 작은 눈빛과 느린 움직임을 나누며 조용히 쉬는 따뜻한 저녁 쇼츠입니다.",
    "ruru-tries-to-be-scary": "숲속 나무 뒤에서 무서운 표정을 연습하지만 귀여움을 숨길 수 없는 레서판다 RURU의 이야기입니다.",
    "hugo-and-haru-meadow": "햇살 가득한 초원에서 여유롭게 풀을 뜯는 HUGO와 뛰노는 HARU의 따뜻한 우정을 담았습니다.",
    "luna-shorts-ep01": "잠든 HARU 곁에서 창밖을 바라보던 LUNA가 호기심을 따라 조용히 움직이는 순간입니다.",
    "morning-with-haru": "따뜻한 아침 햇살 속 HARU의 평온한 표정과 작은 움직임을 담은 세로형 쇼츠입니다.",
    "watching-the-sunset": "HARU가 노을빛 시골 풍경을 바라보며 하루를 마무리하는 조용한 순간입니다.",
    "haru-ep03-best-friends": "꽃이 가득한 정원에서 HARU와 PORI가 만나 함께 달리고 쉬어가는 황금빛 저녁 이야기입니다.",
    "haru-first-journey-vertical-cut": "HARU의 첫 여행을 모바일 화면에 맞게 재구성한 공식 9:16 세로형 편집본입니다."
};
const koreanShortTitles = {
    "cat-memorial-video": "다시 만날 그날까지",
    "heavenly-steps-together": "무지개다리에서 다시 만난 두 아이",
    "haru-luna-teddy-bear-chase": "곰인형을 훔친 하루, 루나의 역습",
    "puppy-cat-playtime-chaos": "놀고 싶은 강아지, 단호한 고양이",
    "oli-peaceful-swim": "올리의 평화로운 수영 시간",
    "cozy-retriever-kitten-sleep-short": "리트리버가 잠들자 아기 고양이가 다가왔어요",
    "haru-luna-quiet-rainy-evening": "비 오는 창가, 하루와 루나의 조용한 저녁"
};
const koreanCharacters = {
    haru: {
        species: "진돗개",
        tagline: "다정하고 호기심 많으며 용감합니다.",
        story: "HARU는 낯선 길 끝에서 새로운 가족과 집을 찾아가는 구조견입니다. 작은 만남과 조용한 모험을 통해 따뜻한 기억을 만들어갑니다.",
        listing: "FourFeetz의 첫 오리지널 캐릭터입니다. 새로운 집을 찾아가는 여정과 일상의 조용한 순간을 이끌어갑니다.",
        role: "FourFeetz 캐릭터 세계의 감정적 중심이자 첫 필름인 HARU — First Journey의 주인공입니다.",
        appearance: "크림빛 흰 털, 따뜻한 갈색 눈, 곧게 선 귀와 작은 갈색 스카프가 HARU의 부드럽고 또렷한 인상을 만듭니다.",
        imageAlt: "크림빛 흰 털과 갈색 스카프를 한 진돗개 HARU의 공식 캐릭터 초상",
        metaDescription: "FourFeetz의 첫 오리지널 캐릭터 HARU를 소개합니다. 진돗개 HARU의 특징과 First Journey, 쇼츠, 공식 테마 음악을 확인해 보세요.",
        personality: [
            "다정함",
            "호기심",
            "용기",
            "충직함",
            "친근함"
        ],
        relatedContent: [
            {
                label: "신규 쇼츠",
                title: "곰인형을 훔친 하루, 루나의 역습",
                description: "곰인형을 사이에 두고 HARU와 LUNA의 역할이 뒤바뀌는 시네마틱 코믹 추격전입니다.",
                href: "/ko/shorts/haru-luna-teddy-bear-chase"
            },
            {
                label: "필름",
                title: "HARU — First Journey",
                description: "HARU가 새로운 집을 향해 첫 여행을 시작하는 대표 시네마틱 필름입니다.",
                href: "/ko/films/haru-first-journey"
            },
            {
                label: "쇼츠",
                title: "Morning with HARU",
                description: "아침 햇살 속 HARU의 평온한 표정과 움직임을 담은 세로형 영상입니다.",
                href: "/ko/shorts/morning-with-haru"
            },
            {
                label: "실제 제작 기록",
                title: "비 오는 창가의 HARU와 LUNA 제작기",
                description: "공개 쇼츠의 기준 이미지, 작은 움직임과 편집 연결을 검토한 실제 제작 기록입니다.",
                href: "/ko/insights/haru-luna-rainy-window-ai-pet-video"
            },
            {
                label: "음악",
                title: "HARU Main Theme",
                description: "HARU의 따뜻함과 조용한 모험심을 표현한 공식 메인 테마입니다.",
                href: "/ko/music/haru-main-theme"
            }
        ],
        relatedCharacters: [
            "pori",
            "hugo"
        ]
    },
    pori: {
        species: "푸들",
        tagline: "밝고 장난기 많으며 에너지가 넘칩니다.",
        story: "PORI는 평범한 오후도 즐거운 놀이로 바꾸는 활기찬 친구입니다. 풍부한 표현과 빠른 움직임으로 FourFeetz 세계에 밝은 리듬을 더합니다.",
        listing: "풍부한 표정과 빠른 움직임으로 분위기를 바꾸는 푸들입니다. HARU와 함께한 황금빛 정원 쇼츠에서 활기찬 우정을 보여줍니다.",
        role: "조용한 친구들도 자연스럽게 모험에 참여하도록 이끄는 활기찬 촉매 역할을 합니다.",
        appearance: "따뜻한 살구빛 곱슬 털, 밝은 눈, 아담한 체형과 초록색 목수건이 PORI의 경쾌한 실루엣을 완성합니다.",
        imageAlt: "살구빛 곱슬 털과 초록색 목수건을 한 푸들 PORI의 공식 캐릭터 초상",
        metaDescription: "밝고 활기찬 FourFeetz 캐릭터 PORI를 소개합니다. 푸들 PORI의 외형과 역할, HARU와 함께한 공식 쇼츠를 만나보세요.",
        personality: [
            "명랑함",
            "장난기",
            "표현력",
            "사교성",
            "활발함"
        ],
        relatedContent: [
            {
                label: "쇼츠",
                title: "HARU & PORI — A Golden Evening Together",
                description: "꽃이 가득한 정원에서 PORI와 HARU가 함께 달리고 쉬어가는 저녁 이야기입니다.",
                href: "/ko/shorts/haru-ep03-best-friends"
            },
            {
                label: "캐릭터",
                title: "HARU 만나기",
                description: "PORI와 함께 쇼츠에 등장한 FourFeetz의 첫 오리지널 캐릭터를 소개합니다.",
                href: "/ko/characters/haru"
            }
        ],
        relatedCharacters: [
            "haru",
            "luna"
        ]
    },
    luna: {
        species: "고양이",
        tagline: "차분하고 우아하며 조금은 신비롭습니다.",
        story: "LUNA는 행동하기 전에 조용히 관찰합니다. 달빛 비치는 창가와 오래된 지도처럼 다른 이들이 지나친 단서를 발견하는 순간을 좋아합니다.",
        listing: "주변을 먼저 살핀 뒤 조용히 움직이는 관찰자입니다. 창가의 순간을 담은 쇼츠와 음악에서 LUNA 특유의 차분한 분위기를 만날 수 있습니다.",
        role: "분위기와 직관, 조용한 지성을 더하며 다른 캐릭터가 지나친 단서를 발견하는 안내자입니다.",
        appearance: "긴 은회색 털, 밝은 가슴 털, 초록빛 눈과 가느다란 짙은 파란색 리본이 LUNA의 우아한 인상을 만듭니다.",
        imageAlt: "긴 은회색 털과 초록빛 눈, 파란색 리본을 한 고양이 LUNA의 공식 캐릭터 초상",
        metaDescription: "차분한 FourFeetz 캐릭터 LUNA를 소개합니다. 은회색 고양이 LUNA의 특징과 공식 쇼츠, 오리지널 음악을 확인해 보세요.",
        personality: [
            "차분함",
            "우아함",
            "관찰력",
            "독립성",
            "신비로움"
        ],
        relatedContent: [
            {
                label: "신규 쇼츠",
                title: "곰인형을 훔친 하루, 루나의 역습",
                description: "LUNA가 도약해 곰인형을 되찾고 HARU의 추격을 받는 시네마틱 코믹 쇼츠입니다.",
                href: "/ko/shorts/haru-luna-teddy-bear-chase"
            },
            {
                label: "쇼츠",
                title: "LUNA Shorts EP.01",
                description: "잠든 HARU 곁에서 창밖을 바라보던 LUNA가 호기심을 따라 움직이는 순간입니다.",
                href: "/ko/shorts/luna-shorts-ep01"
            },
            {
                label: "실제 제작 기록",
                title: "비 오는 창가의 HARU와 LUNA 제작기",
                description: "공개 쇼츠에서 두 캐릭터의 외형, 작은 움직임과 장면 연결을 검토한 기록입니다.",
                href: "/ko/insights/haru-luna-rainy-window-ai-pet-video"
            },
            {
                label: "음악",
                title: "Window Cat Paws",
                description: "창가에서 세상을 관찰하는 LUNA의 차분한 호기심을 따라가는 사운드트랙입니다.",
                href: "/ko/music/window-cat-paws"
            }
        ],
        relatedCharacters: [
            "haru",
            "ruru"
        ]
    },
    hugo: {
        species: "하이랜드 소",
        tagline: "온화하고 따뜻하며 언제나 여유롭습니다.",
        story: "HUGO는 넓은 초원 가장자리에서 친구들이 잠시 쉬어갈 수 있도록 기다립니다. 느긋한 유머와 든든한 마음을 가진 친구입니다.",
        listing: "넓은 초원의 느린 호흡을 닮은 든든한 친구입니다. HARU와 함께한 영상과 음악에서 여유롭고 따뜻한 분위기를 전합니다.",
        role: "시골을 배경으로 한 이야기에서 친구들이 속도를 늦추고 쉬어갈 수 있도록 돕는 믿음직한 안내자입니다.",
        appearance: "긴 구릿빛 털, 이마를 덮는 부드러운 앞머리, 넓은 뿔과 이끼색 표식이 HUGO의 안정적인 실루엣을 만듭니다.",
        imageAlt: "긴 구릿빛 털과 넓은 뿔을 가진 하이랜드 소 HUGO의 공식 캐릭터 초상",
        metaDescription: "온화한 FourFeetz 캐릭터 HUGO를 소개합니다. 하이랜드 소 HUGO의 특징과 HARU와 함께한 초원 쇼츠와 음악을 만나보세요.",
        personality: [
            "따뜻함",
            "인내심",
            "여유",
            "신뢰감",
            "친절함"
        ],
        relatedContent: [
            {
                label: "쇼츠",
                title: "HUGO Shorts EP.01",
                description: "햇살 가득한 초원에서 HUGO와 HARU가 함께 보내는 따뜻한 시간을 담았습니다.",
                href: "/ko/shorts/hugo-and-haru-meadow"
            },
            {
                label: "음악",
                title: "Hugo and Haru Meadow",
                description: "HUGO의 느긋한 초원 리듬과 HARU의 밝은 에너지를 담은 사운드트랙입니다.",
                href: "/ko/music/hugo-and-haru-meadow"
            }
        ],
        relatedCharacters: [
            "haru",
            "pori"
        ]
    },
    ruru: {
        species: "레서판다",
        tagline: "호기심 많고 수줍지만 무척 장난스럽습니다.",
        story: "RURU는 새로운 소리가 들릴 때마다 나무 뒤에서 살며시 고개를 내밉니다. 작은 용기와 밝은 호기심으로 숲속의 놀라운 순간을 발견합니다.",
        listing: "낯선 소리를 들으면 나무 뒤에서 조심스럽게 세상을 살핍니다. 숲속 쇼츠와 공식 테마는 RURU의 수줍은 용기와 장난기를 보여줍니다.",
        role: "숲속의 작은 변화를 발견하며 수줍은 순간을 즐거운 탐험으로 바꾸는 호기심 많은 탐험가입니다.",
        appearance: "따뜻한 적갈색 털, 짙은 가슴과 발, 밝은 얼굴 무늬와 줄무늬 꼬리가 특징이며 갈색 목줄과 금색 이름표를 착용합니다.",
        imageAlt: "적갈색 털과 줄무늬 꼬리, 금색 이름표를 한 레서판다 RURU의 공식 캐릭터 초상",
        metaDescription: "호기심 많은 FourFeetz 캐릭터 RURU를 소개합니다. 레서판다 RURU의 외형과 숲속 공식 쇼츠, 캐릭터 테마 음악을 확인해 보세요.",
        personality: [
            "호기심",
            "수줍음",
            "장난기",
            "다정함",
            "관찰력"
        ],
        relatedContent: [
            {
                label: "쇼츠",
                title: "RURU Tries to Be Scary",
                description: "무서운 표정을 연습하지만 장난스러운 매력을 숨길 수 없는 RURU의 숲속 이야기입니다.",
                href: "/ko/shorts/ruru-tries-to-be-scary"
            },
            {
                label: "음악",
                title: "RURU Theme",
                description: "RURU의 호기심 많고 수줍은 성격에서 영감을 받은 포근한 공식 테마입니다.",
                href: "/ko/music/ruru-theme"
            }
        ],
        relatedCharacters: [
            "luna",
            "hugo"
        ]
    },
    oli: {
        species: "수달",
        tagline: "호기심 많고 영리하며 모험을 좋아합니다.",
        story: "OLI는 강을 따라가며 굽이마다 만나는 새로운 문제를 해결합니다. 영리한 앞발과 두려움 없는 호기심으로 물길과 해안, 숨겨진 통로를 탐험합니다.",
        listing: "강과 해안을 따라 새로운 길을 찾고 작은 문제를 해결하는 영리한 수달입니다. 지도와 도구를 활용하는 모험가의 성격을 보여줍니다.",
        role: "물과 자연을 배경으로 한 이야기의 문을 여는 창의적인 탐험가입니다.",
        appearance: "짙은 갈색의 방수 털, 크림색 주둥이, 밝고 짙은 눈과 작은 주황색 도구 가방이 OLI의 실용적인 모습을 완성합니다.",
        imageAlt: "짙은 갈색 털과 크림색 주둥이, 주황색 도구 가방을 지닌 수달 OLI의 공식 캐릭터 초상",
        metaDescription: "호기심 많고 영리한 FourFeetz 캐릭터 OLI를 소개합니다. 수달 OLI의 외형과 성격, 물길과 해안을 탐험하는 역할을 확인해 보세요.",
        personality: [
            "호기심",
            "영리함",
            "모험심",
            "수완",
            "민첩함"
        ],
        relatedContent: [
            {
                label: "쇼츠",
                title: "OLI의 평화로운 수영",
                description: "OLI가 물 위를 천천히 이동하고 편안히 떠 있는 공개 세로형 쇼츠입니다.",
                href: "/ko/shorts/oli-peaceful-swim"
            },
            {
                label: "실제 제작 기록",
                title: "OLI 수영 장면에서 배운 것",
                description: "실제 제작 프레임과 완성 쇼츠를 바탕으로 물 접촉, 팔다리와 움직임을 검수한 기록입니다.",
                href: "/ko/insights/oli-swimming-scene-lessons"
            }
        ],
        relatedCharacters: [
            "haru",
            "luna"
        ]
    },
    milo: {
        species: "미니피그",
        tagline: "낙천적이고 장난기 많으며 늘 배가 고픕니다.",
        story: "MILO는 모든 여행에는 간식이 필요하고 어떤 실수도 즐거운 계획이 될 수 있다고 믿습니다. 밝은 낙천성으로 친구들에게 힘을 줍니다.",
        listing: "실수도 새로운 계획으로 바꾸는 낙천적인 미니피그입니다. 현재는 캐릭터 프로필을 통해 MILO의 모습과 성격을 먼저 소개합니다.",
        role: "친구들이 힘을 잃지 않도록 밝은 에너지를 더하는 FourFeetz 캐릭터 세계의 유쾌한 동반자입니다.",
        appearance: "부드러운 분홍빛 피부, 둥근 귀, 작게 말린 꼬리와 겨자색 반다나가 MILO의 친근하고 단순한 실루엣을 만듭니다.",
        imageAlt: "흰 털과 갈색 목걸이, 금색 MILO 이름표를 한 미니피그 MILO의 정면 초상",
        metaDescription: "낙천적인 FourFeetz 캐릭터 MILO를 소개합니다. 미니피그 MILO의 외형과 성격, FourFeetz 캐릭터 세계에서의 역할을 확인해 보세요.",
        personality: [
            "낙천성",
            "장난기",
            "너그러움",
            "유머",
            "끈기"
        ],
        relatedContent: [
            {
                label: "캐릭터",
                title: "FourFeetz 캐릭터 둘러보기",
                description: "현재 공개된 아홉 캐릭터의 특징과 관련 콘텐츠를 한곳에서 확인할 수 있습니다.",
                href: "/ko/characters"
            },
            {
                label: "영상",
                title: "공개 롱폼 보기",
                description: "FourFeetz가 현재 공개한 캐릭터 중심의 시네마틱 필름을 만나보세요.",
                href: "/ko/videos?type=long-form"
            }
        ],
        relatedCharacters: [
            "pori",
            "haru"
        ]
    },
    feni: {
        displayName: "페니 (FENI)",
        species: "아기 사막여우",
        tagline: "영리하고 호기심이 많지만 조금 겁이 많고 조심스럽습니다.",
        story: "페니는 영리하고 호기심이 많지만 새로운 것을 만날 때는 조심스럽게 다가가는 아기 사막여우입니다. 커다란 귀와 따뜻한 눈빛으로 작고 특별한 모험을 만들어갑니다.",
        listing: "새로운 발견에 호기심을 보이면서도 천천히 살피며 다가가는 아기 사막여우입니다. 커다란 귀와 따뜻한 갈색 눈이 특징입니다.",
        role: "조심스러운 호기심을 중심으로 소개되는 FourFeetz의 새로운 오리지널 캐릭터입니다.",
        appearance: "매우 어린 사막여우의 작은 체형과 커다란 귀, 부드러운 크림색 털, 작고 둥근 얼굴과 크고 따뜻한 갈색 눈이 특징입니다.",
        imageAlt: "커다란 귀와 크림색 털, 따뜻한 갈색 눈을 가진 아기 사막여우 페니",
        metaDescription: "영리하고 호기심 많지만 조심스러운 FourFeetz 캐릭터 페니를 소개합니다. 아기 사막여우 FENI의 성격과 외형을 확인해 보세요.",
        personality: [
            "영리함",
            "호기심",
            "조심스러움"
        ],
        relatedContent: [
            {
                label: "캐릭터",
                title: "FourFeetz 캐릭터 둘러보기",
                description: "페니와 함께 공개된 FourFeetz 오리지널 캐릭터들의 특징을 확인해 보세요.",
                href: "/ko/characters"
            },
            {
                label: "영상",
                title: "공개 영상 보기",
                description: "페니 전용 영상은 아직 공개되지 않았습니다. 현재 공개된 FourFeetz 영상을 먼저 만나보세요.",
                href: "/ko/videos"
            }
        ],
        relatedCharacters: [
            "luna",
            "ruru"
        ]
    },
    hori: {
        displayName: "호리 (HORI)",
        species: "아기 호랑이",
        tagline: "씩씩해 보이지만 실제로는 다정하고 장난기가 많습니다.",
        story: "호리는 씩씩해 보이지만 다정하고 애정이 많은 아기 호랑이입니다. 밝은 에너지와 귀여운 장난기로 가는 곳마다 즐거움을 더합니다.",
        listing: "씩씩한 첫인상 안에 다정하고 장난기 많은 성격을 지닌 아기 호랑이입니다. 부드러운 주황색 털과 자연스러운 검은 줄무늬가 특징입니다.",
        role: "밝은 에너지와 다정한 장난기를 중심으로 소개되는 FourFeetz의 새로운 오리지널 캐릭터입니다.",
        appearance: "매우 어린 호랑이의 작은 체형과 부드러운 주황색 털, 선명하지만 자연스러운 검은 줄무늬, 둥근 얼굴과 작은 귀, 크고 따뜻한 눈이 특징입니다.",
        imageAlt: "부드러운 주황색 털과 자연스러운 검은 줄무늬, 따뜻한 눈을 가진 아기 호랑이 호리",
        metaDescription: "씩씩해 보이지만 다정하고 장난기 많은 FourFeetz 캐릭터 호리를 소개합니다. 아기 호랑이 HORI의 성격과 외형을 확인해 보세요.",
        personality: [
            "장난기",
            "다정함",
            "애정"
        ],
        relatedContent: [
            {
                label: "캐릭터",
                title: "FourFeetz 캐릭터 둘러보기",
                description: "호리와 함께 공개된 FourFeetz 오리지널 캐릭터들의 특징을 확인해 보세요.",
                href: "/ko/characters"
            },
            {
                label: "영상",
                title: "공개 영상 보기",
                description: "호리 전용 영상은 아직 공개되지 않았습니다. 현재 공개된 FourFeetz 영상을 먼저 만나보세요.",
                href: "/ko/videos"
            }
        ],
        relatedCharacters: [
            "haru",
            "pori"
        ]
    }
};
const koreanMusicDescriptions = {
    "fading-into-silence": "고양이 추모영상 ‘다시 만날 그날까지’를 위해 제작된 따뜻하고 평화로운 피아노 사운드트랙입니다. 사랑했던 반려동물과의 추억, 위로와 다시 만날 날을 기다리는 마음을 담았습니다.",
    "lingering-piano-notes": "두 강아지가 구름 너머의 꽃길 계단을 함께 오르는 추모 쇼츠를 위해 제공된, 조용하고 따뜻한 피아노 선율입니다.",
    "moonlit-lake-part-1": "달빛 호수 영상에 사용된 두 곡 가운데 첫 번째 음악입니다. 완성 영상과 별도로 원곡을 들을 수 있습니다.",
    "moonlit-lake-part-2": "달빛 호수 영상에 사용된 두 곡 가운데 두 번째 음악입니다. 완성 영상과 별도로 원곡을 들을 수 있습니다.",
    "calming-fireplace-rain-for-dogs": "강아지와 반려동물의 휴식과 수면을 위해 잔잔한 빗소리와 따뜻한 벽난로의 분위기를 담은 편안한 오리지널 트랙입니다.",
    "rainy-window-with-haru-luna": "비 오는 창가에서 조용히 쉬는 HARU와 LUNA를 위해 제작한 따뜻한 피아노 기반의 오리지널 음악",
    "ruru-theme": "RURU의 호기심 많고 수줍은 성격에서 영감을 받은 장난스럽고 포근한 공식 테마입니다.",
    "hugo-and-haru-meadow": "HUGO의 느긋한 초원 리듬과 HARU의 밝은 에너지를 담은 오리지널 사운드트랙입니다.",
    "snowy-hearth-nap": "벽난로 곁에서 잠든 HARU와 고요한 겨울 풍경을 위해 만든 편안한 힐링 음악입니다.",
    "haru-main-theme": "HARU의 따뜻함, 호기심과 조용한 모험심을 표현한 공식 메인 테마입니다.",
    "window-cat-paws": "창가에서 세상을 관찰하는 LUNA의 차분한 호기심을 따라가는 오리지널 사운드트랙입니다."
};
const koreanInsightDescriptions = {
    "magiclight-seedance-2-real-production-test": "HARU 실제 제작 과정에서 MagicLight와 Seedance를 테스트하고 확인한 결과를 정리합니다.",
    "how-haru-was-created": "FourFeetz의 첫 오리지널 캐릭터 HARU가 시각적 아이디어에서 반복 가능한 이야기 자산으로 발전한 과정을 소개합니다.",
    "kling-vs-veo": "장면 유형, 움직임, 연속성과 제작 속도를 기준으로 Kling과 Veo를 비교합니다.",
    "runway-gen-4-review": "Runway Gen-4의 이미지 일관성, 움직임 품질, 카메라 제어와 제작 활용도를 살펴봅니다."
};
const koreanResourceDescriptions = {
    "character-consistency-prompt-pack": "비공개 캐릭터 자산을 공개하지 않고 여러 장면에서 외형, 의상과 비율을 검토하는 공개 기획 프레임워크입니다.",
    "image-to-video-prompt-framework": "피사체 움직임, 카메라, 환경, 조명과 연속성을 지시하는 실용적인 이미지 투 비디오 프레임워크입니다.",
    "ai-short-film-workflow": "스토리 기획과 레퍼런스부터 애니메이션, 사운드, 편집과 배포까지 이어지는 제작 과정입니다.",
    "storyboard-planning-template": "프레이밍, 동작, 카메라, 사운드, 전환과 연속성을 정리하는 스토리보드 템플릿입니다.",
    "character-production-checklist": "캐릭터 정체성, 움직임, 음성, 음악과 최종 결과물을 점검하는 체크리스트입니다.",
    "ai-music-prompt-starter-pack": "장면 기능, 감정의 절제, 곡 구조, 앰비언스 여백과 사용 권리를 검토하는 공개 음악 기획 가이드입니다.",
    "vertical-video-reframing-guide": "16:9 영상을 Shorts, Reels와 TikTok용 9:16 화면으로 안전하게 재구성하는 가이드입니다.",
    "production-notes-template": "장면 목적, 공개 가능한 레퍼런스, 확인한 문제, 검토 결과와 최종 결정을 정리하는 웹 기반 제작 노트 워크시트입니다."
};
const koreanResourceTitles = {
    "character-consistency-prompt-pack": "캐릭터 일관성 기획 프레임워크",
    "image-to-video-prompt-framework": "이미지 투 비디오 지시 구성 가이드",
    "ai-short-film-workflow": "AI 단편 영상 제작 흐름",
    "storyboard-planning-template": "스토리보드 기획 워크시트",
    "character-production-checklist": "캐릭터 제작 검수 체크리스트",
    "ai-music-prompt-starter-pack": "AI 음악 방향 설정 가이드",
    "vertical-video-reframing-guide": "16:9 영상 세로형 재구성 가이드",
    "production-notes-template": "FourFeetz 제작 노트 워크시트"
};
function koreanOrFallback(map, slug, fallback) {
    return map[slug] ?? fallback;
}
}),
"[project]/lib/koreanContentDetails.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "koreanInsightDetails",
    ()=>koreanInsightDetails,
    "koreanLegacyResourceDetails",
    ()=>koreanLegacyResourceDetails
]);
const koreanInsightDetails = {
    "runway-dev-ai-media-platform": {
        practiceTitle: "통합 제작 환경을 검토하는 방법",
        practice: [
            "기획 문서, 기준 이미지, 생성본과 편집본이 같은 프로젝트 문맥을 유지하는지 먼저 확인합니다. 기능 수보다 승인된 자산을 다음 단계에서 다시 찾고 사용할 수 있는지가 중요합니다.",
            "새 플랫폼으로 이동할 때는 작은 장면 하나로 자산 이름, 버전, 내보내기와 협업 권한을 시험한 뒤 기존 작업 방식과 비교합니다."
        ],
        checklist: [
            "기준 이미지와 승인본을 구분할 수 있는가",
            "편집 가능한 원본 형식으로 내보낼 수 있는가",
            "버전과 변경 기록을 추적할 수 있는가",
            "외부 서비스로 이동할 때 자산을 회수할 수 있는가"
        ],
        caution: "공식 발표에 포함된 기능과 실제 계정에서 사용할 수 있는 기능은 다를 수 있으므로 도입 전에 현재 제공 범위를 확인해야 합니다."
    },
    "adobe-firefly-agentic-studio": {
        practiceTitle: "에이전트형 기능을 안전하게 시험하는 방법",
        practice: [
            "반복 작업을 자동화하더라도 캐릭터 외형, 장면 목적과 최종 사용 권리는 사람이 승인해야 합니다. 먼저 위험이 낮은 정리·분류 작업에서 결과의 일관성을 확인합니다.",
            "Quick Cut 같은 자동 편집 결과는 완성본이 아니라 러프 컷으로 보고, 장면 순서와 감정 흐름, 잘못 선택된 프레임을 다시 검토합니다."
        ],
        checklist: [
            "공개 베타와 비공개 베타를 구분했는가",
            "자동 변경 전 원본을 보존했는가",
            "브랜드·캐릭터 기준을 사람이 검토했는가",
            "최종 내보내기와 사용 조건을 확인했는가"
        ],
        caution: "자동화가 프로젝트 맥락을 이해한다고 가정하지 말고, 화면에 표시된 결과와 변경 범위를 직접 확인해야 합니다."
    },
    "elevenlabs-music-v2-references": {
        practiceTitle: "레퍼런스 음악을 제작에 활용하는 방법",
        practice: [
            "레퍼런스는 복제 대상이 아니라 템포, 악기 밀도와 감정 곡선을 설명하는 기준으로 사용합니다. 영상 러프 컷에 결과를 배치해 대사와 환경음을 방해하지 않는지 확인합니다.",
            "채택한 음악에는 입력 음원의 출처, 생성 날짜, 사용한 서비스와 상업 이용 조건을 함께 기록해 이후 편집과 배포에서 다시 확인할 수 있게 합니다."
        ],
        checklist: [
            "입력 음원을 사용할 권리가 있는가",
            "결과가 특정 곡과 지나치게 유사하지 않은가",
            "장면 길이에 맞게 편집할 수 있는가",
            "대사와 효과음을 위한 공간이 남아 있는가"
        ],
        caution: "서비스의 생성 기능이 입력 음원과 결과물의 상업적 사용 권리를 자동으로 보장하지는 않습니다."
    },
    "luma-ray-3-2-production-control": {
        practiceTitle: "다중 키프레임과 고품질 출력을 검토하는 방법",
        practice: [
            "키프레임은 각각 보기 좋은 이미지보다 물리적으로 이어질 수 있는 자세와 카메라 위치로 설계합니다. 제공한 프레임 사이에서 얼굴, 손발과 액세서리가 어떻게 변하는지 전환 구간을 확인합니다.",
            "HDR이나 EXR 출력은 실제 색보정 프로그램에서 하이라이트, 가장자리와 채널 정보를 열어 본 뒤 기존 파이프라인에 필요한지 판단합니다."
        ],
        checklist: [
            "키프레임 사이 동작이 물리적으로 가능한가",
            "전환 중 캐릭터 수와 외형이 유지되는가",
            "긴 클립의 마지막 구간까지 검토했는가",
            "세로 재구성에서도 이야기 정보가 남는가"
        ],
        caution: "더 많은 제어점과 고품질 파일이 자동으로 더 안정적인 캐릭터나 편집 가능한 영상을 의미하지는 않습니다."
    },
    "magiclight-seedance-2-real-production-test": {
        practiceTitle: "실제 제작 테스트를 비교하는 기준",
        practice: [
            "FourFeetz 테스트에서는 첫인상보다 채택 가능한 구간, 캐릭터 외형과 다음 장면 연결 가능성을 먼저 봅니다. 같은 장면 목적과 기준 이미지로 짧은 결과를 만든 뒤 프레임 단위로 비교합니다.",
            "한 도구가 모든 장면에 우수하다고 결론내리지 않고, 조용한 표정·걷기·카메라 이동처럼 장면 유형별로 결과를 기록합니다."
        ],
        checklist: [
            "동일한 장면 목적과 기준을 사용했는가",
            "첫 프레임과 마지막 프레임을 비교했는가",
            "편집 가능한 구간의 길이를 확인했는가",
            "실패 원인을 도구와 입력 조건으로 나누어 기록했는가"
        ],
        caution: "이 글의 결과는 FourFeetz 제작 테스트에서 관찰한 내용이며 모든 계정, 모델 버전과 장면에서 동일하다고 단정할 수 없습니다."
    },
    "how-haru-was-created": {
        practiceTitle: "지속 가능한 캐릭터 기준을 만드는 방법",
        practice: [
            "HARU는 한 장의 매력적인 이미지보다 여러 각도와 감정에서 같은 존재로 보이는지를 우선해 발전했습니다. 외형을 바꾸는 장면 요소와 반드시 유지할 정체성 요소를 분리해 검토합니다.",
            "새 장면은 승인된 이미지와 나란히 놓고 실루엣, 얼굴, 나이, 몸 크기와 행동 분위기를 순서대로 확인합니다."
        ],
        checklist: [
            "실루엣과 몸 비율이 유지되는가",
            "얼굴과 나이가 같은 캐릭터로 보이는가",
            "액세서리 크기와 위치가 일관되는가",
            "행동이 캐릭터의 기존 분위기와 맞는가"
        ],
        caution: "공개 체크 항목은 일반적인 검토 원칙이며 HARU의 비공개 캐릭터 바이블이나 마스터 프롬프트를 포함하지 않습니다."
    },
    "google-flow-complete-guide": {
        practiceTitle: "여러 장면을 편집 가능한 순서로 만드는 방법",
        practice: [
            "생성 전에 각 숏의 목적, 시작 자세와 종료 자세를 정하고 화면 방향을 표시합니다. 한 클립에서 여러 사건을 해결하려 하지 않고 장면마다 한 가지 행동을 배치합니다.",
            "Extend를 사용할 때는 길이가 아니라 연결 품질을 기준으로 마지막 안정 프레임을 선택하고, 불연속이 크면 별도 장면과 편집 전환을 사용합니다."
        ],
        checklist: [
            "각 장면의 목적이 한 문장으로 설명되는가",
            "앞 장면의 종료 자세가 안정적인가",
            "화면 방향과 조명이 이어지는가",
            "직접 연결과 디졸브 중 적절한 방식을 선택했는가"
        ],
        caution: "긴 생성을 한 번에 요청하면 작은 외형·조명 변화가 누적될 수 있으므로 연결부를 별도로 확인해야 합니다."
    },
    "runway-gen45-review": {
        practiceTitle: "편집 가능성을 중심으로 결과를 평가하는 방법",
        practice: [
            "기준 이미지가 정확한 상태에서 피사체 행동 하나와 카메라 행동 하나를 분리해 시험합니다. 복잡한 요청보다 짧은 테스트를 통해 어떤 요소에서 외형이나 움직임이 흔들리는지 찾습니다.",
            "결과는 정상 속도와 프레임 단위로 확인하고, 잘라낼 수 있는 오류인지 장면 전체를 다시 만들어야 하는 오류인지 구분합니다."
        ],
        checklist: [
            "입력 이미지의 얼굴과 자세가 정확한가",
            "행동과 카메라 요청이 서로 경쟁하지 않는가",
            "마지막 프레임까지 외형이 유지되는가",
            "실제 편집본에서 사용할 수 있는 구간이 있는가"
        ],
        caution: "테스트 당시의 관찰을 현재 모든 Runway 기능과 모델 성능에 그대로 적용해서는 안 됩니다."
    },
    "kling-ai-complete-review": {
        practiceTitle: "연장과 종료 프레임을 사용하는 방법",
        practice: [
            "이어 만들기는 가장 긴 클립이 아니라 얼굴, 발과 액세서리가 깨끗한 프레임에서 시작합니다. 이미 생긴 오류가 있는 프레임을 사용하면 다음 생성에서 더 크게 나타날 수 있습니다.",
            "종료 프레임은 원하는 도착 자세를 제시하는 용도로 사용하고, 중간 동작이 자연스럽다는 보장은 없으므로 전체 구간을 확인합니다."
        ],
        checklist: [
            "연장 시작 프레임에 변형이 없는가",
            "목표 종료 자세가 물리적으로 연결되는가",
            "중간 구간의 손발과 얼굴을 확인했는가",
            "편집으로 제거 가능한 꼬리 구간인지 판단했는가"
        ],
        caution: "연장 기능은 원본 프레임의 문제를 고치는 기능이 아니므로 출발 프레임 승인 과정이 먼저입니다."
    },
    "flux-image-guide": {
        practiceTitle: "제작용 기준 이미지를 승인하는 방법",
        practice: [
            "표면 디테일보다 실루엣, 얼굴 비율과 몸 크기를 먼저 승인합니다. 구도와 캐릭터가 안정된 이미지에만 후반 품질 작업을 적용해 불필요한 반복 생성을 줄입니다.",
            "한 번에 많은 스타일과 소품을 바꾸지 않고 정체성, 구도, 조명 순으로 변수를 나누어 비교합니다."
        ],
        checklist: [
            "승인된 캐릭터와 실루엣이 일치하는가",
            "얼굴과 나이가 장면마다 유지되는가",
            "최종 화면 비율에 맞는 구도인가",
            "작은 글자나 불안정한 소품이 없는가"
        ],
        caution: "보기 좋은 단일 이미지가 다른 각도와 영상 장면에서도 재현 가능한 제작 자산이라는 뜻은 아닙니다."
    },
    "ai-lighting-guide": {
        practiceTitle: "장면 사이 조명을 맞추는 방법",
        practice: [
            "주광의 방향, 색온도와 배경 밝기를 장면 카드에 기록하고 인접한 두 숏을 나란히 비교합니다. 밝은 털이나 피부는 하이라이트가 사라지지 않는지 먼저 확인합니다.",
            "생성 단계에서는 물리적인 광원 방향을 지키고, 최종 분위기 조정은 승인된 장면을 모은 뒤 색보정 단계에서 진행합니다."
        ],
        checklist: [
            "주광이 같은 화면 방향에서 들어오는가",
            "밝은 영역의 질감이 남아 있는가",
            "캐릭터 고유 색이 조명 때문에 바뀌지 않는가",
            "앞뒤 장면의 대비와 시간대가 맞는가"
        ],
        caution: "따뜻한 분위기를 과도하게 요구하면 털이나 피부 자체의 색이 바뀐 것처럼 보일 수 있습니다."
    },
    "camera-movement-guide": {
        practiceTitle: "이야기에 필요한 카메라 움직임을 고르는 방법",
        practice: [
            "감정적으로 가까워져야 하는 장면은 느린 푸시, 공간을 보여줘야 하는 장면은 고정이나 풀백처럼 목적부터 정합니다. 피사체 행동이 복잡하면 카메라는 고정해 변수를 줄입니다.",
            "시작과 종료 구도에 편집 여유를 두고 속도가 갑자기 변하거나 미세한 드리프트가 생기는지 확인합니다."
        ],
        checklist: [
            "카메라 움직임의 이야기 목적이 분명한가",
            "피사체 행동과 동시에 과도하게 움직이지 않는가",
            "시작·종료 구도가 안정적인가",
            "고정 요청에서 미세 이동이 없는가"
        ],
        caution: "카메라 용어를 많이 나열하면 서로 충돌할 수 있으므로 한 장면에는 하나의 명확한 움직임을 사용합니다."
    },
    "ai-thumbnail-design-guide": {
        practiceTitle: "모바일에서 읽히는 썸네일을 만드는 방법",
        practice: [
            "최종 크기의 작은 화면에서 얼굴, 핵심 행동과 배경 대비가 즉시 읽히는지 확인합니다. 소품과 장식을 늘리기보다 한 가지 시각적 약속을 남깁니다.",
            "생성 이미지에 글자를 직접 맡기지 않고 승인된 이미지 위에 문구를 별도로 배치해 철자와 정렬을 관리합니다."
        ],
        checklist: [
            "작은 화면에서도 얼굴과 행동이 보이는가",
            "배경과 피사체의 대비가 충분한가",
            "영상에 없는 내용을 과장하지 않는가",
            "문구를 별도 편집 단계에서 확인했는가"
        ],
        caution: "클릭을 위한 과장보다 실제 영상에서 확인할 수 있는 장면과 감정을 정확하게 보여주는 것이 중요합니다."
    },
    "ai-storyboarding-guide": {
        practiceTitle: "생성 전에 장면 기능을 확인하는 방법",
        practice: [
            "이야기를 여섯 개 안팎의 핵심 비트로 나누고 각 카드가 새로운 정보, 행동 또는 감정 변화를 전달하도록 합니다. 비슷한 중간 구도만 반복되지 않게 와이드·미디엄·클로즈의 역할을 정합니다.",
            "정지 프레임을 러프 타임라인에 놓아 화면 방향, 장면 길이와 세로 안전 영역을 영상 생성 전에 검토합니다."
        ],
        checklist: [
            "각 카드에 서로 다른 편집 기능이 있는가",
            "행동과 시선의 화면 방향이 이어지는가",
            "샷 크기에 의도적인 변화가 있는가",
            "가로·세로 배포 안전 영역을 확인했는가"
        ],
        caution: "완성도 높은 보드 이미지가 이야기의 진행과 연결 문제를 자동으로 해결해 주지는 않습니다."
    },
    "character-consistency-guide": {
        practiceTitle: "캐릭터 일관성을 단계별로 확인하는 방법",
        practice: [
            "실루엣과 몸 비율을 먼저 보고 얼굴, 털·재질, 액세서리 순으로 비교합니다. 화면 밖으로 나갔다 다시 등장하는 장면은 재등장 프레임을 별도로 확인합니다.",
            "한 장면에 많은 동작을 요구하기보다 자세 변화가 작은 단위로 나누고 카메라와 배경을 가능한 한 안정적으로 유지합니다."
        ],
        checklist: [
            "실루엣·나이·몸 크기가 같은가",
            "얼굴과 눈·귀 형태가 유지되는가",
            "의상과 액세서리 위치가 맞는가",
            "재등장 뒤에도 같은 캐릭터로 보이는가"
        ],
        caution: "공개 내용은 일반적인 검토 방식이며 최종 캐릭터 바이블과 비공개 프롬프트 전문은 포함하지 않습니다."
    },
    "best-ai-music-tools": {
        practiceTitle: "영상 제작용 음악 도구를 비교하는 방법",
        practice: [
            "완성된 한 곡의 인상보다 장면 길이에 맞게 자를 수 있는 구조, 반복 지점과 대사 공간을 확인합니다. 같은 러프 컷에 후보 음악을 배치해 감정과 편집 타이밍을 비교합니다.",
            "채택 전에 현재 요금제의 상업 이용 조건과 다운로드 가능한 파일 형식을 확인하고 생성 기록을 보관합니다."
        ],
        checklist: [
            "장면의 감정을 과도하게 설명하지 않는가",
            "대사와 환경음을 가리지 않는가",
            "필요한 길이로 편집할 수 있는가",
            "상업 이용 조건과 출처를 기록했는가"
        ],
        caution: "서비스 요금과 라이선스는 변경될 수 있으므로 글의 수치보다 현재 공식 조건을 우선해 확인해야 합니다."
    },
    "repeatable-ai-video-workflow": {
        practiceTitle: "반복 가능한 승인 단계를 만드는 방법",
        practice: [
            "기획, 기준 이미지, 모션 테스트, 편집과 납품을 별도 단계로 나누고 다음 단계로 넘어갈 승인 조건을 정합니다. 생성한 파일 수보다 실제로 채택된 장면과 해결한 문제를 기록합니다.",
            "장면 번호와 버전을 파일명에 유지하고 실패본은 선택본과 분리해 같은 오류가 편집에 다시 들어오지 않게 합니다."
        ],
        checklist: [
            "장면마다 목적과 승인 기준이 있는가",
            "기준 이미지와 생성 원본을 연결할 수 있는가",
            "실패 원인과 다음 행동을 기록했는가",
            "최종 납품본과 작업 원본을 구분했는가"
        ],
        caution: "도구를 자주 바꾸는 것이 제작 진척을 의미하지 않으므로 승인된 결과와 편집 완성도를 기준으로 판단합니다."
    },
    "image-to-video-prompts": {
        practiceTitle: "움직임 지시를 단순하게 만드는 방법",
        practice: [
            "승인된 첫 이미지에서 무엇이 움직이고 무엇이 고정되어야 하는지 나눕니다. 캐릭터 행동 하나, 카메라 행동 하나와 안정적인 종료 상태를 시간 순서로 작성합니다.",
            "결과가 불안정하면 금지 문장을 계속 늘리기보다 부수 행동이나 배경 변화를 제거하고 필요한 경우 두 장면으로 나눕니다."
        ],
        checklist: [
            "핵심 행동이 하나로 명확한가",
            "캐릭터와 카메라 움직임이 충돌하지 않는가",
            "유지할 외형과 배경이 분명한가",
            "마지막 구간이 다음 편집에 사용할 수 있는가"
        ],
        caution: "예시는 공개 가능한 구조 설명이며 FourFeetz의 최신 생성 프롬프트나 캐릭터 전용 지시를 제공하지 않습니다."
    },
    "reframing-16-9-guide": {
        practiceTitle: "가로 영상을 세로 화면으로 재구성하는 방법",
        practice: [
            "각 숏에서 얼굴, 시선 대상과 행동의 이동 범위를 표시하고 중앙 크롭으로 의미가 남는지 확인합니다. 정보가 사라지면 편집 이동, 배경 확장 또는 별도 세로 숏을 선택합니다.",
            "자막과 플랫폼 UI가 놓이는 영역을 겹쳐 보고 중요한 얼굴·손·소품이 가려지지 않는지 휴대전화 크기에서 확인합니다."
        ],
        checklist: [
            "피사체와 시선 대상이 함께 보이는가",
            "귀·발과 중요한 행동이 잘리지 않는가",
            "자막과 UI 안전 영역을 지키는가",
            "인위적인 카메라 이동이 생기지 않는가"
        ],
        caution: "가로 화면의 중앙을 단순히 자르면 장면의 공간 관계와 이야기 정보가 사라질 수 있습니다."
    },
    "kling-vs-veo": {
        practiceTitle: "도구 비교 결과를 프로젝트에 적용하는 방법",
        practice: [
            "같은 기준 이미지와 장면 목적을 사용해 걷기, 달리기, 클로즈업과 카메라 이동처럼 유형별로 비교합니다. 가장 화려한 결과보다 외형 유지, 지시 반영과 편집 가능한 구간을 봅니다.",
            "프로젝트에 필요한 장면 두세 개를 먼저 시험하고 성공한 조건과 실패한 조건을 기록해 도구 선택의 근거로 사용합니다."
        ],
        checklist: [
            "입력 조건과 장면 목적이 동일한가",
            "움직임과 얼굴을 별도로 평가했는가",
            "편집 가능한 성공 구간을 비교했는가",
            "현재 서비스 버전에서 다시 확인했는가"
        ],
        caution: "이 비교는 특정 제작 테스트의 관찰이며 모든 장면에서 한 도구가 절대적으로 우수하다는 결론이 아닙니다."
    }
};
const koreanLegacyResourceDetails = {
    "character-consistency-prompt-pack": {
        overview: "장면 지시와 분리된 캐릭터 정체성 항목을 정리해 여러 이미지와 영상에서 같은 외형을 검토하는 자료입니다. 비공개 캐릭터 바이블이나 완성 프롬프트 대신 관찰 가능한 외형 요소를 기록하는 방법에 집중합니다.",
        howTo: [
            "캐릭터의 실루엣, 얼굴, 비율과 액세서리를 구분해 적습니다.",
            "정면·측면·전신 기준 이미지를 승인합니다.",
            "장면마다 행동과 카메라·배경만 변경합니다.",
            "생성 결과를 기준 이미지와 같은 크기로 비교합니다."
        ],
        checklist: [
            "얼굴과 나이가 유지되는가",
            "몸 크기와 비율이 같은가",
            "색상과 액세서리가 일관되는가",
            "새 장면에서도 같은 성격의 행동으로 보이는가"
        ],
        tips: [
            "추상적인 성격보다 화면에서 확인할 수 있는 특징을 기록하세요.",
            "서로 충돌하는 기준 이미지는 함께 사용하지 마세요."
        ]
    },
    "image-to-video-prompt-framework": {
        overview: "정지 이미지 설명을 반복하기보다 시간에 따라 변할 행동, 카메라와 환경 움직임을 구분하는 영상 지시 프레임워크입니다.",
        howTo: [
            "승인된 First Shot을 준비합니다.",
            "피사체의 핵심 행동을 하나만 정합니다.",
            "카메라 움직임이 필요한지 별도로 결정합니다.",
            "유지할 얼굴, 자세, 소품과 배경을 확인합니다.",
            "마지막 프레임의 편집 가능성을 검토합니다."
        ],
        checklist: [
            "행동이 한 문장으로 설명되는가",
            "동작 순서와 속도가 명확한가",
            "카메라 지시가 행동과 충돌하지 않는가",
            "추가 물체나 배경 변화가 필요하지 않은가"
        ],
        tips: [
            "짧은 클립으로 먼저 움직임을 검증하세요.",
            "여러 행동은 서로 다른 샷으로 나누는 편이 안정적입니다."
        ]
    },
    "ai-short-film-workflow": {
        overview: "아이디어를 이야기 비트, 기준 이미지, 모션, 사운드와 최종 배포본으로 연결하는 단계별 제작 자료입니다. 각 단계의 승인 결과를 다음 단계의 입력으로 사용합니다.",
        howTo: [
            "한 문장으로 이야기의 약속을 정합니다.",
            "필수 장면을 샷 리스트와 스토리보드로 나눕니다.",
            "캐릭터와 환경 기준 이미지를 승인합니다.",
            "정지 이미지를 러프 타임라인에서 확인한 뒤 움직임을 만듭니다.",
            "편집이 안정된 후 음악과 효과음을 정리합니다."
        ],
        checklist: [
            "모든 샷에 이야기상 역할이 있는가",
            "인접 장면의 화면 방향이 이어지는가",
            "승인본과 실패본이 구분되는가",
            "마스터와 플랫폼별 파일을 따로 보관했는가"
        ],
        tips: [
            "처음에는 관리 가능한 짧은 길이로 전체 과정을 시험하세요.",
            "생성 횟수보다 채택된 장면과 해결한 문제를 기록하세요."
        ]
    },
    "storyboard-planning-template": {
        overview: "그림의 완성도보다 각 숏의 목적, 구도, 행동, 사운드와 다음 장면 연결을 한눈에 검토하는 기획 양식입니다.",
        howTo: [
            "장면의 목적과 감정 변화를 먼저 적습니다.",
            "각 칸에 한 가지 읽기 쉬운 행동을 배치합니다.",
            "샷 크기와 카메라 방향을 표시합니다.",
            "앞뒤 장면에 이어질 자세와 소품을 기록합니다.",
            "예상 길이와 필요한 소리를 정리합니다."
        ],
        checklist: [
            "비슷한 구도가 반복되지 않는가",
            "시선과 이동 방향이 이어지는가",
            "세로 화면에서도 중요한 행동이 남는가",
            "난도가 높은 장면을 미리 표시했는가"
        ],
        tips: [
            "그림을 정교하게 만드는 것보다 편집 순서를 검증하세요.",
            "어려운 샷은 제작 초기에 테스트하세요."
        ]
    },
    "character-production-checklist": {
        overview: "캐릭터 이미지 승인부터 움직임, 사운드와 최종 내보내기까지 외형 변화와 누락을 단계별로 확인하는 품질 관리표입니다.",
        howTo: [
            "장면마다 체크리스트 사본을 만듭니다.",
            "정지 이미지에서 외형과 자세를 확인합니다.",
            "영상의 첫 프레임과 마지막 프레임을 다시 비교합니다.",
            "오류와 선택한 해결 방법을 기록합니다.",
            "화면 비율별 최종 파일을 재생합니다."
        ],
        checklist: [
            "실루엣·얼굴·몸 비율이 맞는가",
            "의상과 액세서리가 유지되는가",
            "움직임 중 손발이 변형되지 않는가",
            "음악·효과음과 최종 화면 비율을 확인했는가"
        ],
        tips: [
            "승인 기준 이미지를 항상 같은 화면에 두고 비교하세요.",
            "해결되지 않은 외형 변화를 편집 단계로 넘기지 마세요."
        ]
    },
    "ai-music-prompt-starter-pack": {
        overview: "장면의 감정을 템포, 악기, 구조와 음향 밀도로 나누어 설명하는 음악 기획 자료입니다. 특정 완성 프롬프트보다 영상에 필요한 음악의 기능을 정리합니다.",
        howTo: [
            "장면의 감정을 한 문장으로 정의합니다.",
            "주요 악기와 대략적인 속도를 정합니다.",
            "영상 길이에 맞는 시작·변화·종료 구조를 적습니다.",
            "대사와 환경음을 위한 공간을 남깁니다.",
            "러프 편집본에서 여러 후보를 비교합니다."
        ],
        checklist: [
            "음악이 장면보다 과도하게 앞서지 않는가",
            "필요한 길이로 편집 가능한가",
            "대사와 효과음을 가리지 않는가",
            "현재 상업 이용 조건을 확인했는가"
        ],
        tips: [
            "장르보다 영상에서 음악이 해야 할 역할을 먼저 적으세요.",
            "채택한 결과의 출처와 사용 조건을 보관하세요."
        ]
    },
    "vertical-video-reframing-guide": {
        overview: "16:9 마스터를 단순 중앙 크롭하지 않고 피사체, 시선 대상과 자막 영역을 고려해 9:16 화면으로 다시 구성하는 가이드입니다.",
        howTo: [
            "가로 마스터 타임라인을 복제합니다.",
            "세로 화면에서 지켜야 할 얼굴과 행동 영역을 표시합니다.",
            "장면별로 고정 크롭, 편집 이동 또는 별도 세로 숏을 선택합니다.",
            "자막과 플랫폼 UI 안전 영역을 적용합니다.",
            "휴대전화에서 처음부터 끝까지 재생합니다."
        ],
        checklist: [
            "얼굴·귀·발이 잘리지 않는가",
            "시선 대상과 중요한 소품이 남아 있는가",
            "자막이 UI 영역과 겹치지 않는가",
            "인위적인 팬이나 확대가 생기지 않는가"
        ],
        tips: [
            "핵심 장면은 처음부터 세로 구도를 별도로 계획할 수 있습니다.",
            "항상 가장 품질이 높은 마스터 파일에서 작업하세요."
        ]
    },
    "production-notes-template": {
        overview: "성공과 실패를 재현 가능한 제작 지식으로 남기기 위해 장면 목적, 입력 자산, 설정, 결과와 다음 행동을 기록하는 양식입니다.",
        howTo: [
            "승인할 샷이나 대표 실험마다 기록을 만듭니다.",
            "장면 목적과 사용한 기준 자산을 연결합니다.",
            "도구·버전·생성 날짜와 관찰 결과를 적습니다.",
            "실패 원인과 편집 또는 재생성 결정을 구분합니다.",
            "다음 제작에서 재사용할 교훈을 한 문장으로 남깁니다."
        ],
        checklist: [
            "장면과 버전을 식별할 수 있는가",
            "입력 자산과 결과 파일이 연결되는가",
            "관찰과 결정이 구분되어 있는가",
            "최종 승인 설정과 사용 권리를 보관했는가"
        ],
        tips: [
            "모든 실패본보다 반복되는 문제를 보여주는 대표 사례를 기록하세요.",
            "개인 컴퓨터 경로나 비공개 내부 파일명은 공유 문서에서 제외하세요."
        ]
    }
};
}),
"[project]/lib/koreanInsightSummaries.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "koreanInsightSummaries",
    ()=>koreanInsightSummaries
]);
const koreanInsightSummaries = {
    "why-ai-video-production-fails": {
        title: "AI 영상 제작이 실패하는 7가지 이유와 해결 방법",
        category: "AI 영상 제작",
        imageAlt: "캐릭터와 동작 및 장면 연결을 검토하는 AI 영상 제작 화면",
        subtitle: "AI 영상 생성 실패를 모델 문제가 아닌 전체 제작 과정에서 진단하는 실전 가이드입니다.",
        summary: [
            "AI 영상 생성이 실패하거나 캐릭터 얼굴과 움직임이 달라지는 원인을 기준 이미지, 장면 설계와 제작 흐름을 중심으로 설명합니다.",
            "너무 많은 행동, 캐릭터 일관성, 여러 캐릭터의 동작, 이미지 투 비디오와 영상 연장에서 생기는 문제를 구분해 살펴봅니다.",
            "짧은 생성과 단계별 검토를 통해 실패를 줄이고 편집 가능한 장면을 만드는 방법을 정리합니다."
        ],
        topics: [
            "AI 영상 제작이 실패하는 7가지 원인",
            "캐릭터 일관성과 영상 연장 문제",
            "실패를 줄이는 제작 워크플로"
        ]
    },
    "runway-dev-ai-media-platform": {
        title: "Runway Dev 통합 AI 미디어 제작 플랫폼 분석",
        category: "도구 업데이트",
        subtitle: "Runway가 생성 도구를 넘어 통합 제작 환경으로 확장하려는 방향을 살펴봅니다.",
        summary: [
            "이 글은 Runway Dev가 공개한 통합 AI 미디어 제작 플랫폼의 핵심 변화와 제작 현장에서의 의미를 정리합니다.",
            "기획, 생성, 자산 관리와 편집이 한 공간에서 연결될 때 줄어드는 작업 손실과 새롭게 생기는 관리 과제를 함께 짚습니다.",
            "발표된 기능을 실제 제작에 도입하기 전에 확인해야 할 연속성, 협업, 내보내기 기준도 현실적인 관점에서 설명합니다."
        ],
        topics: [
            "통합 제작 플랫폼의 주요 변화",
            "제작 단계 간 연결이 주는 이점",
            "도입 전에 검증할 운영 기준"
        ]
    },
    "adobe-firefly-agentic-studio": {
        title: "Adobe Firefly 에이전트형 스튜디오 분석",
        category: "도구 업데이트",
        subtitle: "Adobe Firefly의 에이전트형 기능이 크리에이티브 제작 흐름을 어떻게 바꾸는지 분석합니다.",
        summary: [
            "이 글은 Adobe Firefly가 발표한 AI Assistant, Elements, Projects와 Quick Cut의 역할을 제작 흐름 중심으로 설명합니다.",
            "반복해서 사용하는 자산과 프로젝트 맥락을 유지하는 기능이 스토리보드부터 편집까지 어떤 도움을 줄 수 있는지 살펴봅니다.",
            "공개 베타와 비공개 베타를 구분하고, 자동화 결과를 실제 작업에 적용하기 전에 검토해야 할 품질 기준도 함께 다룹니다."
        ],
        topics: [
            "Firefly의 새로운 제작 기능",
            "자산 재사용과 프로젝트 연속성",
            "자동 편집 결과의 검토 기준"
        ]
    },
    "elevenlabs-music-v2-references": {
        title: "ElevenLabs Music v2 레퍼런스 기능 분석",
        category: "도구 업데이트",
        subtitle: "레퍼런스 트랙으로 음악을 지시하는 기능과 저작권 검토의 경계를 살펴봅니다.",
        summary: [
            "이 글은 ElevenLabs Music v2의 레퍼런스 트랙 기능이 음악의 분위기와 악기 구성을 전달하는 방식을 소개합니다.",
            "텍스트만으로 설명하기 어려운 음향 정체성을 더 구체적으로 전달할 수 있지만, 결과의 음악적 유사성과 편집 적합성은 별도로 확인해야 합니다.",
            "상업 프로젝트에서 입력 음원의 권리와 생성 기록을 관리할 때 필요한 기본 원칙도 함께 정리합니다."
        ],
        topics: [
            "레퍼런스 기반 음악 생성 방식",
            "캐릭터 테마와 편집 활용성",
            "입력 음원 권리와 기록 관리"
        ]
    },
    "luma-ray-3-2-production-control": {
        title: "Luma Ray3.2 제작 제어 기능 분석",
        category: "도구 업데이트",
        subtitle: "다중 키프레임과 고품질 출력이 AI 영상 후반 작업에 미치는 영향을 검토합니다.",
        summary: [
            "이 글은 Luma Ray3.2의 다중 키프레임, 긴 영상 생성, HDR과 EXR 출력 기능이 제작 과정에 주는 변화를 설명합니다.",
            "더 많은 제어점이 장면 연출에는 도움이 되지만 인물, 움직임과 조명의 일관성을 자동으로 보장하지는 않는다는 점을 짚습니다.",
            "실제 편집과 색보정 환경에서 결과를 평가할 때 확인해야 할 항목을 제작 관점에서 정리합니다."
        ],
        topics: [
            "다중 키프레임 연출 가능성",
            "HDR·EXR 후반 작업 활용",
            "긴 클립의 일관성 검토"
        ]
    },
    "magiclight-seedance-2-real-production-test": {
        title: "MagicLight·Seedance 2 실제 제작 테스트",
        category: "실제 제작 기록",
        subtitle: "실제 캐릭터 영상 제작에서 여러 AI 도구의 결과와 활용 범위를 비교합니다.",
        summary: [
            "이 글은 HARU 장면을 제작하며 MagicLight, Seedance와 Google Flow 계열 도구를 실제로 테스트한 결과를 정리합니다.",
            "첫인상보다 중요한 움직임의 자연스러움, 캐릭터 연속성과 편집 가능한 구간을 중심으로 각 결과를 비교합니다.",
            "특정 도구의 우열을 단정하기보다 장면 목적에 맞는 선택과 반복 검토가 왜 필요한지 보여줍니다."
        ],
        topics: [
            "실제 제작 테스트의 평가 기준",
            "움직임과 캐릭터 연속성 비교",
            "장면 목적에 맞는 도구 선택"
        ]
    },
    "how-haru-was-created": {
        title: "HARU가 만들어진 과정",
        category: "실제 제작 기록",
        subtitle: "HARU가 하나의 이미지에서 지속 가능한 오리지널 캐릭터로 발전한 과정을 소개합니다.",
        summary: [
            "이 글은 FourFeetz의 오리지널 캐릭터 HARU가 초기 아이디어에서 영상 속 주인공으로 자리 잡기까지의 과정을 다룹니다.",
            "서로 다른 장면에서도 같은 캐릭터로 느껴지도록 외형, 표정과 행동의 기준을 세우고 검토한 이유를 설명합니다.",
            "세부 제작 자산이나 비공개 기법을 공개하지 않으면서 캐릭터 중심 AI 스토리텔링에서 얻은 핵심 교훈을 공유합니다."
        ],
        topics: [
            "HARU의 캐릭터 개발 배경",
            "장면 간 정체성을 지키는 기준",
            "캐릭터 중심 제작에서 얻은 교훈"
        ]
    },
    "google-flow-complete-guide": {
        title: "Google Flow 멀티숏 제작 가이드",
        category: "AI 영상 제작",
        subtitle: "Google Flow에서 여러 장면을 하나의 이야기로 연결하는 제작 원칙을 정리합니다.",
        summary: [
            "이 글은 Google Flow를 활용해 여러 숏으로 구성된 AI 영상을 기획하고 검토하는 전체 흐름을 설명합니다.",
            "각 장면의 목적, 화면 방향과 연결 관계를 먼저 정리하면 개별 결과가 편집에서 하나의 시퀀스로 이어지기 쉬워집니다.",
            "영상 확장 기능을 사용할 때 누적될 수 있는 캐릭터 변화와 움직임 오류를 확인하는 방법도 다룹니다."
        ],
        topics: [
            "멀티숏 장면 기획",
            "영상 확장 시 연속성 확인",
            "편집을 기준으로 한 결과 검토"
        ]
    },
    "runway-gen45-review": {
        title: "Runway Gen-4.5 제작 리뷰",
        category: "AI 영상 분석",
        subtitle: "Runway Gen-4.5의 움직임과 카메라 표현을 실제 편집 가능성 중심으로 평가합니다.",
        summary: [
            "이 글은 Runway Gen-4.5로 캐릭터 움직임과 카메라 동작을 테스트하며 확인한 장점과 한계를 정리합니다.",
            "복잡한 지시를 한 번에 더하기보다 동작과 카메라를 단계적으로 확인하는 방식이 안정적인 결과에 왜 도움이 되는지 설명합니다.",
            "시각적으로 인상적인 영상과 실제 편집에 사용할 수 있는 영상의 차이도 구체적인 평가 기준으로 살펴봅니다."
        ],
        topics: [
            "캐릭터 움직임의 안정성",
            "카메라 동작의 활용 범위",
            "편집 가능한 결과의 판단 기준"
        ]
    },
    "kling-ai-complete-review": {
        title: "Kling AI 제작 리뷰",
        category: "AI 영상 분석",
        subtitle: "Kling AI의 이어 만들기와 종료 프레임 제어를 장면 보완 관점에서 살펴봅니다.",
        summary: [
            "이 글은 Kling AI의 연속 생성과 종료 프레임 기능이 기존 장면을 이어가거나 특정 동작을 보완할 때 어떻게 쓰이는지 설명합니다.",
            "출발 프레임에 작은 오류가 있으면 다음 장면에서 더 크게 드러날 수 있으므로 가장 안정적인 연결 지점을 고르는 과정이 중요합니다.",
            "긴 결과를 만드는 것보다 필요한 동작을 명확히 정의하고 마지막 프레임까지 검토하는 방법을 중심으로 평가합니다."
        ],
        topics: [
            "이어 만들기와 종료 프레임",
            "연결 지점의 품질 점검",
            "목표 동작 중심의 장면 보완"
        ]
    },
    "flux-image-guide": {
        title: "Flux 제작용 이미지 가이드",
        category: "AI 이미지",
        subtitle: "AI 이미지를 매력적인 한 장에서 반복 사용 가능한 제작 자료로 발전시키는 방법을 다룹니다.",
        summary: [
            "이 글은 Flux 계열 이미지 생성 도구로 캐릭터 레퍼런스와 시네마틱 장면을 만들 때 필요한 기본 판단 기준을 소개합니다.",
            "표면적인 디테일보다 실루엣, 얼굴과 비율 같은 정체성 요소를 먼저 확인해야 여러 이미지가 같은 캐릭터로 이어집니다.",
            "구도와 전달 형식을 먼저 정하고 최종 품질 작업은 승인된 이미지에 집중하는 효율적인 접근도 설명합니다."
        ],
        topics: [
            "제작용 캐릭터 이미지의 기준",
            "정체성과 구도의 단계별 검토",
            "승인 후 품질 작업의 효율"
        ]
    },
    "ai-lighting-guide": {
        title: "AI 조명 제작 가이드",
        category: "영상 제작",
        subtitle: "AI 이미지와 영상에서 조명의 방향과 캐릭터 색을 일관되게 유지하는 원칙을 설명합니다.",
        summary: [
            "이 글은 캐릭터의 형태와 감정을 선명하게 보여주는 시네마틱 조명 설계의 기본을 다룹니다.",
            "장면마다 주광의 방향과 색온도가 달라질 때 생기는 연결 문제, 밝은 털이나 피부의 디테일이 사라지는 문제를 살펴봅니다.",
            "생성 단계와 색보정 단계의 역할을 구분하고 인접한 장면을 함께 비교하는 검토 방법도 소개합니다."
        ],
        topics: [
            "주광 방향과 색온도 설정",
            "밝은 디테일을 지키는 노출",
            "장면 사이 조명 연속성"
        ]
    },
    "camera-movement-guide": {
        title: "AI 영상 카메라 움직임 가이드",
        category: "영상 제작",
        subtitle: "AI 영상에서 이야기의 목적을 살리는 카메라 움직임을 선택하는 방법을 소개합니다.",
        summary: [
            "이 글은 고정 숏, 푸시 인, 트래킹과 풀백 같은 카메라 움직임이 감정과 정보 전달에 미치는 차이를 설명합니다.",
            "피사체 동작과 카메라 동작을 동시에 복잡하게 만들면 결과가 불안정해질 수 있어 한 장면의 핵심 목적을 먼저 정하는 것이 중요합니다.",
            "시작과 끝 구도, 속도와 편집 여유 구간을 기준으로 카메라 결과를 평가하는 방법도 다룹니다."
        ],
        topics: [
            "장면 목적에 맞는 카메라 선택",
            "피사체와 카메라 동작의 균형",
            "편집을 고려한 시작·종료 구도"
        ]
    },
    "ai-thumbnail-design-guide": {
        title: "AI 썸네일 디자인 가이드",
        category: "디자인",
        subtitle: "작은 모바일 화면에서도 캐릭터와 콘텐츠의 약속이 명확한 썸네일을 만드는 방법입니다.",
        summary: [
            "이 글은 AI 생성 이미지를 활용해 유튜브 썸네일을 설계할 때 필요한 시각적 우선순위를 설명합니다.",
            "한눈에 읽히는 얼굴과 행동, 충분한 대비와 여백이 작은 장식이나 과장된 요소보다 더 중요하다는 점을 사례 중심으로 다룹니다.",
            "생성 이미지에 글자를 맡기지 않고 최종 레이아웃과 문구를 별도로 관리해야 하는 이유도 정리합니다."
        ],
        topics: [
            "모바일 화면에서의 가독성",
            "캐릭터 중심 시각적 위계",
            "정직한 이미지와 문구 구성"
        ]
    },
    "ai-storyboarding-guide": {
        title: "AI 스토리보드 제작 가이드",
        category: "제작 과정",
        subtitle: "영상 생성을 시작하기 전에 이야기의 흐름과 장면 기능을 검증하는 스토리보드 방법입니다.",
        summary: [
            "이 글은 이야기의 감정적 흐름을 숏 목록, 레퍼런스 이미지와 간단한 편집 시퀀스로 바꾸는 과정을 설명합니다.",
            "보기 좋은 장면을 반복하는 대신 각 카드가 새로운 정보나 행동을 전달하도록 역할을 부여하는 것이 핵심입니다.",
            "비공개 제작 자료를 노출하지 않으면서 화면 방향, 구도 변화와 세로 화면 안전 영역을 점검하는 방법을 소개합니다."
        ],
        topics: [
            "이야기 비트를 장면으로 전환",
            "각 숏의 편집 기능 설계",
            "생성 전 화면 연속성 점검"
        ]
    },
    "character-consistency-guide": {
        title: "캐릭터 일관성 제작 가이드",
        category: "캐릭터 제작",
        imageAlt: "공개된 HARU First Journey 장면에서 열린 자동차 문 옆에 서 있는 HARU",
        imageCaption: "환경, 조명과 구도가 추가된 뒤에도 HARU의 정체성이 유지되는지 검토하는 데 사용하는 공개 필름 프레임입니다.",
        subtitle: "여러 AI 장면에서 캐릭터가 같은 존재로 인식되도록 지키는 핵심 기준을 정리합니다.",
        summary: [
            "이 글은 카메라, 조명과 환경이 바뀌어도 캐릭터의 실루엣, 얼굴, 비율과 주요 액세서리를 안정적으로 유지하는 원칙을 설명합니다.",
            "얼굴만 비슷한 결과에 만족하지 않고 나이, 체형과 행동 성격까지 함께 검토해야 진정한 연속성이 만들어집니다.",
            "비공개 캐릭터 바이블이나 고급 프롬프트를 공개하지 않고도 적용할 수 있는 일반적인 품질 점검 관점을 제공합니다."
        ],
        topics: [
            "캐릭터 정체성의 핵심 요소",
            "각도와 움직임 변화 속 연속성",
            "단계별 품질 검토 기준"
        ]
    },
    "best-ai-music-tools": {
        title: "영상 제작자를 위한 AI 음악 도구 분석",
        category: "AI 음악 분석",
        subtitle: "AI 음악 도구를 곡의 인상보다 편집성, 권리와 이야기 적합성으로 평가합니다.",
        summary: [
            "이 글은 영상 제작자가 AI 음악 도구를 선택할 때 비교해야 할 실질적인 기준을 정리합니다.",
            "한 번에 완성된 곡보다 장면 길이에 맞춰 조절할 수 있는 구조, 음향 효과와 대사를 위한 공간, 반복 가능한 테마가 더 중요할 수 있습니다.",
            "상업적 사용 조건과 출처 기록을 확인하고 실제 편집본에서 음악을 판단하는 과정도 설명합니다."
        ],
        topics: [
            "영상 편집에 적합한 음악 구조",
            "감정과 사운드 공간의 균형",
            "상업 이용 조건과 기록"
        ]
    },
    "repeatable-ai-video-workflow": {
        title: "반복 가능한 AI 영상 제작 흐름",
        category: "제작 과정",
        subtitle: "아이디어를 일관된 영상 결과로 연결하는 반복 가능한 AI 제작 흐름을 소개합니다.",
        summary: [
            "이 글은 기획, 레퍼런스, 장면 생성, 검토, 편집과 공개까지 이어지는 AI 영상 제작의 전체 구조를 설명합니다.",
            "도구를 많이 사용하는 것보다 단계마다 승인 기준을 세우고 실제로 채택된 결과를 중심으로 진행 상황을 판단하는 것이 중요합니다.",
            "비공개 작업 방식은 제외하고 파일과 결정 사항을 명확히 관리하는 일반적인 제작 원칙을 공유합니다."
        ],
        topics: [
            "기획부터 공개까지의 제작 단계",
            "단계별 승인과 결과 검토",
            "파일과 제작 결정의 체계적 관리"
        ]
    },
    "image-to-video-prompts": {
        title: "이미지 투 비디오 움직임 지시 가이드",
        category: "영상 지시",
        subtitle: "정지 이미지의 정체성을 지키면서 자연스러운 움직임을 만드는 지시 원칙을 설명합니다.",
        summary: [
            "이 글은 이미지 투 비디오 작업에서 움직임의 시작 상태, 핵심 행동과 카메라 변화를 명확히 전달하는 방법을 다룹니다.",
            "많은 수식어와 여러 행동을 한 번에 요청하면 캐릭터와 움직임이 흔들릴 수 있어 장면의 목적을 단순하게 유지하는 것이 중요합니다.",
            "고급 프롬프트나 비공개 기법 대신 누구나 결과를 검토할 때 사용할 수 있는 물리적 움직임과 편집 기준에 집중합니다."
        ],
        topics: [
            "시작 상태와 핵심 행동 정의",
            "카메라 지시의 단순화",
            "안정적인 종료 구간 확인"
        ]
    },
    "reframing-16-9-guide": {
        title: "16:9 영상을 세로형으로 재구성하는 방법",
        category: "소셜 영상",
        subtitle: "가로형 AI 영상을 세로형 콘텐츠로 바꿀 때 이야기와 캐릭터를 지키는 방법입니다.",
        summary: [
            "이 글은 16:9 마스터 영상을 Shorts, Reels와 같은 9:16 화면으로 재구성하는 과정을 설명합니다.",
            "단순 중앙 크롭으로 시선 대상이나 중요한 배경 정보가 사라질 때 편집 이동, 화면 확장 또는 별도 세로 숏을 선택하는 기준을 살펴봅니다.",
            "자막과 플랫폼 인터페이스 영역을 고려해 기획 단계부터 세로 화면 안전 구역을 확보하는 방법도 다룹니다."
        ],
        topics: [
            "가로 영상의 세로형 재구성",
            "장면별 크롭과 보완 방식 선택",
            "자막·인터페이스 안전 영역"
        ]
    },
    "kling-vs-veo": {
        title: "Kling과 Veo 제작 관점 비교",
        category: "도구 비교",
        subtitle: "Kling과 Veo를 움직임, 제어력과 제작 속도 기준으로 비교합니다.",
        summary: [
            "이 글은 Kling과 Veo를 장면 유형별로 비교하며 각 도구가 보여주는 움직임과 카메라 표현의 차이를 살펴봅니다.",
            "하나의 인상적인 결과보다 캐릭터 연속성, 지시 반영 정도와 편집에 실제로 사용할 수 있는 구간을 중심으로 판단합니다.",
            "프로젝트의 장면 목적과 일정에 따라 어떤 도구를 먼저 테스트할지 결정하는 실용적인 관점을 제공합니다."
        ],
        topics: [
            "장면별 움직임과 카메라 비교",
            "연속성과 지시 반영 평가",
            "제작 목적에 맞는 도구 선택"
        ]
    }
};
}),
"[project]/lib/koreanMemorialInsights.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createKoreanMemorialInsightMetadata",
    ()=>createKoreanMemorialInsightMetadata,
    "getKoreanMemorialInsight",
    ()=>getKoreanMemorialInsight,
    "isKoreanMemorialInsightSlug",
    ()=>isKoreanMemorialInsightSlug,
    "koreanMemorialInsightSlugs",
    ()=>koreanMemorialInsightSlugs,
    "koreanMemorialInsights",
    ()=>koreanMemorialInsights
]);
const koreanMemorialInsightSlugs = [
    "dog-memorial-video-rainbow-bridge",
    "pet-memorial-video-photo-guide"
];
const serviceHref = "/ko/services/pet-memorial-video";
const dates = {
    published: "2026-10-23",
    updated: "2026-10-23"
};
const serviceCta = {
    href: serviceHref,
    title: "소중한 아이의 이야기를 영상으로 남겨보세요",
    description: "반려동물의 사진과 이야기를 바탕으로 세상에 하나뿐인 추모영상을 제작합니다.",
    label: "반려동물 추모영상 제작 알아보기"
};
const koreanMemorialInsights = {
    "dog-memorial-video-rainbow-bridge": {
        ...dates,
        slug: "dog-memorial-video-rainbow-bridge",
        eyebrow: "FourFeetz 추모영상 가이드",
        title: "강아지 추모영상이란? 무지개다리를 건넌 반려동물을 기억하는 방법",
        shortTitle: "강아지 추모영상과 무지개다리 이야기",
        description: "강아지 추모영상의 의미와 제작 방법을 알아봅니다. 무지개다리를 건넌 반려동물과의 소중한 추억을 사진과 영상으로 간직하는 방법을 소개합니다.",
        hero: "/images/services/pet-memorial-0914-cover.jpg",
        heroAlt: "따뜻한 빛과 꽃길로 표현한 강아지 반려동물 추모영상 장면",
        heroCaption: "실제 고객 정보를 사용하지 않은 FourFeetz 공식 반려동물 추모영상 예시 이미지입니다.",
        heroFit: "contain",
        readTime: "약 6분",
        verdict: "강아지 추모영상은 사진을 나열하는 데 그치지 않고, 아이의 성격과 함께한 기억을 하나의 이야기로 연결해 오래 간직하는 방법입니다.",
        category: "반려동물 추모영상",
        tags: [
            "반려동물 추모영상",
            "강아지 추모영상",
            "무지개다리",
            "메모리얼 영상"
        ],
        keywords: [
            "반려동물 추모영상",
            "강아지 추모영상",
            "애견 추모영상",
            "반려견 추모영상",
            "무지개다리",
            "반려동물 메모리얼 영상"
        ],
        tools: [
            "AI 영상"
        ],
        characters: [
            "반려동물"
        ],
        serviceCta,
        sections: [
            {
                id: "meaning",
                title: "반려동물 추모영상이란?",
                paragraphs: [
                    "오랜 시간 가족으로 함께한 반려동물과의 이별은 쉽게 익숙해지지 않습니다. 사진첩 속 사진과 짧은 영상은 소중한 추억이지만, 아이가 다시 걷고 뛰어노는 모습을 한 번 더 보고 싶다는 마음이 들기도 합니다.",
                    "반려동물 추모영상은 함께했던 사진과 이야기를 바탕으로 아이와의 추억을 하나의 영상으로 표현하는 콘텐츠입니다. 최근에는 단순한 사진 슬라이드뿐 아니라 AI 영상 기술을 활용해 사진 속 특징을 참고한 움직임과 장면을 표현하는 방식도 활용되고 있습니다."
                ],
                bullets: [
                    "꽃이 피어 있는 초원을 뛰어노는 모습",
                    "보호자를 바라보며 편안하게 쉬는 모습",
                    "먼저 떠난 아이와 다시 만나는 모습",
                    "무지개다리 너머에서 행복하게 지내는 모습",
                    "보호자에게 마지막 인사를 전하는 모습"
                ]
            },
            {
                id: "story",
                title: "사진으로 남은 기억을 하나의 이야기로",
                paragraphs: [
                    "반려동물과 오랜 시간을 함께했다면 휴대전화에는 서로 다른 시간과 이야기가 담긴 많은 사진이 남아 있을 것입니다.",
                    "추모영상은 사진을 단순히 모아놓는 것이 아니라 아이의 성격, 좋아했던 행동과 보호자와의 추억을 바탕으로 하나의 이야기로 연결할 수 있다는 특징이 있습니다. 산책을 좋아했던 아이라면 푸른 초원을 걷는 모습을, 함께 지냈던 두 아이가 있다면 다시 만나 뛰어노는 모습을 표현하는 식입니다."
                ]
            },
            {
                id: "rainbow-bridge",
                title: "무지개다리를 영상으로 표현한다면",
                paragraphs: [
                    "반려동물을 떠나보낸 뒤 자주 사용되는 표현 중 하나가 무지개다리입니다. 추모영상에서는 무지개와 구름, 꽃길과 따뜻한 햇살처럼 편안한 이미지를 활용해 아이가 더 이상 아프지 않고 평화롭게 지내고 있다는 이야기를 표현할 수 있습니다.",
                    "중요한 것은 화려한 장면보다 그 아이를 기억하는 보호자의 마음에 어울리는 이야기입니다. 모든 반려동물에게 똑같은 장면을 적용하기보다 실제 아이의 성격과 추억을 반영해야 더욱 의미 있는 결과가 됩니다."
                ]
            },
            {
                id: "cats-and-ai",
                title: "강아지뿐 아니라 고양이도 제작할 수 있을까요?",
                paragraphs: [
                    "추모영상은 강아지에만 한정되지 않습니다. 고양이를 비롯해 사진으로 특징을 확인할 수 있는 반려동물이라면 같은 방식으로 이야기를 구성할 수 있습니다.",
                    "다만 AI로 제작되는 영상은 원본 사진을 그대로 움직이는 실제 촬영 영상이 아니므로 털의 형태나 표정, 움직임에 미세한 차이가 생길 수 있습니다. 아이의 특징이 잘 보이는 선명한 사진을 준비하는 것이 중요합니다."
                ]
            },
            {
                id: "personal-story",
                title: "가장 중요한 것은 닮은 모습보다 우리 아이의 이야기",
                paragraphs: [
                    "좋은 추모영상은 단순히 기술적으로 화려한 영상만을 의미하지 않습니다. 평소 좋아했던 장소, 자주 짓던 표정, 함께 지낸 다른 반려동물과 마지막에 전하고 싶은 말에 따라 영상의 분위기는 크게 달라집니다.",
                    "FourFeetz는 반려동물의 사진과 보호자가 들려주는 이야기를 바탕으로 강아지·고양이 반려동물 추모영상을 맞춤 제작합니다. 사진 속 소중한 순간을 하나의 이야기로 간직하고 싶다면 반려동물 추모영상 제작 서비스를 확인해보세요.",
                    "추모영상 제작을 위해 어떤 사진을 준비해야 하는지 궁금하다면 ‘반려동물 추모영상 제작 방법｜어떤 사진을 준비해야 할까요?’도 확인해보세요. 사랑했던 기억은 사라지는 것이 아니라 다른 모습으로 우리 곁에 남습니다."
                ],
                links: [
                    {
                        text: "반려동물 추모영상 제작 서비스",
                        href: serviceHref
                    },
                    {
                        text: "반려동물 추모영상 제작 방법｜어떤 사진을 준비해야 할까요?",
                        href: "/ko/insights/pet-memorial-video-photo-guide"
                    }
                ]
            }
        ],
        faqs: [
            {
                question: "강아지 사진만으로 추모영상을 만들 수 있나요?",
                answer: "사진 속 특징을 참고한 AI 영상 제작이 가능합니다. 얼굴과 몸의 특징이 선명한 여러 방향의 사진이 있으면 제작 방향을 정하는 데 도움이 됩니다."
            },
            {
                question: "고양이나 다른 반려동물도 가능한가요?",
                answer: "네. 사진으로 외형과 특징을 확인할 수 있다면 고양이와 다른 반려동물도 상담할 수 있습니다."
            }
        ],
        related: [
            {
                label: "제작 예시",
                title: "무지개다리에서 다시 만난 두 아이 추모영상 보기",
                href: "/ko/shorts/heavenly-steps-together"
            },
            {
                label: "관련 가이드",
                title: "반려동물 추모영상 제작 방법｜어떤 사진을 준비해야 할까요?",
                href: "/ko/insights/pet-memorial-video-photo-guide"
            },
            {
                label: "제작 서비스",
                title: "FourFeetz 반려동물 추모영상 제작",
                href: serviceHref
            }
        ]
    },
    "pet-memorial-video-photo-guide": {
        ...dates,
        slug: "pet-memorial-video-photo-guide",
        eyebrow: "FourFeetz 실전 준비 가이드",
        title: "반려동물 추모영상 제작 방법｜어떤 사진을 준비해야 할까요?",
        shortTitle: "반려동물 추모영상 사진 준비 방법",
        description: "반려동물 추모영상 제작에 필요한 사진과 준비 방법을 알아봅니다. 얼굴, 전신, 털색과 특징을 잘 표현할 수 있는 사진 선택 방법을 안내합니다.",
        hero: "/images/shorts/pet-memorial/heavenly-steps-story-frame.png",
        heroAlt: "꽃길 계단을 함께 오르는 두 강아지 추모영상 제작 이미지",
        heroCaption: "실제 고객 정보를 사용하지 않은 FourFeetz 공식 추모영상 스토리 이미지입니다.",
        heroFit: "contain",
        readTime: "약 7분",
        verdict: "사진의 수보다 얼굴, 털색, 무늬와 체형을 정확히 확인할 수 있는 선명하고 다양한 기준 사진을 준비하는 것이 중요합니다.",
        category: "추모영상 제작 가이드",
        tags: [
            "반려동물 추모영상 제작",
            "추모영상 사진",
            "AI 추모영상",
            "사진 준비"
        ],
        keywords: [
            "반려동물 추모영상 제작",
            "강아지 추모영상 제작",
            "추모영상 사진",
            "반려동물 사진",
            "AI 추모영상"
        ],
        tools: [
            "AI 영상"
        ],
        characters: [
            "반려동물"
        ],
        serviceCta,
        sections: [
            {
                id: "best-photos",
                title: "어떤 사진이 가장 좋을까요?",
                paragraphs: [
                    "반려동물 추모영상을 제작할 때 사진의 개수도 중요하지만, AI 추모영상에서는 아이의 얼굴과 털색, 무늬와 체형 같은 특징을 확인할 수 있는 사진을 준비하는 것이 더욱 중요합니다.",
                    "가능하다면 한 장보다 여러 방향에서 촬영한 사진을 준비하고, 그중 우리 아이와 가장 닮았다고 생각하는 대표 사진 한 장을 선택해 전체적인 얼굴과 분위기의 기준으로 삼는 것이 좋습니다."
                ],
                bullets: [
                    "얼굴이 선명하게 보이는 정면 사진",
                    "몸 전체가 보이는 전신 사진",
                    "좌우 측면을 확인할 수 있는 사진",
                    "털색과 얼굴 무늬가 잘 보이는 밝은 사진",
                    "평소 착용했던 옷이나 목걸이가 보이는 사진",
                    "아이의 대표적인 표정이 담긴 사진"
                ]
            },
            {
                id: "multiple-pets",
                title: "여러 마리가 함께 등장한다면?",
                paragraphs: [
                    "두 마리 이상의 반려동물이 함께 등장하는 영상도 제작할 수 있습니다. 이 경우 각각의 반려동물 사진을 따로 준비하는 것이 좋습니다.",
                    "각 아이의 정면, 전신, 털색과 무늬가 잘 보이는 사진과 함께 크기 차이와 서로의 관계를 알려주면 장면 구성에 도움이 됩니다. 여러 캐릭터가 동시에 등장할수록 모습의 일관성을 유지하기 어려울 수 있으므로 제작 전에 등장하는 반려동물과 필요한 장면을 정하는 것이 중요합니다."
                ]
            },
            {
                id: "story",
                title: "사진 다음에는 이야기를 정합니다",
                paragraphs: [
                    "사진이 준비되었다면 다음은 영상의 이야기입니다. 기다림, 다시 만남, 함께 걷기, 행복하게 뛰어놀기, 편안한 휴식과 마지막 인사처럼 흐름을 구성할 수 있습니다.",
                    "‘꽃밭을 좋아했어요’, ‘산책할 때 항상 앞장서서 걸었어요’, ‘두 아이가 항상 붙어 다녔어요’처럼 작은 기억들이 영상의 중요한 소재가 됩니다. 아이가 평소 좋아했던 장소와 행동을 중심으로 전혀 다른 이야기를 만들 수도 있습니다."
                ]
            },
            {
                id: "message",
                title: "마지막 메시지도 미리 생각해보세요",
                paragraphs: [
                    "영상 마지막에는 보호자가 아이에게 전하고 싶은 말이나 아이가 보호자에게 전하는 것처럼 표현한 메시지를 넣을 수 있습니다.",
                    "예를 들어 ‘나는 잘 지내고 있어. 너무 걱정하지 마. 언제나 곁에서 함께할게. 사랑해.’처럼 짧고 따뜻한 메시지를 사용할 수 있으며, 원하는 경우 영상 분위기에 맞는 AI 음성 메시지로 표현하는 방법도 있습니다."
                ]
            },
            {
                id: "process",
                title: "제작은 어떤 순서로 진행될까요?",
                paragraphs: [
                    "FourFeetz의 현재 제작 과정은 상담, 사진 및 자료 전달, 스토리 구성과 제작 확정, AI 영상 제작, 워터마크 시안 확인, 수정과 최종 확인, 잔금 결제, 워터마크 없는 고화질 원본 전달 순서로 진행됩니다."
                ],
                steps: [
                    "상담",
                    "사진 및 자료 전달",
                    "스토리 구성",
                    "제작 확정",
                    "AI 영상 제작",
                    "워터마크 시안 확인",
                    "수정 및 최종 확인",
                    "잔금 결제 후 고화질 원본 전달"
                ]
            },
            {
                id: "limitations",
                title: "AI 추모영상에서 알아둘 점",
                paragraphs: [
                    "AI 영상은 사진 속 반려동물을 그대로 촬영한 실제 영상으로 복원하는 기술은 아닙니다. 제공된 사진의 특징을 참고해 새로운 영상 장면을 생성하므로 얼굴이나 털의 형태, 움직임과 액세서리에 미세한 차이가 발생할 수 있습니다.",
                    "따라서 선명하고 다양한 사진을 준비하고 제작 전에 꼭 표현하고 싶은 특징을 알려주는 것이 좋습니다."
                ]
            },
            {
                id: "memories",
                title: "소중한 사진을 다시 하나의 이야기로",
                paragraphs: [
                    "사진 한 장에는 그날의 표정만 남아 있지만, 그 사진에 담긴 이야기는 보호자가 가장 잘 알고 있습니다. FourFeetz는 사진과 이야기를 바탕으로 강아지 추모영상, 고양이 추모영상 등 반려동물 맞춤 메모리얼 영상을 제작합니다.",
                    "아이와의 추억을 조금 더 특별한 방법으로 간직하고 싶다면 반려동물 추모영상 제작 서비스를 확인해보세요. 사진으로 남은 순간을 다시 하나의 이야기로 만들어보세요.",
                    "반려동물 추모영상의 의미와 무지개다리 이야기가 궁금하다면 ‘강아지 추모영상이란? 무지개다리를 건넌 반려동물을 기억하는 방법’도 함께 확인해보세요."
                ],
                links: [
                    {
                        text: "반려동물 추모영상 제작 서비스",
                        href: serviceHref
                    },
                    {
                        text: "강아지 추모영상이란? 무지개다리를 건넌 반려동물을 기억하는 방법",
                        href: "/ko/insights/dog-memorial-video-rainbow-bridge"
                    }
                ]
            }
        ],
        faqs: [
            {
                question: "사진은 몇 장을 준비해야 하나요?",
                answer: "기본 상담은 선명한 사진 1~3장으로 시작할 수 있습니다. 장면과 구성에 따라 여러 방향의 추가 사진이 도움이 될 수 있습니다."
            },
            {
                question: "여러 반려동물을 한 영상에 담을 수 있나요?",
                answer: "가능합니다. 각 아이의 사진을 따로 준비하고 크기 차이, 관계와 원하는 장면을 알려주면 제작 방향을 정하는 데 도움이 됩니다."
            }
        ],
        related: [
            {
                label: "제작 예시",
                title: "실제 반려동물 추모영상 제작 예시 보기",
                href: "/ko/shorts/heavenly-steps-together"
            },
            {
                label: "관련 가이드",
                title: "강아지 추모영상이란? 무지개다리를 건넌 반려동물을 기억하는 방법",
                href: "/ko/insights/dog-memorial-video-rainbow-bridge"
            },
            {
                label: "제작 서비스",
                title: "FourFeetz 반려동물 추모영상 제작",
                href: serviceHref
            }
        ]
    }
};
function getKoreanMemorialInsight(slug) {
    return koreanMemorialInsights[slug];
}
function isKoreanMemorialInsightSlug(slug) {
    return koreanMemorialInsightSlugs.includes(slug);
}
function createKoreanMemorialInsightMetadata(slug) {
    const article = getKoreanMemorialInsight(slug);
    const path = `/ko/insights/${slug}`;
    const title = `${article.title} | FourFeetz`;
    return {
        title: {
            absolute: title
        },
        description: article.description,
        keywords: article.keywords,
        alternates: {
            canonical: path
        },
        openGraph: {
            type: "article",
            siteName: "FourFeetz Studios",
            title,
            description: article.description,
            url: path,
            locale: "ko_KR",
            publishedTime: article.published,
            modifiedTime: article.updated,
            images: [
                {
                    url: article.hero,
                    alt: article.heroAlt
                }
            ]
        },
        twitter: {
            card: "summary_large_image",
            title,
            description: article.description,
            images: [
                article.hero
            ]
        }
    };
}
}),
"[project]/lib/koreanResourcePreviews.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "koreanResourcePreviews",
    ()=>koreanResourcePreviews
]);
const koreanResourcePreviews = {
    "character-consistency-prompt-pack": [
        "눈으로 확인할 외형 기준",
        "기준 이미지의 시점 계획",
        "표정과 의상 확인",
        "캐릭터 외형 변화 검토 지점"
    ],
    "image-to-video-prompt-framework": [
        "피사체 움직임 작성란",
        "카메라 방향 작성란",
        "환경 움직임 작성란",
        "연속성과 원치 않는 움직임 확인"
    ],
    "ai-short-film-workflow": [
        "이야기 개요와 감정의 흐름",
        "샷 목록과 기준 이미지 보드",
        "이미지·움직임 승인 단계",
        "사운드·편집·납품 체크리스트"
    ],
    "storyboard-planning-template": [
        "네 장면 스토리보드 구성",
        "샷 크기와 렌즈 작성란",
        "캐릭터와 카메라 방향",
        "사운드·길이·전환 메모"
    ],
    "character-production-checklist": [
        "캐릭터 외형과 비율 검토",
        "의상과 소품의 연속성",
        "움직임과 표정 확인",
        "음성·사운드·출력 검토"
    ],
    "ai-music-prompt-starter-pack": [
        "장면의 역할과 감정 강도",
        "템포와 악기 구성 작성란",
        "곡 구성과 환경음 여백",
        "권리와 납품 조건 검토"
    ],
    "vertical-video-reframing-guide": [
        "플랫폼별 출력 규격",
        "피사체를 보호하는 구도 가이드",
        "AI 재구성과 수동 편집 순서",
        "자막과 화면 UI의 안전 영역"
    ],
    "production-notes-template": [
        "장면 목적과 공개 참고 링크",
        "도구와 모델 정보",
        "카메라·사운드·연속성 메모",
        "관찰한 문제·판단·다음 행동 작성란"
    ]
};
}),
"[project]/lib/koreanServiceStyles.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "koreanPageTypographyClass",
    ()=>koreanPageTypographyClass
]);
const koreanPageTypographyClass = "[&_h1]:text-[2rem] [&_h1]:leading-[1.12] [&_h1]:tracking-tight md:[&_h1]:text-[2.5rem] lg:[&_h1]:text-5xl [&_h2]:text-[1.75rem] [&_h2]:leading-[1.15] [&_h2]:tracking-tight md:[&_h2]:text-[2.125rem] lg:[&_h2]:text-[2.5rem] [&_h3]:text-xl [&_h3]:leading-tight md:[&_h3]:text-2xl";
}),
"[project]/lib/magicLightInsight.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "magicLightInsight",
    ()=>magicLightInsight
]);
const magicLightInsight = {
    slug: "magiclight-seedance-2-real-production-test",
    title: "MagicLight, Seedance & Google Flow: A Real Production Test with HARU",
    shortTitle: "MagicLight vs Google Flow Test",
    description: "We tested MagicLight, Magic Claw, Seedance 2.0 Fast, and Veo 3.1 Lite while producing HARU Relax Moments EP.03. Here is what changed when the same scene moved between tools.",
    eyebrow: "Independent FourFeetz Production Test",
    hero: "/images/insights/haru-relax-tv-ep03-first-shot.png",
    published: "2026-07-22",
    updated: "2026-07-23",
    readTime: "9 min read",
    verdict: "MagicLight is an interesting all-in-one environment, but Seedance 2.0 Fast looked too animated for this quiet scene. When Veo 3.1 Lite was tested in both MagicLight and Google Flow, the visual results were close; Flow won the production decision because its extension workflow fit our continuity process and final sleeping loop more reliably.",
    category: "AI Video Workflow",
    tags: [
        "MAGICLIGHT",
        "SEEDANCE 2.0",
        "AI VIDEO",
        "WORKFLOW",
        "HARU",
        "CHARACTER CONSISTENCY"
    ],
    keywords: [
        "MagicLight review",
        "Seedance 2.0 test",
        "Seedance 2.0 Fast",
        "AI animal animation",
        "HARU",
        "character consistency",
        "Magic Claw",
        "Google Flow"
    ],
    tools: [
        "MagicLight",
        "Magic Claw",
        "Seedance 2.0 Fast",
        "Google Flow",
        "CapCut"
    ],
    characters: [
        "HARU"
    ],
    sections: [
        {
            id: "production-goal",
            title: "The Production Goal",
            paragraphs: [
                "This was not a generic benchmark. We used a real FourFeetz production target from FourFeetz Relax Moments EP.03: a very young HARU resting on a cream rug in front of a fireplace on a snowy winter evening.",
                "The scene needed a fixed camera, no dialogue, no narration, no music, and no large body movement. That simplicity made it a useful test of motion realism and character consistency because the model could not hide weak resting behavior behind action or editing."
            ],
            steps: [
                "HARU quietly watches the fire.",
                "He becomes sleepy and lowers his head.",
                "He closes his eyes and remains asleep with subtle breathing."
            ],
            images: [
                {
                    src: "/images/insights/magiclight-seedance-haru-first-shot.png",
                    alt: "HARU lying on a cream rug beside a fireplace on a snowy winter evening",
                    caption: "The approved First Shot used as the visual reference for the real production test.",
                    aspect: "video",
                    position: "50% 50%"
                }
            ]
        },
        {
            id: "magiclight-modes",
            title: "What We Tested Inside MagicLight",
            paragraphs: [
                "MagicLight combines several production experiences. They may look similar on the dashboard, but they are designed for different content. The automatic Story Video workflow was not a good match because our relaxation film needed no voice or narration. Short Drama Video was further from the target because it is built around dialogue, lip sync, and active scene changes.",
                "Seedance 2.0 Video was the most relevant option for our image-to-video test. Magic Claw appeared more useful as a wider planning, automation, and channel-management environment than as the motion model itself."
            ],
            table: {
                title: "MagicLight feature fit for FourFeetz Relax Moments",
                headers: [
                    "Feature",
                    "What we found",
                    "Fit for Relax Moments"
                ],
                rows: [
                    [
                        "Story Video",
                        "Built around narration-led automatic storytelling",
                        "Low"
                    ],
                    [
                        "Short Drama Video",
                        "Designed for dialogue, characters, lip sync, and scene changes",
                        "Low"
                    ],
                    [
                        "Seedance 2.0 Video",
                        "Better suited to energetic, expressive, or stylized motion",
                        "Medium for Shorts; low for Relax TV"
                    ],
                    [
                        "Magic Claw",
                        "Content planning, series management, channel connection, and automation",
                        "Potentially useful later"
                    ]
                ]
            },
            images: [
                {
                    src: "/images/insights/magiclight-seedance-video-mode.png",
                    alt: "MagicLight Seedance 2.0 Video creation interface",
                    caption: "MagicLight's Seedance 2.0 Video mode emphasizes animated story creation.",
                    fit: "contain",
                    aspect: "standard"
                },
                {
                    src: "/images/insights/magiclight-short-drama-mode.png",
                    alt: "MagicLight Short Drama Video interface",
                    caption: "Short Drama Video is structured around dialogue and character-driven scenes.",
                    fit: "contain",
                    aspect: "standard"
                }
            ]
        },
        {
            id: "first-shot-vs-motion",
            title: "The First Shot Worked Better Than the Motion",
            paragraphs: [
                "Our source image had the qualities we wanted: a very young HARU, warm firelight, a fixed 16:9 composition, visible snow, and enough negative space to support a long, calm shot. The first generation preserved much of that visual quality. The problem appeared when the image began to move.",
                "The second attempt added more activity to make the scene feel less empty. It created a clearer performance, but the movement moved even further away from a real puppy. Both original tests are embedded below so the motion can be judged independently from the still frames."
            ],
            videos: [
                {
                    src: "/videos/insights/haru-seedance-test-01.mp4",
                    poster: "/images/insights/haru-seedance-test-01-frame.jpg",
                    title: "Play the first HARU Seedance 2.0 Fast motion test",
                    caption: "Test 01 — the first 8-second HARU Seedance 2.0 Fast result."
                },
                {
                    src: "/videos/insights/haru-seedance-test-02.mp4",
                    poster: "/images/insights/haru-seedance-test-02-frame.jpg",
                    title: "Play the second HARU Seedance 2.0 Fast motion test",
                    caption: "Test 02 — the second 9-second attempt with a more visible performance."
                }
            ],
            images: [
                {
                    src: "/images/insights/haru-seedance-motion-comparison.jpg",
                    alt: "Side-by-side frames from two HARU Seedance motion tests",
                    caption: "Two frames from the Seedance tests show the shift from a realistic still image toward animation-like movement.",
                    fit: "contain",
                    aspect: "landscape"
                }
            ]
        },
        {
            id: "animated-motion",
            title: "Why the Movement Felt Animated",
            paragraphs: [
                "The results were technically smooth, but realism depends on more than smoothness. A lively animation can be attractive, yet a quiet relaxation scene becomes less believable when every movement looks intentionally performed."
            ],
            bullets: [
                "HARU's head and eye motion was too clean and evenly timed.",
                "The mouth movement felt expressive in a human-like way.",
                "The front paws and body shape changed slightly during movement.",
                "The camera push-in created a commercial-animation feeling.",
                "The irregular micro-movements of a real sleepy puppy were missing."
            ],
            note: "This is a fit decision, not a claim that Seedance 2.0 is a bad model. Its visual language simply did not match the documentary restraint required by this particular film."
        },
        {
            id: "same-model-two-platforms",
            title: "The Same Veo 3.1 Lite Model in Two Platforms",
            paragraphs: [
                "We also generated the same eight-second HARU action with Veo 3.1 Lite through both Google Flow and MagicLight. The files matched in the fundamentals: 1280×720 resolution, 24 frames per second, an eight-second duration, and native stereo audio.",
                "The frame sequences were much closer than the earlier Seedance test. Both versions preserved the fireplace composition, produced a clear yawn, and moved HARU toward the teddy bear. That suggests the underlying model mattered more than the surrounding interface for the first generation.",
                "We did not treat small bitrate or loudness differences as proof that one platform has a better model. A single generation can vary with seed and encoding. The useful distinction appeared later in the workflow: FourFeetz already had a reliable First Shot and Extend process in Flow, so it was easier to protect the final sleeping position and build a repeatable loop."
            ],
            table: {
                title: "Veo 3.1 Lite export check",
                headers: [
                    "Check",
                    "Google Flow",
                    "MagicLight"
                ],
                rows: [
                    [
                        "Duration and frame rate",
                        "8 seconds · 24 fps",
                        "8 seconds · 24 fps"
                    ],
                    [
                        "Resolution",
                        "1280 × 720",
                        "1280 × 720"
                    ],
                    [
                        "Motion result",
                        "Natural yawn and sleep transition",
                        "Very similar yawn and sleep transition"
                    ],
                    [
                        "Measured audio",
                        "Quieter export in this test",
                        "About 3 LU louder in this test"
                    ],
                    [
                        "Production fit",
                        "Established First Shot and Extend workflow",
                        "Useful generation access, but less familiar continuity workflow"
                    ]
                ]
            },
            images: [
                {
                    src: "/images/insights/flow-vs-magiclight-veo31-comparison.jpg",
                    alt: "Frame sequence comparison of Veo 3.1 Lite generated in Google Flow and MagicLight",
                    caption: "Contact sheets from the same HARU action generated with Veo 3.1 Lite in Google Flow and MagicLight. The visual sequences were close; workflow fit became the deciding factor.",
                    fit: "contain",
                    aspect: "landscape"
                }
            ],
            note: "This comparison records one real production test, not a universal benchmark. Model access, encoding, pricing, credits, and platform features can change."
        },
        {
            id: "behavioral-consistency",
            title: "Character Consistency Is Not Only About Appearance",
            paragraphs: [
                "It is easy to evaluate consistency by checking fur color, ear tips, collar, or face shape. Our test reinforced a broader lesson: a character can remain visually recognizable while feeling like a different character in motion.",
                "The First Shot solved the appearance problem. The generated motion did not fully preserve HARU's behavior language. For a quiet character film, timing and restraint are as important as the face."
            ],
            bullets: [
                "Age and young-puppy body proportions.",
                "Weight and timing of head movement.",
                "Natural breathing and resting behavior.",
                "Restraint in facial expression.",
                "Camera language appropriate for a quiet scene."
            ]
        },
        {
            id: "magic-claw-permissions",
            title: "Magic Claw and YouTube Connection",
            paragraphs: [
                "Magic Claw appears to be more than a generation model. It combines creation, series planning, project management, scheduled tasks, channel connection, and performance analysis.",
                "When connecting YouTube, we were shown permissions that could include viewing the account and analytics as well as managing or deleting content and comments. For this production test, we decided that a channel connection was unnecessary.",
                "Our rule is simple: connect only the permissions required for the task. Testing video generation does not require upload, edit, or delete access to the official FourFeetz channel."
            ],
            images: [
                {
                    src: "/images/insights/magic-claw-interface.png",
                    alt: "Magic Claw content creation and channel management dashboard",
                    caption: "Magic Claw presents creation and channel-management tools in one workspace.",
                    fit: "contain",
                    aspect: "standard"
                },
                {
                    src: "/images/insights/magic-claw-youtube-permissions.png",
                    alt: "YouTube account permissions requested during Magic Claw connection",
                    caption: "The YouTube connection screen should be reviewed carefully before granting channel permissions.",
                    fit: "contain",
                    aspect: "standard"
                }
            ]
        },
        {
            id: "pricing-unlimited",
            title: "Pricing and the Meaning of ‘Unlimited’",
            paragraphs: [
                "MagicLight's plans combine monthly credits, access to multiple models, and unlimited use of selected features or models. ‘Unlimited’ should not be read as unlimited access to every new video model.",
                "The exact model list and credit cost can change. For FourFeetz, an annual plan only makes sense after the model proves it can produce usable HARU scenes consistently. High generation volume is not valuable when most outputs cannot enter the final film."
            ],
            steps: [
                "Check whether the exact model name is listed as unlimited.",
                "Check whether the generation button displays a credit charge.",
                "Review queue, speed, resolution, and commercial-use limitations."
            ],
            images: [
                {
                    src: "/images/insights/magiclight-pricing-plans.png",
                    alt: "MagicLight pricing plans displayed during the July 2026 test",
                    caption: "MagicLight plan comparison shown during our July 2026 test. Plans, credits, and model availability may change.",
                    fit: "contain",
                    aspect: "standard"
                }
            ]
        },
        {
            id: "production-decision",
            title: "Final Production Decision",
            paragraphs: [
                "For HARU Relax Moments EP.03, we returned to the workflow that has been more reliable for restrained, realistic motion. Seedance 2.0 may still be worth testing for a playful HARU adventure, a stylized character Short, or a scene where expressive motion matters more than documentary realism.",
                "The finished four-minute film used Google Flow for the opening action and sleeping extension, then CapCut for the repeated resting section, window-only snowfall, original music, fireplace ambience, and final delivery."
            ],
            steps: [
                "Build and approve a cinematic First Shot.",
                "Generate one small action at a time in Google Flow.",
                "Keep the camera fixed and avoid large pose changes.",
                "Extend the sleeping section after the action is complete.",
                "Assemble the final duration and natural fireplace ambience in CapCut."
            ],
            visual: "pipeline",
            videos: [
                {
                    src: "/videos/films/haru-relax-moments-ep03/snowy-fireplace-nap.mp4",
                    poster: "/images/works/haru-relax-moments-ep03/first-shot.webp",
                    title: "Play HARU Snowy Hearth Nap",
                    caption: "The completed FourFeetz Relax Moments EP.03 film created after the production comparison."
                }
            ]
        },
        {
            id: "practical-lessons",
            title: "Practical Lessons from the Test",
            paragraphs: [
                "A useful model test should answer a production question rather than reward the most impressive demo. These are the checks we will carry into future FourFeetz evaluations."
            ],
            bullets: [
                "Test a model with a real production scene, not only a demo prompt.",
                "Separate image quality from motion quality.",
                "Use a fixed, approved First Shot to expose motion drift clearly.",
                "Judge character consistency through behavior as well as appearance.",
                "Do not buy an annual plan until the usable-output rate is known.",
                "Review social-channel permissions before connecting an official account."
            ],
            note: "This article documents an independent FourFeetz production test and is not a sponsored endorsement. Interfaces, pricing, credits, and model availability may change after the publication date."
        }
    ],
    faqs: [
        {
            question: "Is Seedance 2.0 suitable for realistic animal videos?",
            answer: "It can create visually polished results, but our quiet HARU scene produced motion that felt more animated than documentary-realistic. Suitability depends on the intended style and amount of movement."
        },
        {
            question: "Did MagicLight keep HARU consistent?",
            answer: "The reference image and key visual features remained recognizable. The larger issue was behavioral consistency: timing, facial expression, body deformation, and camera movement changed how HARU felt on screen."
        },
        {
            question: "Will FourFeetz use Seedance 2.0 again?",
            answer: "Yes, for the right project. It may be more useful for expressive Shorts or stylized adventures than for long, still relaxation scenes."
        },
        {
            question: "Which tool was used for HARU Relax Moments EP.03?",
            answer: "Google Flow was the primary generation tool. CapCut handled loop assembly, window-only snowfall, music, fireplace ambience, and final delivery."
        }
    ],
    related: [
        {
            label: "Related Film",
            title: "HARU — Snowy Hearth Nap",
            href: "/works/haru-snowy-hearth-nap"
        },
        {
            label: "Related Short",
            title: "Morning with HARU",
            href: "/shorts/morning-with-haru"
        },
        {
            label: "Related Short",
            title: "Watching the Sunset",
            href: "/shorts/watching-the-sunset"
        },
        {
            label: "Tools",
            title: "FourFeetz Production Tools",
            href: "/tools"
        },
        {
            label: "Related Insight",
            title: "Google Flow Complete Guide",
            href: "/insights/google-flow-complete-guide"
        },
        {
            label: "Related Insight",
            title: "A Repeatable AI Video Workflow",
            href: "/insights/repeatable-ai-video-workflow"
        }
    ]
};
}),
"[project]/lib/music.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getMusicTrack",
    ()=>getMusicTrack,
    "musicTracks",
    ()=>musicTracks
]);
const haruCover = "/images/music/tracks/haru-theme.png";
const musicTracks = [
    {
        slug: "fading-into-silence",
        title: "Fading into Silence",
        artist: "FourFeetz Studios",
        category: "Original Soundtrack",
        duration: "0:54",
        schemaDuration: "PT54.3735S",
        description: "A warm and peaceful piano soundtrack created for the cat memorial video Until We Meet Again, holding space for remembrance, comfort, and the hope of meeting again.",
        audio: "/audio/music/fading-into-silence.mp3",
        character: "Cat Memorial",
        featured: false,
        badge: "ORIGINAL SOUNDTRACK",
        status: "Released",
        cover: "/images/shorts/cat-memorial/cat-in-pink-flower-field.png",
        mood: "Warm, peaceful, comforting, and quietly hopeful",
        koreanMood: "따뜻하고 평화로우며 위로와 조용한 희망을 전하는 분위기",
        production: "A gentle piano soundtrack created for the cat memorial video Until We Meet Again. The arrangement leaves room for the images and memories to remain at the center.",
        koreanProduction: "고양이 추모영상 ‘다시 만날 그날까지’를 위해 제작한 잔잔한 피아노 사운드트랙입니다. 음악이 앞서기보다 사랑했던 반려동물의 모습과 기억이 중심에 남도록 구성했습니다.",
        instruments: [
            "Piano"
        ],
        usage: [
            "Cat memorial video",
            "Gentle remembrance",
            "Comforting pet-video scenes"
        ],
        koreanUsage: [
            "고양이 추모영상",
            "반려동물과의 따뜻한 추억",
            "위로가 필요한 메모리얼 장면"
        ],
        publishedAt: "2026-11-03",
        updatedAt: "2026-11-03",
        publishStatus: "published",
        koreanOnly: true
    },
    {
        slug: "lingering-piano-notes",
        title: "Lingering Piano Notes",
        koreanTitle: "남겨진 피아노 선율",
        artist: "FourFeetz Studios",
        category: "Original Soundtrack",
        duration: "0:55",
        schemaDuration: "PT55S",
        description: "A quiet piano piece for the FourFeetz pet memorial short, leaving space for a gentle visual memory to unfold.",
        audio: "/audio/music/lingering-piano-notes.mp3",
        character: "Pet Memorial",
        featured: false,
        badge: "ORIGINAL SOUNDTRACK",
        status: "Released",
        cover: "/images/services/pet-memorial-heavenly-steps-cover.jpg",
        mood: "Warm, reflective, gentle, and quietly hopeful",
        koreanMood: "따뜻하고 차분하며 조용히 희망적인 분위기",
        production: "A supplied piano recording paired with the heavenly-steps memorial short. It stays understated so the visual memory and the two dogs remain at the center.",
        koreanProduction: "천국의 계단을 오르는 두 강아지 추모 쇼츠와 함께 제공된 피아노 음원입니다. 음악이 앞서기보다 두 아이와 장면의 기억이 중심에 남도록 차분하게 사용합니다.",
        instruments: [
            "Piano"
        ],
        usage: [
            "Pet memorial short",
            "Gentle remembrance",
            "Reflective pet-video scenes"
        ],
        koreanUsage: [
            "반려동물 추모 쇼츠",
            "따뜻한 추억의 기록",
            "차분한 반려동물 영상 장면"
        ],
        publishedAt: "2026-10-20",
        updatedAt: "2026-10-20",
        publishStatus: "published"
    },
    {
        slug: "moonlit-lake-part-1",
        title: "Moonlit Lake — Part 1",
        koreanTitle: "달빛 호수 — 파트 1",
        artist: "FourFeetz Studios",
        category: "Original Soundtrack",
        duration: "3:04",
        schemaDuration: "PT3M4.08S",
        description: "The first of two Moonlit Lake tracks used in the FourFeetz Relax Moments Episode 5 film. Listen to this recording separately or alongside the finished film.",
        audio: "/audio/music/moonlit-lake-part-1.mp3",
        character: "Puppy & Kitten",
        featured: false,
        badge: "ORIGINAL SOUNDTRACK",
        status: "Released",
        cover: "/images/works/moonlit-lake-puppy-kitten/cover.png",
        mood: "Quiet lakeside evening and warm firelight",
        koreanMood: "달빛 아래 호숫가와 따뜻한 모닥불의 분위기",
        production: "One of the two supplied music recordings used in the completed Moonlit Lake film. The original audio is available here as a separate track.",
        koreanProduction: "완성된 달빛 호수 영상에 사용된 두 음악 파일 중 첫 번째 곡입니다. 원본 음악을 별도 트랙으로 감상할 수 있습니다.",
        usage: [
            "Moonlit Lake film",
            "FourFeetz Relax Moments · Episode 5"
        ],
        koreanUsage: [
            "달빛 호수 영상",
            "FourFeetz Relax Moments · 에피소드 5"
        ],
        publishedAt: "2026-09-17",
        updatedAt: "2026-09-17",
        publishStatus: "published"
    },
    {
        slug: "moonlit-lake-part-2",
        title: "Moonlit Lake — Part 2",
        koreanTitle: "달빛 호수 — 파트 2",
        artist: "FourFeetz Studios",
        category: "Original Soundtrack",
        duration: "3:24",
        schemaDuration: "PT3M23.64S",
        description: "The second of two Moonlit Lake tracks used in the FourFeetz Relax Moments Episode 5 film. Listen to this recording separately or alongside the finished film.",
        audio: "/audio/music/moonlit-lake-part-2.mp3",
        character: "Puppy & Kitten",
        featured: false,
        badge: "ORIGINAL SOUNDTRACK",
        status: "Released",
        cover: "/images/works/moonlit-lake-puppy-kitten/cover.png",
        mood: "Quiet lakeside evening and warm firelight",
        koreanMood: "달빛 아래 호숫가와 따뜻한 모닥불의 분위기",
        production: "One of the two supplied music recordings used in the completed Moonlit Lake film. The original audio is available here as a separate track.",
        koreanProduction: "완성된 달빛 호수 영상에 사용된 두 음악 파일 중 두 번째 곡입니다. 원본 음악을 별도 트랙으로 감상할 수 있습니다.",
        usage: [
            "Moonlit Lake film",
            "FourFeetz Relax Moments · Episode 5"
        ],
        koreanUsage: [
            "달빛 호수 영상",
            "FourFeetz Relax Moments · 에피소드 5"
        ],
        publishedAt: "2026-09-17",
        updatedAt: "2026-09-17",
        publishStatus: "published"
    },
    {
        slug: "calming-fireplace-rain-for-dogs",
        title: "Calming Fireplace & Rain for Dogs",
        koreanTitle: "강아지를 위한 편안한 벽난로와 빗소리",
        artist: "FourFeetz Studios",
        category: "Original Soundtrack",
        duration: "5:12",
        schemaDuration: "PT5M11.904S",
        description: "A gentle calming track shaped for dogs, pets, sleep and quiet rest, with a warm fireplace mood and space for the soft rhythm of rain.",
        audio: "/audio/music/calming-fireplace-rain-for-dogs.mp3",
        character: "Puppy & Kitten",
        featured: false,
        badge: "ORIGINAL SOUNDTRACK",
        status: "Released",
        cover: "/images/works/calming-fireplace-rain-puppy-kitten/puppy-kitten-fireplace-rain-poster.jpg",
        mood: "Relaxing, calming, sleepy, softly rainy, and warmly lit",
        koreanMood: "편안하고 차분하며 졸음을 부르는 빗속의 따뜻한 분위기",
        production: "The track keeps an unhurried, unobtrusive atmosphere so the rain, warm firelight and sleeping pets remain the focus rather than competing with the music.",
        koreanProduction: "음악이 앞서지 않는 느리고 고른 분위기를 유지해 비와 따뜻한 불빛, 잠든 반려동물이 중심에 남도록 구성했습니다.",
        usage: [
            "Calming rest for dogs and pets",
            "Sleep and quiet-time listening",
            "Rainy-day relaxation",
            "FourFeetz Relax Moments"
        ],
        koreanUsage: [
            "강아지와 반려동물의 편안한 휴식",
            "수면과 조용한 시간",
            "비 오는 날의 휴식",
            "FourFeetz Relax Moments"
        ],
        insight: {
            title: "Read the Production Story",
            href: "/insights/calming-dog-music-puppy-kitten-fireplace-rain"
        },
        publishedAt: "2026-08-11",
        updatedAt: "2026-08-11",
        publishStatus: "published"
    },
    {
        slug: "rainy-window-with-haru-luna",
        title: "Rainy Window with HARU & LUNA",
        artist: "FourFeetz Studios",
        category: "Original Soundtrack",
        duration: "3:04",
        description: "A warm, piano-led original piece created for HARU and LUNA as they rest quietly beside a rain-streaked window.",
        audio: "/audio/music/rainy-window-with-haru-luna.mp3",
        character: "HARU & LUNA",
        featured: false,
        badge: "ORIGINAL SOUNDTRACK",
        status: "Released",
        cover: "/images/insights/haru-luna-rainy-window-01-opening.webp",
        mood: "Warm, restful, intimate, and softly rainy",
        production: "The piano-led arrangement leaves space for the rain and the pets' small movements, supporting the short without overpowering its quiet evening pace.",
        instruments: [
            "Warm piano",
            "Soft ambient textures",
            "Gentle accompaniment"
        ],
        usage: [
            "HARU and LUNA rainy-window short",
            "Quiet evening scenes",
            "Pet relaxation moments",
            "Reflective listening"
        ],
        insight: {
            title: "Read the Production Story",
            href: "/insights/haru-luna-rainy-window-ai-pet-video"
        },
        publishedAt: "2026-08-06",
        updatedAt: "2026-08-06",
        publishStatus: "published"
    },
    {
        slug: "ruru-theme",
        title: "RURU Theme",
        artist: "FourFeetz Studios",
        category: "Official Soundtrack",
        duration: "2:59",
        description: "A playful and whimsical theme inspired by RURU’s curious and shy personality.",
        audio: "/audio/music/ruru-theme.mp3",
        character: "RURU",
        featured: false,
        badge: "OFFICIAL THEME",
        status: "Released",
        cover: "/images/music/tracks/ruru-theme.png",
        mood: "Playful, whimsical, curious, and gently shy",
        production: "Light, playful movement and a softly whimsical atmosphere follow RURU as his curiosity slowly overcomes his shyness.",
        instruments: [
            "Playful woodwinds",
            "Light pizzicato strings",
            "Gentle percussion",
            "Warm whimsical textures"
        ],
        usage: [
            "RURU character theme",
            "RURU Shorts EP.01",
            "Curious woodland scenes",
            "Playful FourFeetz moments"
        ],
        publishedAt: "2026-07-27",
        updatedAt: "2026-07-27",
        publishStatus: "published"
    },
    {
        slug: "hugo-and-haru-meadow",
        title: "Hugo and Haru Meadow",
        artist: "FourFeetz Studios",
        category: "Original Soundtrack",
        duration: "1:39",
        description: "The original soundtrack for HUGO Shorts EP.01, carrying HUGO's calm meadow rhythm and HARU's playful energy through a warm summer afternoon.",
        audio: "/audio/music/hugo-and-haru-meadow.mp3",
        character: "HUGO & HARU",
        featured: false,
        badge: "ORIGINAL SOUNDTRACK",
        status: "Released",
        cover: "/images/shorts/hugo/hugo-and-haru-meadow-cover.png",
        mood: "Sunlit, gentle, pastoral, and quietly playful",
        production: "The arrangement balances an unhurried pastoral pulse for HUGO with light movement for HARU, leaving enough space for the meadow atmosphere and the short's soft visual pacing.",
        instruments: [
            "Acoustic guitar",
            "Gentle piano",
            "Soft strings",
            "Light pastoral percussion"
        ],
        usage: [
            "HUGO Shorts EP.01",
            "HUGO and HARU friendship scenes",
            "Sunny meadow sequences",
            "Gentle vertical films"
        ],
        publishedAt: "2026-07-25",
        updatedAt: "2026-07-25",
        publishStatus: "published"
    },
    {
        slug: "snowy-hearth-nap",
        title: "Snowy Hearth Nap",
        artist: "FourFeetz Studios",
        category: "Original Soundtrack",
        duration: "4:05",
        description: "A gentle winter relaxation theme created for HARU's quiet nap beside the fireplace, with soft space for crackling logs, snowfall, and natural room ambience.",
        audio: "/audio/haru/snowy-hearth-nap.mp3",
        character: "HARU",
        featured: false,
        badge: "ORIGINAL SOUNDTRACK",
        status: "Released",
        cover: "/images/works/haru-relax-moments-ep03/first-shot.webp",
        mood: "Warm, sleepy, intimate, and peaceful",
        production: "The arrangement was kept slow and unobtrusive so the fireplace, HARU's yawn, and the stillness of the winter room remain part of the listening experience.",
        instruments: [
            "Felt piano",
            "Warm ambient pads",
            "Delicate celesta",
            "Subtle strings"
        ],
        usage: [
            "HARU — Snowy Hearth Nap",
            "FourFeetz Relax Moments",
            "Winter relaxation",
            "Quiet study and rest"
        ],
        publishedAt: "2026-07-23",
        updatedAt: "2026-07-23",
        publishStatus: "published"
    },
    {
        slug: "haru-main-theme",
        title: "HARU Main Theme",
        artist: "FourFeetz Studios",
        category: "Official Soundtrack",
        duration: "4:39",
        description: "The official main theme for HARU, created to express the warmth, curiosity, and quiet sense of adventure at the heart of HARU's journey.",
        audio: "/audio/haru/haru-main-theme.mp3",
        character: "HARU",
        featured: true,
        badge: "OFFICIAL THEME",
        status: "Released",
        cover: "/images/music/tracks/haru-main-theme.png",
        mood: "Warm, curious, and quietly adventurous",
        production: "The official theme was shaped around HARU's emotional identity, balancing a gentle sense of discovery with the warmth of finding a place to belong.",
        publishedAt: "2026-07-17",
        publishStatus: "published",
        prompt: "Warm cinematic character theme, gentle piano and acoustic textures, soft orchestral lift, curious and hopeful journey, quiet sense of adventure, instrumental.",
        instruments: [
            "Piano",
            "Acoustic textures",
            "Soft strings",
            "Cinematic ambience"
        ],
        usage: [
            "HARU character theme",
            "HARU — First Journey",
            "Character introductions",
            "Official FourFeetz releases"
        ]
    },
    {
        slug: "window-cat-paws",
        title: "Window Cat Paws",
        artist: "FourFeetz Studios",
        category: "Original Soundtrack",
        duration: "0:59",
        description: "The original soundtrack for LUNA Shorts EP.01, following LUNA's quiet watchfulness and the moment curiosity draws her beyond the window.",
        audio: "/audio/music/window-cat-paws.mp3",
        character: "LUNA",
        featured: false,
        badge: "ORIGINAL SOUNDTRACK",
        status: "Released",
        cover: "/images/shorts/luna/luna-shorts-ep01-cover.png",
        mood: "Quiet, observant, and gently curious",
        production: "Window Cat Paws supports the restrained pacing of LUNA Shorts EP.01, moving with her watchful pause and the story's final turn toward curiosity.",
        publishedAt: "2026-07-22",
        publishStatus: "published",
        usage: [
            "LUNA Shorts EP.01",
            "LUNA character moments",
            "Quiet window scenes",
            "Vertical short films"
        ]
    },
    {
        slug: "puppys-morning-adventure-1",
        title: "Puppy's Morning Adventure I",
        artist: "FourFeetz Studios",
        category: "Original Soundtrack",
        duration: "2:33",
        description: "A bright, gentle morning cue that follows HARU into the first curious moments of a new day.",
        audio: "/audio/haru/puppys-morning-adventure-1.mp3",
        character: "HARU",
        featured: false,
        badge: "ORIGINAL SOUNDTRACK",
        status: "Released",
        cover: haruCover,
        mood: "Bright, playful, and warmly curious",
        production: "A light cinematic arrangement built around HARU's gentle movement and alert curiosity.",
        prompt: "Warm playful puppy morning instrumental, light piano, acoustic guitar, soft percussion, curious cinematic movement, no vocals.",
        instruments: [
            "Light piano",
            "Acoustic guitar",
            "Soft percussion",
            "Warm strings"
        ],
        usage: [
            "Morning scenes",
            "Character exploration",
            "Gentle travel",
            "HARU background music"
        ]
    },
    {
        slug: "puppys-morning-adventure-2",
        title: "Puppy's Morning Adventure II",
        artist: "FourFeetz Studios",
        category: "Original Soundtrack",
        duration: "1:00",
        description: "A concise variation with playful forward motion for HARU's small discoveries and cheerful morning steps.",
        audio: "/audio/haru/puppys-morning-adventure-2.mp3",
        character: "HARU",
        featured: false,
        badge: "ORIGINAL SOUNDTRACK",
        status: "Released",
        cover: haruCover,
        mood: "Playful, lively, and optimistic",
        production: "A compact variation focused on a quick melodic hook and clean pacing for short character moments.",
        prompt: "Playful cinematic puppy cue, quick piano motif, acoustic rhythm, gentle bounce, optimistic morning, instrumental.",
        instruments: [
            "Piano",
            "Acoustic rhythm",
            "Light percussion",
            "Soft bass"
        ],
        usage: [
            "Short-form scenes",
            "Playful transitions",
            "Morning montage",
            "HARU background music"
        ]
    },
    {
        slug: "puppys-morning-adventure-3",
        title: "Puppy's Morning Adventure III",
        artist: "FourFeetz Studios",
        category: "Original Soundtrack",
        duration: "0:52",
        description: "A soft final morning variation that brings HARU's playful adventure to a warm, settled close.",
        audio: "/audio/haru/puppys-morning-adventure-3.mp3",
        character: "HARU",
        featured: false,
        badge: "ORIGINAL SOUNDTRACK",
        status: "Released",
        cover: haruCover,
        mood: "Gentle, content, and lightly playful",
        production: "The morning motif resolves through a softer arrangement and a compact cinematic ending.",
        prompt: "Gentle puppy morning finale, soft piano, acoustic guitar, delicate bells, warm resolution, instrumental.",
        instruments: [
            "Soft piano",
            "Acoustic guitar",
            "Delicate bells",
            "Warm pad"
        ],
        usage: [
            "Morning endings",
            "Quiet discoveries",
            "Short-form outro",
            "HARU background music"
        ]
    },
    {
        slug: "afternoon-window",
        title: "Afternoon Window",
        artist: "FourFeetz Studios",
        category: "Original Soundtrack",
        duration: "4:00",
        description: "A calm afternoon piece for quiet window light, restful interiors, and HARU's unhurried moments at home.",
        audio: "/audio/haru/afternoon-window.mp3",
        character: "HARU",
        featured: false,
        badge: "ORIGINAL SOUNDTRACK",
        status: "Released",
        cover: haruCover,
        mood: "Calm, sunlit, and reflective",
        production: "Generous space between phrases leaves room for natural ambience and slow visual pacing.",
        prompt: "Peaceful afternoon window instrumental, soft piano, warm room ambience, subtle acoustic texture, slow and reflective, no vocals.",
        instruments: [
            "Piano",
            "Ambient texture",
            "Soft strings",
            "Room tone"
        ],
        usage: [
            "Window scenes",
            "Restful interiors",
            "Long-form relaxation",
            "HARU background music"
        ]
    },
    {
        slug: "afternoon-window-guitar-version",
        title: "Afternoon Window (Guitar Version)",
        artist: "FourFeetz Studios",
        category: "Original Soundtrack",
        duration: "3:51",
        description: "A guitar-led variation of Afternoon Window with an intimate warmth for reflective scenes and gentle daylight.",
        audio: "/audio/haru/afternoon-window-guitar.mp3",
        character: "HARU",
        featured: false,
        badge: "ORIGINAL SOUNDTRACK",
        status: "Released",
        cover: haruCover,
        mood: "Intimate, tender, and contemplative",
        production: "This alternate version brings the acoustic guitar forward for a warmer and more personal balance.",
        prompt: "Intimate afternoon acoustic guitar instrumental, soft room ambience, gentle daylight, reflective and warm, no vocals.",
        instruments: [
            "Acoustic guitar",
            "Soft ambience",
            "Subtle strings",
            "Room tone"
        ],
        usage: [
            "Reflective scenes",
            "Quiet interiors",
            "Character close-ups",
            "HARU background music"
        ]
    },
    {
        slug: "porchlight-afternoon",
        title: "Porchlight Afternoon",
        artist: "FourFeetz Studios",
        category: "Original Soundtrack",
        duration: "1:00",
        description: "A warm porch-side cue for peaceful pauses, soft daylight, and the comfort of being close to home.",
        audio: "/audio/haru/porchlight-afternoon.mp3",
        character: "HARU",
        featured: false,
        badge: "ORIGINAL SOUNDTRACK",
        status: "Released",
        cover: haruCover,
        mood: "Warm, homely, and quietly hopeful",
        production: "A compact acoustic arrangement supports calm exterior scenes without overpowering natural sound.",
        prompt: "Warm porch afternoon instrumental, acoustic guitar, gentle piano, soft breeze ambience, homely cinematic mood, no vocals.",
        instruments: [
            "Acoustic guitar",
            "Gentle piano",
            "Soft percussion",
            "Ambient texture"
        ],
        usage: [
            "Porch scenes",
            "Homecoming moments",
            "Quiet transitions",
            "HARU background music"
        ]
    },
    {
        slug: "porchlight-afternoon-ambient-version",
        title: "Porchlight Afternoon (Ambient Version)",
        artist: "FourFeetz Studios",
        category: "Original Soundtrack",
        duration: "1:00",
        description: "An ambient variation with wider space and softer motion for meditative HARU scenes and peaceful transitions.",
        audio: "/audio/haru/porchlight-afternoon-ambient.mp3",
        character: "HARU",
        featured: false,
        badge: "ORIGINAL SOUNDTRACK",
        status: "Released",
        cover: haruCover,
        mood: "Airy, peaceful, and meditative",
        production: "The ambient version removes rhythmic emphasis and opens the mix for slow visuals and natural atmosphere.",
        prompt: "Airy porch ambience, soft cinematic pads, distant piano, gentle afternoon atmosphere, meditative, no vocals.",
        instruments: [
            "Ambient pads",
            "Distant piano",
            "Soft texture",
            "Natural atmosphere"
        ],
        usage: [
            "Meditative scenes",
            "Slow transitions",
            "Relaxation edits",
            "HARU background music"
        ]
    }
];
function getMusicTrack(slug) {
    return musicTracks.find((track)=>track.slug === slug);
}
}),
"[project]/lib/newProductionGuides.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createNewProductionGuideMetadata",
    ()=>createNewProductionGuideMetadata,
    "getNewProductionGuide",
    ()=>getNewProductionGuide,
    "isNewProductionGuideSlug",
    ()=>isNewProductionGuideSlug,
    "newProductionGuideSlugs",
    ()=>newProductionGuideSlugs,
    "newProductionGuides",
    ()=>newProductionGuides
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$experienceProductionGuides$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/experienceProductionGuides.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$studioWorkflowInsights$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/studioWorkflowInsights.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$recentProductionExperiences$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/recentProductionExperiences.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$localization$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/localization.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$petMemoryProductionExperiences$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/petMemoryProductionExperiences.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$protofaceWorkflowInsights$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/protofaceWorkflowInsights.ts [app-rsc] (ecmascript)");
;
;
;
;
;
;
const newProductionGuideSlugs = [
    "extend-ai-video-scenes-google-flow",
    "common-ai-video-generation-failures",
    "create-ai-shorts-9-16-from-start",
    "reduce-character-inconsistency-ai-video",
    "seamless-loops-relaxing-ai-videos",
    ...__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$experienceProductionGuides$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["experienceProductionGuideSlugs"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$studioWorkflowInsights$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["studioWorkflowInsightSlugs"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$recentProductionExperiences$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["recentProductionExperienceSlugs"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$petMemoryProductionExperiences$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["petMemoryProductionExperienceSlugs"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$protofaceWorkflowInsights$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["protofaceWorkflowInsightSlugs"]
];
const published = "2026-07-29";
const guideBasics = {
    eyebrow: "FourFeetz Production Guide",
    category: "Production Guide"
};
const koreanGuideBasics = {
    eyebrow: "FourFeetz 제작 가이드",
    category: "제작 가이드"
};
const guides = [
    {
        slug: "extend-ai-video-scenes-google-flow",
        hero: "/images/insights/production-guides/google-flow-scene-extension-wide.webp",
        heroAlt: {
            en: "LUNA and HARU resting in a warm sunlit reading room, composed as a 16:9 landscape scene",
            ko: "따뜻한 햇살이 드는 독서 공간에서 쉬는 LUNA와 HARU를 담은 16:9 가로 장면"
        },
        heroPosition: "50% 50%",
        tags: [
            "Google Flow",
            "Scene Extension",
            "Continuity",
            "AI Video"
        ],
        keywords: {
            en: [
                "extend AI video scenes",
                "Google Flow Extend",
                "AI video continuity",
                "First Shot"
            ],
            ko: [
                "AI 영상 장면 연장",
                "Google Flow Extend",
                "AI 영상 연결",
                "첫 장면"
            ]
        },
        tools: [
            "Google Flow"
        ],
        characters: [
            "LUNA",
            "HARU"
        ],
        en: {
            ...guideBasics,
            title: "How to Extend AI Video Scenes Naturally in Google Flow",
            shortTitle: "How to Extend AI Video Scenes Naturally in Google Flow",
            description: "A practical FourFeetz guide to planning a stable First Shot, connecting an Extend generation, and deciding when a separate shot with a dissolve is the cleaner edit.",
            readTime: "9 min read",
            verdict: "A natural extension starts before the Extend button is used. Give the first eight seconds one readable action, finish on a stable pose, and continue only the motion that the last frame can support.",
            sections: [
                {
                    id: "first-shot",
                    title: "Treat the First Shot as a Continuity Contract",
                    paragraphs: [
                        "In our production tests, the First Shot does more than establish a pretty opening. It defines the character’s visible proportions, screen position, lighting direction, background geometry and camera distance. Every extension has to inherit those facts, so an ambiguous opening frame creates extra decisions that the next generation may solve differently.",
                        "We begin with a public, approved character image or a frame from the actual sequence. We check the face, ears, paws, accessories and the direction of light before motion begins. This is a review method, not a private character prompt: the purpose is simply to identify what the audience must continue to recognize."
                    ],
                    note: "If the First Shot already hides an important feature or mixes several conflicting poses, extending it usually magnifies the uncertainty."
                },
                {
                    id: "one-action",
                    title: "What We Tested: One Action in the First Eight Seconds",
                    paragraphs: [
                        "A short generation becomes harder to extend when it contains walking, turning, looking back, picking up an object and changing expression all at once. We choose one primary action for the first eight seconds and allow only small supporting movement. The result is easier to read and leaves the final frame in a usable state.",
                        "One action does not mean a frozen shot. A character may breathe, blink or shift weight while completing the main movement. What matters is that the model and the editor share one destination. Excess action often produces a rushed ending, which gives Extend a distorted pose or an unfinished camera move to continue."
                    ],
                    steps: [
                        "Write the first shot as one observable action with a clear end state.",
                        "Keep background, weather and camera behavior subordinate to that action.",
                        "Review the final second at normal speed and frame by frame."
                    ]
                },
                {
                    id: "extend-connection",
                    title: "What Worked: Extend from a Stable Last Pose",
                    paragraphs: [
                        "The last pose is the handoff point. We prefer a moment when the character’s weight is balanced, the face is readable and no limb is crossing the edge of the frame. Extend can then continue a small movement rather than inventing a recovery from an awkward transition.",
                        "The next instruction describes continuation, not a new scene. We preserve the same camera position and environment unless change is essential to the story. At the join, we inspect silhouette, facial age, accessory position, shadow direction and camera speed. A smooth-looking motion is not accepted if identity changes during the handoff."
                    ],
                    bullets: [
                        "Hold the final posture long enough to provide a clean visual handoff.",
                        "Continue one action instead of introducing a second narrative beat immediately.",
                        "Reject extensions that hide a continuity error behind fast camera movement."
                    ]
                },
                {
                    id: "separate-scene",
                    title: "What Went Wrong: Asking Extend to Carry Too Much Change",
                    paragraphs: [
                        "Not every transition should be generated as one continuous shot. A major camera-angle change, a new location, a large time shift or an action that requires a different body position may be cleaner as a separately planned scene. Forcing Extend across those changes can make the character stretch, duplicate or return with a different face.",
                        "We create a new approved First Shot for the next scene and connect the two clips in the edit. A short dissolve can support a gentle passage of time or a relaxing mood, but it should not be used to conceal a severe identity mismatch. Hard cuts are often better when the story calls for a decisive change."
                    ],
                    table: {
                        title: "Choose the transition by what must change",
                        headers: [
                            "Situation",
                            "Preferred method",
                            "Reason"
                        ],
                        rows: [
                            [
                                "Same action and camera",
                                "Extend",
                                "The last frame contains enough continuity evidence"
                            ],
                            [
                                "New angle or location",
                                "Separate scene",
                                "A new First Shot can define the changed geometry"
                            ],
                            [
                                "Gentle time passage",
                                "Separate scene + short dissolve",
                                "The edit communicates the transition openly"
                            ]
                        ]
                    }
                },
                {
                    id: "review",
                    title: "Practical Takeaway: Review the Join Before Finishing",
                    paragraphs: [
                        "We watch the join three ways: at normal speed for rhythm, without sound for visual continuity, and frame by frame for identity drift. The review includes face shape, ears, paws, name tag or collar, lighting, background lines and camera direction. Small errors are easier to see before music, grading and captions are added.",
                        "If the join fails, we first decide whether the problem belongs to the First Shot, the last pose or the requested continuation. We regenerate the smallest failing part. This keeps the workflow understandable and avoids exposing or relying on a long proprietary prompt as a substitute for clear shot design."
                    ],
                    bullets: [
                        "Identity remains recognizable on both sides of the join.",
                        "The final pose of clip one can physically lead into clip two.",
                        "Light, camera direction and background do not jump without a story reason."
                    ]
                }
            ],
            faqs: [
                {
                    question: "Should every Google Flow scene be extended?",
                    answer: "No. Extend is most useful when the action, camera and environment genuinely continue. A new angle, place or time is often clearer as a separate shot."
                },
                {
                    question: "How much action should the first eight seconds contain?",
                    answer: "We usually plan one primary action with restrained secondary movement so the final frame remains readable and extendable."
                },
                {
                    question: "Can a dissolve fix a mismatched character?",
                    answer: "A dissolve can soften a valid scene transition, but it should not be used to hide a major change in face, age, proportions or accessories."
                }
            ]
        },
        ko: {
            ...koreanGuideBasics,
            title: "Google Flow에서 AI 영상 장면을 자연스럽게 연장하는 방법",
            shortTitle: "Google Flow에서 AI 영상 장면을 자연스럽게 연장하는 방법",
            description: "안정적인 First Shot부터 Extend 연결, 마지막 자세 유지, 별도 장면과 디졸브를 선택하는 기준까지 FourFeetz의 실제 제작 경험을 바탕으로 정리합니다.",
            readTime: "약 9분",
            verdict: "자연스러운 장면 연장은 Extend 버튼을 누르기 전부터 결정됩니다. 첫 8초에는 하나의 행동만 명확하게 보여주고, 마지막 자세를 안정적으로 유지한 뒤 그 프레임이 감당할 수 있는 움직임만 이어가는 것이 핵심입니다.",
            sections: [
                {
                    id: "first-shot",
                    title: "First Shot을 장면 연결의 기준으로 사용합니다",
                    paragraphs: [
                        "FourFeetz의 제작 테스트에서 First Shot은 단순히 보기 좋은 첫 화면이 아니었습니다. 캐릭터의 크기와 얼굴, 화면 속 위치, 조명 방향, 배경 구조와 카메라 거리를 정하는 기준이며, Extend 결과는 이 정보를 이어받아야 합니다.",
                        "움직임을 만들기 전에 실제 공개 영상의 프레임이나 승인된 공개 캐릭터 이미지를 확인합니다. 얼굴, 귀, 발, 이름표나 목걸이, 빛의 방향처럼 시청자가 계속 알아볼 요소를 먼저 정리하면 다음 장면에서 무엇이 달라졌는지 빠르게 판단할 수 있습니다."
                    ],
                    note: "First Shot에서 중요한 특징이 이미 가려져 있거나 서로 다른 자세 정보가 섞여 있으면, 장면을 연장할수록 불확실성이 커질 수 있습니다."
                },
                {
                    id: "one-action",
                    title: "실제로 테스트한 것: 첫 8초에 하나의 행동만 담기",
                    paragraphs: [
                        "걷기, 뒤돌아보기, 소품 들기, 표정 바꾸기와 카메라 이동을 짧은 시간 안에 모두 넣으면 마지막 프레임이 불안정해집니다. FourFeetz는 첫 8초에 하나의 주된 행동을 정하고 호흡, 눈 깜빡임, 작은 체중 이동 정도만 보조 움직임으로 둡니다.",
                        "행동이 단순하면 영상이 정적으로 보인다는 뜻은 아닙니다. 장면의 도착 지점이 분명해져야 마지막 자세가 급하게 무너지지 않고, Extend도 새로운 행동을 억지로 만들어내지 않은 채 자연스럽게 이어갈 수 있습니다."
                    ],
                    steps: [
                        "첫 장면을 눈으로 확인할 수 있는 하나의 행동과 끝 자세로 정리합니다.",
                        "배경, 날씨와 카메라 움직임은 주된 행동보다 강하지 않게 유지합니다.",
                        "마지막 1초를 정상 속도와 프레임 단위로 모두 확인합니다."
                    ]
                },
                {
                    id: "extend-connection",
                    title: "효과가 있었던 방법: 안정적인 마지막 자세에서 Extend 연결하기",
                    paragraphs: [
                        "첫 클립의 마지막 자세는 다음 클립으로 넘어가는 인계 지점입니다. 캐릭터의 중심이 잡혀 있고 얼굴이 보이며, 팔다리가 화면 가장자리에서 잘리지 않는 순간이 연결에 유리했습니다. 마지막 자세를 아주 짧게라도 유지하면 Extend가 어색한 동작을 복구하는 대신 작은 움직임을 이어갈 수 있습니다.",
                        "다음 장면의 지시는 새로운 장면을 만드는 설명이 아니라 현재 행동을 계속하는 설명으로 제한합니다. 연결부에서는 실루엣, 얼굴 나이, 소품 위치, 그림자 방향과 카메라 속도를 확인하며, 움직임만 부드럽고 캐릭터가 달라진 결과는 사용하지 않습니다."
                    ],
                    bullets: [
                        "다음 클립이 이어받을 수 있도록 마지막 자세를 잠시 유지합니다.",
                        "새로운 사건을 바로 추가하지 않고 하나의 행동을 계속합니다.",
                        "빠른 카메라 이동으로 가려진 일관성 오류도 따로 확인합니다."
                    ]
                },
                {
                    id: "separate-scene",
                    title: "문제가 생긴 방식: 너무 많은 변화를 Extend에 맡기기",
                    paragraphs: [
                        "큰 카메라 각도 변화, 새로운 장소, 시간의 이동, 완전히 다른 몸 자세가 필요한 행동은 하나의 Extend로 밀어붙이지 않습니다. 이런 변화까지 연속 동작으로 만들면 신체가 늘어나거나 캐릭터가 중복되고, 화면 밖에서 다른 얼굴로 다시 등장할 가능성이 커졌습니다.",
                        "이 경우 다음 장면을 위한 First Shot을 별도로 만들고 편집에서 연결합니다. 짧은 디졸브는 시간의 흐름이나 잔잔한 분위기를 표현할 때 유용하지만, 심한 얼굴이나 체형 불일치를 숨기는 용도로 사용하지 않습니다."
                    ],
                    table: {
                        title: "변화의 크기에 따라 연결 방식을 선택합니다",
                        headers: [
                            "상황",
                            "권장 방식",
                            "이유"
                        ],
                        rows: [
                            [
                                "같은 행동과 카메라",
                                "Extend",
                                "마지막 프레임에 연결 정보가 충분합니다"
                            ],
                            [
                                "새 각도 또는 장소",
                                "별도 장면",
                                "새 First Shot으로 바뀐 구조를 정확히 정할 수 있습니다"
                            ],
                            [
                                "잔잔한 시간 이동",
                                "별도 장면 + 짧은 디졸브",
                                "편집 자체가 전환을 자연스럽게 설명합니다"
                            ]
                        ]
                    }
                },
                {
                    id: "review",
                    title: "실전 핵심 정리: 후반 작업 전에 연결부 점검하기",
                    paragraphs: [
                        "연결부는 정상 속도로 리듬을 확인하고, 소리를 끈 상태에서 시각적 연결을 보고, 마지막으로 프레임 단위에서 형태 변화를 확인합니다. 얼굴, 귀, 발, 이름표나 목걸이, 조명, 배경선과 카메라 방향을 음악과 색 보정 전에 점검합니다.",
                        "문제가 있으면 First Shot, 마지막 자세, 이어지는 행동 중 어느 부분이 처음 실패했는지 구분합니다. 실패한 범위만 다시 제작하면 과정이 명확해지고, 비공개 마스터 프롬프트를 공개하거나 지나치게 긴 지시로 문제를 덮을 필요가 없습니다."
                    ],
                    bullets: [
                        "연결 전후의 캐릭터가 같은 모습으로 인식됩니다.",
                        "첫 클립의 마지막 자세가 다음 동작으로 물리적으로 이어집니다.",
                        "이야기상 이유 없이 조명, 카메라 방향과 배경이 튀지 않습니다."
                    ]
                }
            ],
            faqs: [
                {
                    question: "Google Flow의 모든 장면을 Extend로 이어야 하나요?",
                    answer: "아닙니다. 같은 행동과 카메라, 환경이 계속될 때 적합하며 각도, 장소나 시간이 크게 바뀌면 별도 장면이 더 명확합니다."
                },
                {
                    question: "첫 8초에는 어느 정도의 행동을 넣는 것이 좋은가요?",
                    answer: "하나의 주된 행동과 절제된 보조 움직임을 권장합니다. 그래야 마지막 프레임이 읽기 쉽고 다음 장면으로 연결하기 좋습니다."
                },
                {
                    question: "디졸브로 캐릭터 불일치를 해결할 수 있나요?",
                    answer: "디졸브는 자연스러운 장면 전환을 부드럽게 만들 수 있지만 얼굴, 나이, 체형이나 소품의 큰 변화를 숨기는 용도로는 적합하지 않습니다."
                }
            ]
        }
    },
    {
        slug: "common-ai-video-generation-failures",
        updated: "2026-09-21",
        hero: "/images/insights/production-guides/ai-video-generation-failures-wide.webp",
        heroAlt: {
            en: "HUGO grazing while HARU runs through a golden meadow in a 16:9 landscape scene",
            ko: "황금빛 초원에서 풀을 뜯는 HUGO와 달리는 HARU를 담은 16:9 가로 장면"
        },
        heroPosition: "50% 48%",
        tags: [
            "AI Video",
            "Production Failures",
            "Quality Control",
            "Continuity"
        ],
        keywords: {
            en: [
                "AI video generation failures",
                "AI character errors",
                "AI video quality control"
            ],
            ko: [
                "AI 영상 생성 실패",
                "AI 캐릭터 오류",
                "AI 영상 품질 점검"
            ]
        },
        tools: [
            "Google Flow",
            "Runway",
            "Kling AI"
        ],
        characters: [
            "HARU",
            "HUGO",
            "OLI"
        ],
        en: {
            ...guideBasics,
            title: "8 Common AI Video Generation Failures We Encountered",
            shortTitle: "8 Common AI Video Generation Failures We Encountered",
            description: "Eight recurring AI video failures observed during FourFeetz production, with practical ways to identify the first broken layer before regenerating.",
            readTime: "12 min read",
            verdict: "The fastest repair begins with a precise rejection reason. We separate body, identity, object, environment, camera and action failures instead of treating every weak result as a prompt problem.",
            sections: [
                {
                    id: "failure-log",
                    title: "What We Tested: A Production Failure Log",
                    paragraphs: [
                        "Failed generations are useful only when the rejection reason is specific. During FourFeetz production, notes such as “looks strange” did not help the next test. We began recording the first visible break: a paw changed shape, a face aged after re-entry, a prop switched sides, or the camera moved when the shot required stillness.",
                        "The list below combines recurring observations across real production tests. It does not expose our private prompts or character bible. Its purpose is to help creators inspect generated clips in a repeatable order and decide whether to trim, edit, replace or regenerate a shot."
                    ]
                },
                {
                    id: "why-failures-cluster",
                    title: "Why These Failures Cluster Around the Same Moments",
                    paragraphs: [
                        "Our tests do not reveal a model's private internal reasoning, so we do not treat a visible defect as proof of one technical cause. What we can observe is where failures cluster: occlusion, re-entry, fast direction changes, physical contact and shots that ask the subject, camera and environment to change at the same time. In each case, the next frame has more competing visual relationships to preserve.",
                        "That distinction matters when troubleshooting. Instead of claiming that a model cannot understand a prompt, we identify the moment where the visible evidence becomes ambiguous or overloaded. We then keep the same reference and story goal while simplifying one demand: maintain the camera, keep the face visible, remove a secondary gesture or split a prop interaction into its own shot."
                    ],
                    table: {
                        title: "Turn a vague failure into a testable question",
                        headers: [
                            "Visible moment",
                            "Question to test",
                            "One-variable retry"
                        ],
                        rows: [
                            [
                                "Body breaks during a turn",
                                "Is the turn plus camera move too much for one shot?",
                                "Lock the camera and keep the turn"
                            ],
                            [
                                "Face changes after occlusion",
                                "Does identity drift begin when key features disappear?",
                                "Keep the face visible and preserve the action"
                            ],
                            [
                                "Prop switches sides",
                                "Are handoff and locomotion competing?",
                                "Test the handoff as a separate shot"
                            ],
                            [
                                "Quiet scene becomes windy",
                                "Is background motion competing with the subject?",
                                "Request a still environment and keep the subject action"
                            ]
                        ]
                    }
                },
                {
                    id: "body-identity",
                    title: "1–2. Body Deformation and Appearance Changes After Re-entry",
                    paragraphs: [
                        "Body deformation often appears during turns, jumps, contact with props or moments when limbs overlap. A clip may look acceptable at normal speed while a paw merges with the ground or a leg changes length for several frames. We inspect movement at reduced speed before accepting the shot.",
                        "OLI’s swimming and backstroke tests made this especially clear. When the shot asked for coordinated full-body swimming, the leg motion and body shape could become unnatural even though the opening frame looked correct. FourFeetz therefore treated the simpler action and the more stable composition as the better production choice, rather than preserving a complex movement that was not convincing.",
                        "A second failure occurs when a character leaves the frame and returns with a different face, age, coat pattern or body size. The model has to reconstruct missing visual evidence. We reduce that risk by keeping important features visible and avoiding unnecessary off-screen exits in continuity-sensitive shots."
                    ],
                    bullets: [
                        "Body deformation: changing limb count, length, joints or contact points.",
                        "Re-entry drift: a recognizable character returns with altered age, face or proportions."
                    ]
                },
                {
                    id: "duplicates-props",
                    title: "3–4. Duplicate Subjects and Small Prop Changes",
                    paragraphs: [
                        "Duplication can happen when one subject crosses itself, passes behind an object or re-enters the composition. An extra animal or partial face may appear for only a few frames, so we check the full frame rather than watching only the main character.",
                        "Small props are equally fragile. A tag, collar, cup or bag may change color, move to the other side or disappear. We identify the few objects that carry story or identity information and review those throughout the clip. Decorative background items receive lower priority unless their change becomes distracting."
                    ],
                    bullets: [
                        "Subject duplication: a second body, face, tail or shadow appears without a story reason.",
                        "Prop drift: shape, color, side, attachment or visibility changes between frames."
                    ]
                },
                {
                    id: "wind-camera",
                    title: "5–6. Unnecessary Wind and Unplanned Camera Movement",
                    paragraphs: [
                        "Generated scenes often add motion to prove that they are alive. Fur, grass, curtains and leaves may all move in strong wind even when the story calls for quiet air. Too many moving layers weaken a calm scene and make continuity harder, so we specify and review stillness as an intentional production choice.",
                        "The same tendency affects the camera. An unwanted push-in, orbit or handheld drift changes composition, scale and background geometry. If the shot is meant to be locked, we reject motion that changes the storytelling rather than trying to stabilize a severely transformed frame later."
                    ],
                    bullets: [
                        "Environmental over-motion: wind or moving objects compete with the intended action.",
                        "Camera drift: framing, distance or angle changes without a planned editorial purpose."
                    ]
                },
                {
                    id: "face-action",
                    title: "7–8. Age or Face Drift and Excessive Action",
                    paragraphs: [
                        "Age and face drift can be subtle. Eye spacing, muzzle length, cheek volume or head-to-body ratio may change while the coat color remains correct. We compare the opening, middle and final frames with the approved public reference rather than relying on a single attractive still.",
                        "Excessive action is a production failure even when every frame is technically clean. Too many gestures, reactions and camera changes compress the story and leave no stable end pose. We simplify the shot to one action, then add only the small movement needed to keep it natural."
                    ],
                    bullets: [
                        "Identity drift: age, face geometry, expression baseline or body scale changes.",
                        "Action overload: several story beats compete inside one short generation."
                    ]
                },
                {
                    id: "triage",
                    title: "Practical Takeaway: Use the Smallest Honest Repair",
                    paragraphs: [
                        "We first decide whether the failure affects identity, story clarity or only a disposable edge of the clip. A clean trim may remove a late defect. A planned cut or dissolve may connect two valid scenes. A central body or face error normally requires regeneration because finishing cannot restore missing anatomy or identity.",
                        "Review in layers: character, important props, environment, camera and action. Record the first broken layer and change one relevant variable in the next test. This produces clearer evidence than rewriting everything and helps the team avoid claiming that an untested result is production-ready."
                    ],
                    table: {
                        title: "Match the repair to the visible failure",
                        headers: [
                            "Failure",
                            "Possible response",
                            "Do not"
                        ],
                        rows: [
                            [
                                "Defect after the usable action",
                                "Trim the ending",
                                "Keep broken frames for duration"
                            ],
                            [
                                "Valid shots with a natural time change",
                                "Cut or short dissolve",
                                "Hide major identity drift"
                            ],
                            [
                                "Face, body or duplicate subject error",
                                "Regenerate the failing shot",
                                "Expect grading or upscale to repair it"
                            ]
                        ]
                    }
                },
                {
                    id: "controlled-retry",
                    title: "A Reproducible Retry Test Instead of a Full Prompt Rewrite",
                    paragraphs: [
                        "For a rejected clip, we save the input reference, tool and model version, aspect ratio, duration, prompt, output and the timecode of the first visible failure. The next generation keeps those conditions and changes one relevant instruction or shot decision. This is a production comparison, not a universal benchmark: generation services can return different results from the same input.",
                        "We compare both clips at normal speed, then at reduced speed around the recorded timecode. A retry is accepted only when the targeted failure improves without creating a more important identity, anatomy or story problem elsewhere. Recording accepted seconds and rejected generations also gives a more honest cost signal than quoting the price of one generation that may not be usable."
                    ],
                    steps: [
                        "Record the first broken frame and classify the failure layer.",
                        "Keep the reference, model, duration and story goal unchanged.",
                        "Change one instruction or divide one overloaded action.",
                        "Compare the original and retry at normal and reduced speed.",
                        "Log accepted seconds, new defects and the decision to keep or reject."
                    ]
                }
            ],
            faqs: [
                {
                    question: "Do all AI video errors require regeneration?",
                    answer: "No. A late edge defect may be trimmed and two valid scenes may be edited together. Central body, face or duplication errors usually require a new generation."
                },
                {
                    question: "Why review a clip frame by frame?",
                    answer: "Some deformations and duplicate features last only a few frames and are easy to miss at normal speed, especially under camera movement."
                },
                {
                    question: "Are these failures tied to one AI video tool?",
                    answer: "No. Their frequency and appearance vary by tool and model, but the review categories are useful across image-to-video and generative video workflows."
                }
            ]
        },
        ko: {
            ...koreanGuideBasics,
            title: "FourFeetz 제작 중 실제로 겪은 AI 영상 생성 실패 사례 8가지",
            shortTitle: "FourFeetz 제작 중 실제로 겪은 AI 영상 생성 실패 사례 8가지",
            description: "FourFeetz의 실제 제작 테스트에서 반복적으로 발견한 신체, 외형, 소품, 환경, 카메라와 동작 오류를 점검 순서와 함께 정리합니다.",
            readTime: "약 12분",
            verdict: "실패를 빠르게 고치려면 먼저 거절 이유를 정확하게 적어야 합니다. 모든 문제를 프롬프트 문제로 묶지 않고 신체, 정체성, 소품, 환경, 카메라와 행동 중 어디서 처음 깨졌는지 구분합니다.",
            sections: [
                {
                    id: "failure-log",
                    title: "실제로 테스트한 것: 제작 실패 기록표",
                    paragraphs: [
                        "FourFeetz 제작 과정에서 ‘이상해 보인다’는 기록은 다음 테스트에 도움이 되지 않았습니다. 발 모양이 바뀌었는지, 화면 밖에서 돌아온 얼굴이 달라졌는지, 소품 위치가 이동했는지, 고정해야 할 카메라가 움직였는지처럼 처음 발생한 문제를 구체적으로 기록합니다.",
                        "아래 내용은 실제 제작 테스트에서 반복적으로 확인한 사례를 정리한 것입니다. 비공개 프롬프트나 캐릭터 바이블을 공개하지 않으며, 생성된 영상을 일정한 순서로 검토하고 잘라낼지, 편집할지, 다시 만들지 판단하는 데 목적이 있습니다."
                    ]
                },
                {
                    id: "why-failures-cluster",
                    title: "왜 비슷한 순간에 오류가 몰리는가",
                    paragraphs: [
                        "실제 테스트만으로 모델 내부의 판단 과정을 알 수는 없으므로, 화면에 보이는 오류 하나를 특정 기술 원인의 증거라고 단정하지 않습니다. 다만 가림, 화면 재등장, 빠른 방향 전환, 신체와 소품의 접촉, 피사체·카메라·환경이 동시에 바뀌는 장면에서 오류가 반복되는지는 관찰할 수 있었습니다. 이런 순간에는 다음 프레임에서 유지해야 할 시각적 관계가 많아집니다.",
                        "문제를 고칠 때도 ‘모델이 프롬프트를 이해하지 못했다’고 추측하기보다 화면의 정보가 처음 모호해지거나 요구가 겹치는 지점을 찾습니다. 같은 기준 이미지와 이야기 목적은 유지하면서 카메라를 고정하거나, 얼굴을 계속 보이게 하거나, 보조 동작을 빼거나, 소품 상호작용을 별도 장면으로 나눠 한 가지 조건만 시험합니다."
                    ],
                    table: {
                        title: "막연한 실패를 확인 가능한 질문으로 바꾸기",
                        headers: [
                            "문제가 보이는 순간",
                            "확인할 질문",
                            "한 가지 조건만 바꾼 재시도"
                        ],
                        rows: [
                            [
                                "몸을 돌릴 때 신체가 깨짐",
                                "회전과 카메라 이동이 한 장면에 겹쳤는가?",
                                "카메라를 고정하고 회전만 유지"
                            ],
                            [
                                "가려진 뒤 얼굴이 달라짐",
                                "주요 특징이 사라진 순간부터 변했는가?",
                                "얼굴을 보이게 하고 행동은 유지"
                            ],
                            [
                                "소품이 반대편으로 이동",
                                "전달 동작과 이동이 경쟁하는가?",
                                "소품 전달을 별도 장면으로 시험"
                            ],
                            [
                                "고요한 장면에 강한 바람 발생",
                                "배경 움직임이 주된 행동과 경쟁하는가?",
                                "환경은 고정하고 주된 행동만 유지"
                            ]
                        ]
                    }
                },
                {
                    id: "body-identity",
                    title: "1–2. 신체 변형과 화면 재등장 후 외형 변화",
                    paragraphs: [
                        "신체 변형은 몸을 돌리거나 점프할 때, 소품과 접촉하거나 팔다리가 겹칠 때 자주 나타났습니다. 정상 속도에서는 자연스러워 보여도 몇 프레임 동안 발이 바닥과 합쳐지거나 다리 길이가 달라질 수 있어 느린 속도로도 확인합니다.",
                        "OLI의 수영과 배영 장면에서 이 문제가 특히 분명했습니다. 전신이 함께 움직이는 복잡한 수영을 요청하자 시작 화면은 맞아도 다리 움직임과 몸 형태가 어색해지는 결과가 나왔습니다. FourFeetz 제작에서는 설득력이 떨어지는 복잡한 동작을 유지하기보다 행동을 단순화하고 구도를 안정시키는 쪽이 더 적합하다고 판단했습니다.",
                        "캐릭터가 화면 밖으로 나갔다가 다시 등장하면 얼굴, 나이, 털무늬나 몸 크기가 달라지는 경우가 있습니다. 사라진 정보를 다시 구성해야 하기 때문에 중요한 특징을 계속 화면에 두고, 연속성이 중요한 장면에서는 불필요한 화면 이탈을 줄입니다."
                    ],
                    bullets: [
                        "신체 변형: 팔다리 수, 길이, 관절이나 바닥 접촉 지점이 달라집니다.",
                        "재등장 외형 변화: 같은 캐릭터가 다른 나이, 얼굴 또는 체형으로 돌아옵니다."
                    ]
                },
                {
                    id: "duplicates-props",
                    title: "3–4. 인물 중복과 작은 소품 변경",
                    paragraphs: [
                        "한 캐릭터가 다른 물체 뒤로 지나가거나 화면을 벗어났다가 돌아올 때 두 개의 몸이나 얼굴 일부가 생길 수 있습니다. 몇 프레임만 나타나는 중복도 있어 주인공만 보지 않고 화면 전체를 확인합니다.",
                        "이름표, 목걸이, 컵이나 가방 같은 작은 소품은 색, 방향과 위치가 바뀌거나 사라지기 쉽습니다. 이야기나 캐릭터 인식에 중요한 소품을 먼저 정하고 클립 전체에서 유지되는지 점검합니다."
                    ],
                    bullets: [
                        "인물 중복: 이유 없이 두 번째 몸, 얼굴, 꼬리나 그림자가 나타납니다.",
                        "소품 변경: 모양, 색, 방향, 부착 위치나 보이는 정도가 달라집니다."
                    ]
                },
                {
                    id: "wind-camera",
                    title: "5–6. 불필요한 바람과 계획하지 않은 카메라 이동",
                    paragraphs: [
                        "AI 영상은 장면이 살아 있음을 보여주기 위해 털, 풀, 커튼과 나뭇잎을 한꺼번에 움직이는 경우가 있습니다. 조용한 장면에서는 이런 바람이 분위기를 깨고 연결도 어렵게 만들기 때문에 움직이지 않는 상태도 의도적인 연출로 점검합니다.",
                        "카메라도 요청하지 않은 줌인, 회전이나 흔들림을 추가할 수 있습니다. 고정 구도가 필요한 장면에서 카메라가 움직이면 캐릭터 크기와 배경 구조까지 달라지므로, 후반 안정화에 기대기보다 이야기 목적과 다른 이동을 먼저 제외합니다."
                    ],
                    bullets: [
                        "환경의 과한 움직임: 바람과 배경 요소가 주된 행동보다 눈에 띕니다.",
                        "카메라 이동: 계획 없이 구도, 거리나 각도가 변합니다."
                    ]
                },
                {
                    id: "face-action",
                    title: "7–8. 나이·얼굴 변화와 과도한 동작",
                    paragraphs: [
                        "털 색이 같아도 눈 간격, 주둥이 길이, 볼의 부피나 머리와 몸의 비율이 달라지면 다른 나이와 얼굴로 보입니다. 시작, 중간과 마지막 프레임을 공개된 기준 이미지와 비교해 한 장의 보기 좋은 프레임만으로 판단하지 않습니다.",
                        "각 프레임이 깨끗해도 너무 많은 행동이 들어가면 제작상 실패입니다. 여러 제스처와 반응, 카메라 변화가 한 장면에서 경쟁하고 마지막 자세도 불안정해집니다. 주된 행동 하나로 줄인 뒤 자연스러움에 필요한 작은 움직임만 추가합니다."
                    ],
                    bullets: [
                        "정체성 변화: 나이, 얼굴 구조, 기본 표정이나 몸 크기가 달라집니다.",
                        "과도한 동작: 짧은 생성 구간 안에서 여러 이야기 사건이 경쟁합니다."
                    ]
                },
                {
                    id: "triage",
                    title: "실전 핵심 정리: 문제에 맞는 가장 작은 해결 방법 선택하기",
                    paragraphs: [
                        "먼저 오류가 캐릭터 정체성과 이야기 이해에 영향을 주는지, 아니면 클립 끝부분의 제거 가능한 문제인지 구분합니다. 늦게 발생한 오류는 잘라낼 수 있고, 각각 정상인 두 장면은 계획된 컷이나 디졸브로 연결할 수 있습니다. 중심 인물의 얼굴과 신체 오류는 후반 작업으로 복원할 수 없어 다시 제작합니다.",
                        "캐릭터, 중요한 소품, 환경, 카메라, 행동 순서로 확인하고 처음 깨진 지점을 기록합니다. 다음 테스트에서는 관련된 조건 하나만 바꾸면 어떤 선택이 실제로 개선에 기여했는지 알 수 있습니다."
                    ],
                    table: {
                        title: "보이는 문제에 맞춰 해결 방법을 선택합니다",
                        headers: [
                            "문제",
                            "가능한 대응",
                            "피해야 할 대응"
                        ],
                        rows: [
                            [
                                "사용 가능한 행동 뒤의 오류",
                                "끝부분 자르기",
                                "길이를 위해 깨진 프레임 유지"
                            ],
                            [
                                "시간 전환이 자연스러운 두 정상 장면",
                                "컷 또는 짧은 디졸브",
                                "큰 정체성 변화 숨기기"
                            ],
                            [
                                "얼굴, 신체 또는 인물 중복",
                                "해당 장면 재생성",
                                "색 보정이나 업스케일에 기대기"
                            ]
                        ]
                    }
                },
                {
                    id: "controlled-retry",
                    title: "프롬프트 전체를 바꾸지 않는 재현 가능한 재시도",
                    paragraphs: [
                        "사용하지 못한 클립은 입력 기준 이미지, 도구와 모델 버전, 화면 비율, 길이, 프롬프트, 결과 파일과 처음 오류가 보인 시간 위치를 함께 기록합니다. 다음 생성에서는 이 조건을 유지하고 관련 지시나 장면 구성 하나만 바꿉니다. 생성 서비스는 같은 입력에서도 다른 결과를 낼 수 있으므로 보편적인 벤치마크가 아니라 해당 프로젝트 안의 제작 비교로 사용합니다.",
                        "두 결과는 정상 속도로 먼저 보고, 기록한 시간 주변을 느린 속도로 다시 확인합니다. 목표한 오류가 줄었더라도 더 중요한 정체성, 신체 또는 이야기 문제가 새로 생기면 채택하지 않습니다. 사용 가능한 초 수와 폐기한 생성 횟수도 함께 기록하면 한 번의 생성 가격만 보는 것보다 실제 제작비를 현실적으로 판단할 수 있습니다."
                    ],
                    steps: [
                        "처음 깨진 프레임과 오류 범주를 기록합니다.",
                        "기준 이미지, 모델, 길이와 이야기 목적을 유지합니다.",
                        "관련 지시 하나만 바꾸거나 과도한 행동 하나를 분리합니다.",
                        "원본과 재시도를 정상 속도와 느린 속도로 비교합니다.",
                        "사용 가능한 초, 새 오류와 채택·폐기 결정을 기록합니다."
                    ]
                }
            ],
            faqs: [
                {
                    question: "모든 AI 영상 오류는 다시 생성해야 하나요?",
                    answer: "아닙니다. 끝부분의 작은 오류는 잘라낼 수 있고 정상 장면끼리는 편집으로 연결할 수 있습니다. 중심 신체, 얼굴이나 중복 오류는 대체로 재생성이 필요합니다."
                },
                {
                    question: "왜 프레임 단위로 확인해야 하나요?",
                    answer: "일부 신체 변형과 중복 특징은 몇 프레임 동안만 나타나며, 카메라가 움직일 때 정상 속도로 보면 놓치기 쉽습니다."
                },
                {
                    question: "이 실패 사례는 특정 도구에서만 발생하나요?",
                    answer: "아닙니다. 도구와 모델에 따라 빈도와 형태는 다르지만, 이 점검 항목은 여러 이미지 기반 영상 및 생성형 영상 제작에 활용할 수 있습니다."
                }
            ]
        }
    },
    {
        slug: "create-ai-shorts-9-16-from-start",
        hero: "/images/insights/production-guides/ai-shorts-9-16-wide.webp",
        heroAlt: {
            en: "HARU and PORI together in a flower garden at golden hour, composed as a 16:9 landscape scene",
            ko: "노을빛 꽃밭에 나란히 있는 HARU와 PORI를 담은 16:9 가로 장면"
        },
        heroPosition: "50% 50%",
        tags: [
            "AI Shorts",
            "Vertical Video",
            "9:16",
            "Social Video"
        ],
        keywords: {
            en: [
                "create AI Shorts 9:16",
                "vertical AI video",
                "Shorts safe area",
                "AI Shorts thumbnail"
            ],
            ko: [
                "AI 쇼츠 9:16",
                "세로 AI 영상",
                "쇼츠 안전 영역",
                "쇼츠 썸네일 비율"
            ]
        },
        tools: [
            "Google Flow",
            "AI Video"
        ],
        characters: [
            "HARU"
        ],
        en: {
            ...guideBasics,
            title: "Why AI Shorts Should Be Created in 9:16 from the Start",
            shortTitle: "Why AI Shorts Should Be Created in 9:16 from the Start",
            description: "Why FourFeetz plans vertical First Shots, safe areas, opening action and thumbnails in 9:16 instead of cropping a finished landscape video.",
            readTime: "8 min read",
            verdict: "A 9:16 Short is a different composition, not a narrow export of a 16:9 scene. Starting vertical protects the character, the first-second hook and the space needed by platform controls.",
            sections: [
                {
                    id: "vertical-first-shot",
                    title: "What We Tested: A Native 9:16 First Shot",
                    paragraphs: [
                        "A landscape First Shot encourages wide spacing, side-to-side action and environmental details that cannot all survive a vertical crop. In our Shorts workflow, the 9:16 frame is approved before motion begins. The character’s size, eye line, movement path and background are designed for the final viewing shape.",
                        "For FourFeetz animal-character Shorts, that vertical image is also the production reference for appearance, composition and lighting. Motion tests begin only after those three layers read correctly in the 9:16 First Shot, so a later generation is judged against a concrete frame rather than a newly invented description.",
                        "This also improves generation review. We can see whether ears, paws and important accessories remain inside the frame throughout the planned action. Reframing later may rescue a simple shot, but it cannot restore visual information that was composed outside the crop."
                    ]
                },
                {
                    id: "safe-area",
                    title: "Protect the Safe Area and Center the Main Action",
                    paragraphs: [
                        "Short-form platforms place interface elements near the sides and bottom of the screen. We keep the face, key action and story-critical props away from those edges. Background detail can extend outward, but the moment viewers must understand stays inside a practical central safe area.",
                        "Centered composition does not mean placing everything on one rigid axis. The character can lean or move within the frame, but the action path is planned so it does not disappear behind controls or require aggressive tracking. We test the clip at phone size because a composition that feels spacious on a monitor can feel crowded in the feed."
                    ],
                    bullets: [
                        "Keep the face and primary action clear of interface-heavy edges.",
                        "Leave breathing room above ears and below moving paws.",
                        "Check captions and important props at real phone viewing size."
                    ]
                },
                {
                    id: "opening",
                    title: "Design the First One to Two Seconds",
                    paragraphs: [
                        "Viewers decide quickly whether to keep watching, but a strong opening does not require frantic movement. We begin with an immediately readable subject and a small visual question: a glance, a held object, a clear direction of travel or a simple change about to happen.",
                        "The first frame should already make sense before captions or sound. We avoid slow landscape-style establishing shots when the Short depends on a character moment. The opening action is kept simple enough that the model can preserve identity while giving the viewer a clear reason to stay."
                    ],
                    steps: [
                        "Show the subject at a readable size in the first frame.",
                        "Introduce one visual question or action within the first two seconds.",
                        "Confirm that the opening still works with sound muted."
                    ]
                },
                {
                    id: "crop-problems",
                    title: "What Went Wrong: Cropping a Finished 16:9 Video",
                    paragraphs: [
                        "A central crop removes both sides of a landscape frame. Two characters may no longer fit together, a hand or paw may leave the screen, and camera movement can push the subject outside the vertical window. Automated reframing may follow the face but produce distracting lateral movement.",
                        "Cropping can be acceptable when the original action is already central, slow and generously framed. Otherwise we create a vertical First Shot and generate the scene for 9:16. That preserves the intended relationship between character and environment instead of treating the background as disposable."
                    ],
                    table: {
                        title: "Landscape crop or native vertical?",
                        headers: [
                            "Source shot",
                            "Likely result",
                            "Preferred choice"
                        ],
                        rows: [
                            [
                                "One centered subject, restrained motion",
                                "May reframe cleanly",
                                "Test crop before regenerating"
                            ],
                            [
                                "Two subjects spread horizontally",
                                "Relationship is lost",
                                "Create native 9:16"
                            ],
                            [
                                "Fast sideways camera or action",
                                "Subject exits crop",
                                "Redesign movement vertically"
                            ]
                        ]
                    }
                },
                {
                    id: "thumbnail",
                    title: "Practical Takeaway: Keep the Shorts Thumbnail Vertical Too",
                    paragraphs: [
                        "The thumbnail should be selected from or designed for the same vertical composition. Placing a small portrait image inside a wide thumbnail area weakens the subject and misrepresents how the Short is viewed. We retain the full 9:16 image and check that the face and action remain legible at small size.",
                        "Before publishing, we review the opening frame, cover choice, captions and interface safe area together. A strong vertical clip can still lose clarity if its cover crops the ears, hides the key prop or uses a frame from the middle of a distorted transition."
                    ],
                    bullets: [
                        "Preserve the source 9:16 ratio instead of placing it inside a wide canvas.",
                        "Choose a clean frame with stable face, ears, paws and accessories.",
                        "Preview the cover at the small size used by a Shorts grid."
                    ]
                }
            ],
            faqs: [
                {
                    question: "Can a 16:9 AI video be converted into a Short?",
                    answer: "Sometimes, especially with one centered subject and restrained movement. Complex wide compositions are usually better rebuilt from a vertical First Shot."
                },
                {
                    question: "Does a vertical composition always need the subject in the exact center?",
                    answer: "No. The subject can move and the composition can remain dynamic, but the essential action should stay inside a safe, readable area."
                },
                {
                    question: "Should the thumbnail also use 9:16?",
                    answer: "Yes. Keeping the vertical source ratio preserves the intended character scale and avoids presenting a small portrait inside an unrelated wide frame."
                }
            ]
        },
        ko: {
            ...koreanGuideBasics,
            title: "AI 쇼츠를 처음부터 9:16으로 제작해야 하는 이유",
            shortTitle: "AI 쇼츠를 처음부터 9:16으로 제작해야 하는 이유",
            description: "완성된 가로 영상을 자르는 대신 세로 First Shot, 안전 영역, 첫 1~2초와 썸네일까지 처음부터 9:16으로 설계하는 이유를 설명합니다.",
            readTime: "약 8분",
            verdict: "9:16 쇼츠는 16:9 장면을 좁게 잘라낸 결과가 아니라 다른 구도로 제작해야 하는 영상입니다. 처음부터 세로로 설계해야 캐릭터와 첫 장면의 집중도, 플랫폼 UI를 피할 공간을 함께 지킬 수 있습니다.",
            sections: [
                {
                    id: "vertical-first-shot",
                    title: "실제로 테스트한 것: 9:16 세로 First Shot",
                    paragraphs: [
                        "가로 First Shot은 넓은 인물 간격, 좌우 이동과 많은 배경 정보를 자연스럽게 유도하지만 이 요소가 세로 크롭 안에 모두 남기는 어렵습니다. FourFeetz는 쇼츠 제작에서 움직임을 만들기 전에 9:16 프레임의 캐릭터 크기, 시선, 이동 경로와 배경 구성을 먼저 확인합니다.",
                        "FourFeetz 동물 캐릭터 쇼츠에서는 이 세로 이미지가 외형, 구도와 조명의 제작 기준도 됩니다. 세 요소가 9:16 First Shot 안에서 제대로 보이는지 승인한 뒤 영상 테스트를 시작하므로, 이후 결과를 새로 덧붙인 외형 설명이 아니라 구체적인 기준 프레임과 비교할 수 있습니다.",
                        "세로 기준을 먼저 잡으면 귀, 발과 중요한 소품이 행동 중에도 화면 안에 남는지 바로 검토할 수 있습니다. 단순한 장면은 나중에 재구성할 수 있지만, 원래 크롭 밖에 배치된 정보는 편집으로 되살릴 수 없습니다."
                    ]
                },
                {
                    id: "safe-area",
                    title: "안전 영역 안에 주된 행동을 배치합니다",
                    paragraphs: [
                        "쇼츠 플랫폼은 화면 옆과 아래에 버튼, 설명과 자막을 표시합니다. 얼굴, 핵심 행동과 중요한 소품은 이 영역을 피해 중앙의 읽기 쉬운 범위에 둡니다. 배경은 바깥까지 이어져도 되지만 시청자가 이해해야 할 순간은 UI에 가려지지 않아야 합니다.",
                        "중앙 구도가 모든 대상을 정확히 한 줄에 세운다는 뜻은 아닙니다. 캐릭터가 기울거나 이동하더라도 행동 경로가 버튼 뒤로 사라지지 않게 계획합니다. 모니터에서 여유 있어 보이는 화면도 휴대전화에서는 답답할 수 있어 실제 작은 크기로 확인합니다."
                    ],
                    bullets: [
                        "얼굴과 주된 행동을 UI가 많은 가장자리에서 떨어뜨립니다.",
                        "귀 위와 움직이는 발 아래에 충분한 여백을 둡니다.",
                        "자막과 중요한 소품을 휴대전화 크기에서 확인합니다."
                    ]
                },
                {
                    id: "opening",
                    title: "첫 1~2초를 별도로 설계합니다",
                    paragraphs: [
                        "시청자는 짧은 시간 안에 계속 볼지 결정하지만 강한 시작이 반드시 빠르고 과한 동작을 뜻하지는 않습니다. 첫 화면에서 대상을 바로 알아볼 수 있게 하고, 시선 이동, 들고 있는 물건, 움직일 방향처럼 작은 시각적 질문을 만듭니다.",
                        "자막과 소리가 없어도 첫 프레임이 이해되어야 합니다. 캐릭터 순간이 중요한 쇼츠라면 느린 가로형 배경 소개를 줄이고, 정체성을 유지하면서도 다음 순간을 궁금하게 만드는 하나의 행동으로 시작합니다."
                    ],
                    steps: [
                        "첫 프레임에서 대상을 알아볼 수 있는 크기로 보여줍니다.",
                        "첫 2초 안에 하나의 시각적 질문이나 행동을 시작합니다.",
                        "소리를 끈 상태에서도 시작 장면이 이해되는지 확인합니다."
                    ]
                },
                {
                    id: "crop-problems",
                    title: "문제가 생긴 방식: 완성된 16:9 영상 자르기",
                    paragraphs: [
                        "가로 화면을 중앙에서 자르면 양쪽 정보가 사라집니다. 두 캐릭터가 함께 보이지 않거나 손과 발이 화면 밖으로 나가고, 카메라가 움직일 때 대상이 세로 창을 벗어날 수 있습니다. 자동 리프레이밍이 얼굴을 따라가더라도 불필요한 좌우 이동이 생기기도 합니다.",
                        "원본 행동이 이미 중앙에 있고 느리며 여백이 충분하면 크롭을 시험할 수 있습니다. 그렇지 않다면 9:16 First Shot을 새로 정하고 세로 장면으로 제작하는 편이 캐릭터와 환경의 관계를 정확하게 유지합니다."
                    ],
                    table: {
                        title: "가로 크롭과 세로 원본을 선택하는 기준",
                        headers: [
                            "원본 장면",
                            "예상 결과",
                            "권장 선택"
                        ],
                        rows: [
                            [
                                "중앙의 한 인물과 작은 움직임",
                                "비교적 자연스럽게 재구성 가능",
                                "재생성 전 크롭 테스트"
                            ],
                            [
                                "좌우로 떨어진 두 인물",
                                "관계와 행동이 잘림",
                                "9:16 원본 제작"
                            ],
                            [
                                "빠른 좌우 카메라 또는 행동",
                                "대상이 화면 밖으로 이동",
                                "세로 방향에 맞게 움직임 재설계"
                            ]
                        ]
                    }
                },
                {
                    id: "thumbnail",
                    title: "실전 핵심 정리: 쇼츠 썸네일도 세로 비율 유지하기",
                    paragraphs: [
                        "썸네일은 같은 세로 구도에서 선택하거나 9:16을 기준으로 만들어야 합니다. 넓은 이미지 영역 가운데 작은 세로 이미지를 넣으면 캐릭터가 작아지고 실제 시청 화면과도 달라집니다. 원본 비율을 유지한 채 작은 크기에서 얼굴과 행동이 보이는지 확인합니다.",
                        "게시 전에는 시작 프레임, 커버, 자막과 안전 영역을 함께 검토합니다. 좋은 세로 영상도 썸네일에서 귀가 잘리거나 중요한 소품이 가려지고, 변형 중인 중간 프레임을 사용하면 매력이 떨어질 수 있습니다."
                    ],
                    bullets: [
                        "세로 이미지를 넓은 캔버스 안에 작게 넣지 않고 9:16 원본 비율을 유지합니다.",
                        "얼굴, 귀, 발과 소품이 안정적인 프레임을 고릅니다.",
                        "쇼츠 목록에서 실제로 보이는 작은 크기로 커버를 확인합니다."
                    ]
                }
            ],
            faqs: [
                {
                    question: "16:9 AI 영상을 쇼츠로 바꿀 수 있나요?",
                    answer: "한 인물이 중앙에 있고 움직임이 작다면 가능합니다. 넓은 구도와 복잡한 움직임은 세로 First Shot부터 다시 만드는 편이 안전합니다."
                },
                {
                    question: "세로 영상은 항상 인물을 정확히 중앙에 둬야 하나요?",
                    answer: "아닙니다. 역동적인 이동과 구도를 사용할 수 있지만, 핵심 행동은 UI에 가리지 않는 읽기 쉬운 영역 안에 유지해야 합니다."
                },
                {
                    question: "썸네일도 9:16을 사용해야 하나요?",
                    answer: "네. 세로 원본 비율을 유지하면 의도한 캐릭터 크기를 보존하고 넓은 프레임 속에 작은 세로 이미지가 들어가는 문제를 피할 수 있습니다."
                }
            ]
        }
    },
    {
        slug: "reduce-character-inconsistency-ai-video",
        hero: "/images/insights/production-guides/character-consistency-wide.webp",
        heroAlt: {
            en: "HARU seated in profile in a warm white studio, composed as a 16:9 landscape character study",
            ko: "따뜻한 흰색 스튜디오에서 옆모습으로 앉아 있는 HARU의 16:9 가로 캐릭터 이미지"
        },
        heroPosition: "45% 50%",
        tags: [
            "Character Consistency",
            "AI Animation",
            "Reference Images",
            "Quality Control"
        ],
        keywords: {
            en: [
                "reduce character inconsistency AI video",
                "AI character reference",
                "consistent AI animation"
            ],
            ko: [
                "AI 영상 캐릭터 일관성",
                "AI 캐릭터 기준 이미지",
                "일관된 AI 애니메이션"
            ]
        },
        tools: [
            "AI Image",
            "AI Video"
        ],
        characters: [
            "HARU"
        ],
        en: {
            ...guideBasics,
            title: "How We Reduce Character Inconsistency in AI Videos",
            shortTitle: "How We Reduce Character Inconsistency in AI Videos",
            description: "A practical review method for keeping character age, size, face and silhouette stable while simplifying action, camera and re-entry.",
            readTime: "9 min read",
            verdict: "Consistency improves when the shot asks the model to preserve fewer, clearer decisions. One approved reference, one simple action and a stable camera are more useful than adding uncontrolled detail.",
            sections: [
                {
                    id: "reference",
                    title: "What We Tested: One Clear Reference Purpose",
                    paragraphs: [
                        "A reference image is useful only when the team knows what it proves. A neutral character image may establish face, ears, proportions and accessories. A cinematic frame may establish lighting and mood. We avoid treating several visually different images as interchangeable evidence inside one shot.",
                        "Once a First Shot is approved, FourFeetz keeps the same visible environment and lets the reference carry the appearance decisions. The motion instruction stays concise and describes what the character does next. Repeating new appearance language too aggressively can compete with the evidence already present in the frame and introduce an unintended redesign.",
                        "For each generation, we identify the primary public reference and list the visible features that must survive. This guide shares the review principle, not the private prompt or complete character bible used by FourFeetz."
                    ],
                    note: "More references are not automatically safer. Conflicting age, angle, coat color or proportions can give the model several valid-looking identities to choose from."
                },
                {
                    id: "identity",
                    title: "Protect Age, Size and Face Before Fine Detail",
                    paragraphs: [
                        "Viewers notice overall age and proportion before tiny texture. We compare head-to-body ratio, eye spacing, muzzle length, ear shape and the character’s scale against nearby objects. A clip can preserve fur color and still make the character look older, taller or like a different individual.",
                        "We check the opening, middle and final frames rather than choosing the best still. Identity must survive movement. If a central facial feature changes, we regenerate the shot instead of relying on color grading, sharpening or a fast edit to disguise it."
                    ],
                    bullets: [
                        "Age: head-to-body ratio, facial volume and baseline expression remain stable.",
                        "Size: the character keeps a believable scale against the environment and other characters.",
                        "Face: eye spacing, muzzle, ears and recognizable silhouette do not drift."
                    ]
                },
                {
                    id: "simple-action",
                    title: "What Worked: Simplify the Action Before Adding Complexity",
                    paragraphs: [
                        "Every new action asks the generation to solve more anatomy, contact and timing. A walk, turn, jump, prop interaction and expression change inside one clip creates several opportunities for the character to be rebuilt. We divide the sequence into shots with one primary action.",
                        "Small secondary movement keeps the result alive: breathing, blinking, a restrained glance or a gentle weight shift. We add complexity only after the simplest version preserves identity. This gives us a clear baseline and makes failures easier to diagnose."
                    ],
                    steps: [
                        "Define one primary action and its final pose.",
                        "Generate the stable version with restrained camera and environment.",
                        "Add one supporting movement only when it improves the story."
                    ]
                },
                {
                    id: "camera-background",
                    title: "Hold the Background and Camera Still When Possible",
                    paragraphs: [
                        "A moving camera changes apparent size, angle, lighting and background geometry at the same time. That can be appropriate, but it makes identity review harder. For continuity-sensitive moments, a locked or gently controlled camera gives the model fewer relationships to reconstruct.",
                        "We apply the same principle to the environment. Unnecessary wind, moving objects and shifting light can pull attention away from the character and change fur edges. Once a stable take exists, intentional camera or environmental motion can be tested as a separate production choice."
                    ],
                    bullets: [
                        "Use a stable camera for identity-critical shots.",
                        "Keep background movement subordinate to the character action.",
                        "Change lighting or camera direction only when the story needs it."
                    ]
                },
                {
                    id: "reentry",
                    title: "Practical Takeaway: Limit Off-screen Exits and Re-entry",
                    paragraphs: [
                        "When a character disappears completely, the next frames must reconstruct its face, body and position without continuous visual evidence. We avoid unnecessary exits in shots that must preserve identity and keep at least the most important features visible whenever the composition allows.",
                        "If leaving and returning is essential, we often split the moment into separately approved shots and edit them together. The final review checks silhouette, face, age, scale, ears, paws and accessories. A smooth transition is not enough if the returning character is no longer the same."
                    ],
                    table: {
                        title: "Reduce reconstruction during the shot",
                        headers: [
                            "Production choice",
                            "Continuity risk",
                            "Safer option"
                        ],
                        rows: [
                            [
                                "Full off-screen exit",
                                "High",
                                "Keep part of the body visible or use a cut"
                            ],
                            [
                                "Fast orbiting camera",
                                "High",
                                "Use a stable angle for the identity-critical action"
                            ],
                            [
                                "One action in a fixed setting",
                                "Lower",
                                "Review start, middle and final frames"
                            ]
                        ]
                    }
                }
            ],
            faqs: [
                {
                    question: "Can a longer prompt guarantee character consistency?",
                    answer: "No. Clear references, restrained action, stable staging and systematic review are usually more dependable than adding uncontrolled instructions."
                },
                {
                    question: "Why compare more than the opening frame?",
                    answer: "A character may begin correctly and drift in age, face or scale during motion, especially after turns, occlusion or re-entry."
                },
                {
                    question: "Should the camera always be locked?",
                    answer: "No. Camera movement can serve the story, but a stable camera is a useful baseline when identity is the main production risk."
                }
            ]
        },
        ko: {
            ...koreanGuideBasics,
            title: "AI 영상에서 캐릭터 일관성 문제를 줄이는 방법",
            shortTitle: "AI 영상에서 캐릭터 일관성 문제를 줄이는 방법",
            description: "기준 이미지와 캐릭터의 나이, 크기, 얼굴을 유지하고 행동, 배경, 카메라와 화면 재등장을 단순하게 관리하는 실제 점검 방법입니다.",
            readTime: "약 9분",
            verdict: "캐릭터 일관성은 더 많은 정보를 넣을 때보다 지켜야 할 결정을 명확하게 줄일 때 좋아졌습니다. 하나의 기준 이미지, 하나의 단순한 행동과 안정적인 카메라가 불필요한 세부 지시보다 효과적입니다.",
            sections: [
                {
                    id: "reference",
                    title: "실제로 테스트한 것: 기준 이미지의 역할 하나로 정하기",
                    paragraphs: [
                        "기준 이미지는 무엇을 확인하기 위한 자료인지 분명해야 합니다. 정면에 가까운 캐릭터 이미지는 얼굴, 귀, 비율과 소품을 보여주고, 영상 프레임은 조명과 분위기를 보여줄 수 있습니다. 서로 다른 목적의 이미지를 한 장면에서 같은 기준처럼 섞지 않습니다.",
                        "First Shot이 승인되면 FourFeetz는 화면에 보이는 환경을 그대로 유지하고, 외형에 관한 판단은 기준 이미지가 담당하게 합니다. 영상 지시는 캐릭터가 다음에 무엇을 하는지 간결하게 적습니다. 새로운 외형 설명을 지나치게 반복하면 이미 프레임에 있는 근거와 경쟁해 의도하지 않은 재설계를 만들 수 있었습니다.",
                        "각 생성에서는 가장 중요한 공개 기준 이미지를 정하고 반드시 유지할 특징을 눈으로 확인합니다. 여기서는 검토 원칙만 공유하며 FourFeetz의 비공개 프롬프트와 전체 캐릭터 바이블은 공개하지 않습니다."
                    ],
                    note: "기준 이미지가 많다고 항상 안전한 것은 아닙니다. 나이, 각도, 털 색이나 비율이 다른 이미지는 여러 개의 정답처럼 작용할 수 있습니다."
                },
                {
                    id: "identity",
                    title: "세부 질감보다 나이·크기·얼굴을 먼저 지킵니다",
                    paragraphs: [
                        "시청자는 작은 털 질감보다 전체적인 나이와 비율을 먼저 알아봅니다. 머리와 몸의 비율, 눈 간격, 주둥이 길이, 귀 모양과 주변 물체에 대한 캐릭터 크기를 비교합니다. 털 색은 같아도 더 나이 들어 보이거나 키가 커지면 다른 캐릭터로 인식될 수 있습니다.",
                        "가장 좋은 한 프레임만 고르지 않고 시작, 중간과 마지막 화면을 확인합니다. 중심 얼굴 특징이 바뀐 경우에는 색 보정이나 선명도, 빠른 편집으로 숨기지 않고 해당 장면을 다시 만듭니다."
                    ],
                    bullets: [
                        "나이: 머리와 몸 비율, 얼굴의 부피와 기본 표정을 유지합니다.",
                        "크기: 환경과 다른 캐릭터에 대한 상대적 크기가 자연스럽게 이어집니다.",
                        "얼굴: 눈 간격, 주둥이, 귀와 알아볼 수 있는 실루엣이 바뀌지 않습니다."
                    ]
                },
                {
                    id: "simple-action",
                    title: "효과가 있었던 방법: 복잡한 연출 전에 행동 단순화하기",
                    paragraphs: [
                        "행동이 늘어날수록 신체 구조, 접촉과 타이밍을 새로 해결해야 합니다. 걷기, 뒤돌기, 점프, 소품 사용과 표정 변화를 한 클립에 넣으면 캐릭터가 다시 구성될 기회도 많아집니다. 한 장면에는 하나의 주된 행동을 둡니다.",
                        "호흡, 눈 깜빡임, 작은 시선 이동이나 체중 변화는 장면을 자연스럽게 만들 수 있습니다. 가장 단순한 버전에서 정체성이 유지된 뒤에만 보조 움직임을 추가하면 실패 원인을 구분하기 쉽습니다."
                    ],
                    steps: [
                        "하나의 주된 행동과 마지막 자세를 정합니다.",
                        "카메라와 환경 움직임을 줄인 안정적인 버전을 만듭니다.",
                        "이야기에 도움이 될 때만 보조 움직임을 하나씩 추가합니다."
                    ]
                },
                {
                    id: "camera-background",
                    title: "가능하면 배경과 카메라를 안정적으로 유지합니다",
                    paragraphs: [
                        "카메라가 움직이면 캐릭터의 겉보기 크기, 각도, 조명과 배경 구조가 동시에 달라집니다. 필요한 연출일 수 있지만 캐릭터 일관성을 확인하기는 어려워집니다. 정체성이 중요한 순간에는 고정되거나 절제된 카메라로 다시 구성해야 할 관계를 줄입니다.",
                        "배경도 같은 원칙을 적용합니다. 불필요한 바람, 움직이는 물체와 조명 변화는 캐릭터에서 시선을 빼앗고 털의 경계도 달라지게 합니다. 안정적인 결과를 확보한 뒤 카메라나 환경 움직임을 별도 선택으로 시험합니다."
                    ],
                    bullets: [
                        "정체성이 중요한 장면에는 안정적인 카메라를 사용합니다.",
                        "배경 움직임은 캐릭터의 주된 행동보다 약하게 유지합니다.",
                        "조명과 카메라 방향은 이야기상 필요할 때만 바꿉니다."
                    ]
                },
                {
                    id: "reentry",
                    title: "실전 핵심 정리: 화면 밖 이탈과 재등장 줄이기",
                    paragraphs: [
                        "캐릭터가 완전히 사라지면 다음 프레임은 연속된 시각 정보 없이 얼굴, 몸과 위치를 다시 구성해야 합니다. 정체성을 유지해야 하는 장면에서는 불필요한 이탈을 피하고, 구도가 허용하면 중요한 특징을 화면 안에 남깁니다.",
                        "나갔다가 돌아오는 행동이 꼭 필요하면 각각 승인한 별도 장면으로 나누어 편집하는 방법도 사용합니다. 최종 검토에서는 실루엣, 얼굴, 나이, 크기, 귀, 발과 소품을 확인하며 연결만 부드럽고 캐릭터가 달라진 결과는 사용하지 않습니다."
                    ],
                    table: {
                        title: "장면 안에서 다시 구성해야 할 정보를 줄입니다",
                        headers: [
                            "제작 선택",
                            "연속성 위험",
                            "더 안전한 선택"
                        ],
                        rows: [
                            [
                                "완전한 화면 밖 이탈",
                                "높음",
                                "몸 일부를 남기거나 컷으로 분리"
                            ],
                            [
                                "빠르게 회전하는 카메라",
                                "높음",
                                "정체성 핵심 행동은 안정적인 각도 사용"
                            ],
                            [
                                "고정된 환경의 한 가지 행동",
                                "낮음",
                                "시작, 중간과 마지막 프레임 확인"
                            ]
                        ]
                    }
                }
            ],
            faqs: [
                {
                    question: "프롬프트를 길게 쓰면 캐릭터 일관성이 보장되나요?",
                    answer: "아닙니다. 명확한 기준 이미지, 절제된 행동, 안정적인 구도와 체계적인 검토가 통제되지 않은 지시를 계속 추가하는 것보다 안정적입니다."
                },
                {
                    question: "왜 시작 화면 외에 중간과 마지막도 비교하나요?",
                    answer: "처음에는 맞아도 움직임, 가림이나 재등장 과정에서 나이, 얼굴과 크기가 달라질 수 있기 때문입니다."
                },
                {
                    question: "카메라는 항상 고정해야 하나요?",
                    answer: "아닙니다. 카메라 움직임은 이야기에 필요할 수 있지만, 정체성이 가장 큰 위험이라면 고정 카메라가 유용한 기준이 됩니다."
                }
            ]
        }
    },
    {
        slug: "seamless-loops-relaxing-ai-videos",
        hero: "/images/works/haru-relax-moments-ep03/final-sleeping-shot.webp",
        heroAlt: {
            en: "Published final sleeping frame from HARU Relaxing Moments",
            ko: "HARU Relaxing Moments에 공개된 마지막 수면 장면"
        },
        tags: [
            "Relaxing Video",
            "Seamless Loop",
            "AI Animation",
            "Editing"
        ],
        keywords: {
            en: [
                "seamless AI video loop",
                "relaxing AI video",
                "loop dissolve",
                "AI animation loop"
            ],
            ko: [
                "AI 영상 자연스러운 반복",
                "힐링 AI 영상",
                "반복 영상 디졸브",
                "AI 애니메이션 루프"
            ]
        },
        tools: [
            "AI Video",
            "CapCut"
        ],
        characters: [
            "HARU"
        ],
        en: {
            ...guideBasics,
            title: "How to Create Seamless Loops for Relaxing AI Videos",
            shortTitle: "How to Create Seamless Loops for Relaxing AI Videos",
            description: "How FourFeetz chooses restrained action, matching pose and light, a usable overlap and a short dissolve for relaxing AI video loops.",
            readTime: "8 min read",
            verdict: "A relaxing loop works when the viewer notices the mood rather than the restart. Small repeated motion, stable light and a carefully checked overlap are more dependable than forcing a dramatic action back to its first frame.",
            sections: [
                {
                    id: "micro-action",
                    title: "What We Tested: HARU’s Resting Micro-actions",
                    paragraphs: [
                        "For HARU relaxing videos, FourFeetz avoided large posture changes and built the performance around a comfortable resting pose, breathing, slow blinking and other micro-actions. These movements can return close to the starting condition. Walking across the frame, standing up or moving a prop creates a destination that is difficult to reverse invisibly.",
                        "We begin by asking whether the action can continue for several cycles without changing the story. If repetition makes the character appear trapped or mechanical, the action is not suitable. The motion should support the atmosphere, not become a puzzle the viewer waits to see reset."
                    ],
                    bullets: [
                        "Prefer breathing, blinking and small posture adjustments.",
                        "Avoid actions that permanently change position or props.",
                        "Keep secondary environmental motion gentle and consistent."
                    ]
                },
                {
                    id: "pose-light",
                    title: "What Went Wrong: Large Changes in Pose and Framing",
                    paragraphs: [
                        "The first and final loop regions do not need to be identical, but they must be compatible. We compare the character’s body angle, head height, ear position, paw placement and screen position. A large posture change becomes visible even under a soft transition.",
                        "Lighting is equally important. A moving highlight, shadow direction or sudden exposure change can reveal the loop before the body movement does. We use a stable camera and avoid unnecessary weather or light changes unless those changes are themselves designed as a repeating cycle."
                    ],
                    note: "A dissolve blends two frames; it does not correct a different body pose, facial identity or light direction."
                },
                {
                    id: "loop-region",
                    title: "Select the Loop Region After Watching the Full Take",
                    paragraphs: [
                        "We do not assume that the generated clip’s first and last frames are the best loop points. After generation, we look for two calm regions with similar posture, expression and motion direction. Trimming inward often removes the setup and ending where the largest changes occur.",
                        "The selected overlap must preserve the rhythm of breathing or environmental motion. We test several nearby in and out points at normal speed. The shortest loop is not always the best; a slightly longer section may make the repeated pattern less obvious."
                    ],
                    steps: [
                        "Watch the complete take and mark stable regions, not only exact frames.",
                        "Compare pose, expression, light and movement direction at both marks.",
                        "Test repeated playback before adding sound or final grading."
                    ]
                },
                {
                    id: "dissolve",
                    title: "What Worked: Finish the Loop in CapCut",
                    paragraphs: [
                        "FourFeetz finishes and tests the loop in CapCut. A short dissolve can smooth minor breathing, fur or lighting differences between compatible regions. If it is too long, the character may appear transparent or doubled. If it is too short, a positional jump remains visible. The overlap is adjusted while watching several repetitions, not a single transition.",
                        "When the overlap produces two faces, four ears or sliding paws, the source regions are too different. We choose new points or replace the shot rather than extending the dissolve. The edit should polish a structurally valid loop, not hide broken anatomy.",
                        "Not every generated take reached a perfect loop. Some were shortened because the final pose drifted; others needed different in and out points, a smaller dissolve or full replacement. Recording those limits is part of the FourFeetz production note, because CapCut can improve timing and continuity but cannot repair a changed face or broken body shape."
                    ],
                    table: {
                        title: "What a dissolve can and cannot solve",
                        headers: [
                            "Difference",
                            "Short dissolve",
                            "Better response"
                        ],
                        rows: [
                            [
                                "Small breathing or fur shift",
                                "Often useful",
                                "Fine-tune overlap length"
                            ],
                            [
                                "Large pose or head-position change",
                                "Creates ghosting",
                                "Choose new loop points"
                            ],
                            [
                                "Different face, ears or paws",
                                "Reveals duplication",
                                "Replace the failing source"
                            ]
                        ]
                    }
                },
                {
                    id: "quality-check",
                    title: "Practical Takeaway: Check Face, Ears, Paws and Name Tag",
                    paragraphs: [
                        "Repeated playback makes small identity errors more visible. We watch the face, ears, paws and name tag or collar through several cycles. We also check the background edges, shadow direction and any object that crosses the dissolve. A detail that changes once becomes a rhythmic flicker when looped.",
                        "Finally, we listen with the intended ambience. Audio should not contain a click, sudden volume change or event that exposes the restart. Visual and sound loops are reviewed together, but the source video must remain convincing without using sound to distract from a visible mismatch."
                    ],
                    bullets: [
                        "Face and age remain stable through the overlap.",
                        "Ears, paws and name tag do not double, disappear or switch position.",
                        "Lighting, background edges and audio ambience repeat without a noticeable jump."
                    ]
                }
            ],
            faqs: [
                {
                    question: "Does a seamless loop need identical first and last frames?",
                    answer: "Not necessarily. It needs compatible regions with similar pose, light and motion direction that can overlap without revealing a restart."
                },
                {
                    question: "How long should the dissolve be?",
                    answer: "There is no fixed duration. Use the shortest overlap that smooths small differences without creating visible ghosting or duplication."
                },
                {
                    question: "Which movements are easiest to loop?",
                    answer: "Breathing, blinking and other restrained cyclical motion are usually easier than walking, standing or moving a prop to a new position."
                }
            ]
        },
        ko: {
            ...koreanGuideBasics,
            title: "힐링 AI 영상을 자연스럽게 반복 재생하는 제작 방법",
            shortTitle: "힐링 AI 영상을 자연스럽게 반복 재생하는 제작 방법",
            description: "작은 행동, 자세와 조명 유지, 반복 구간 선택, 짧은 디졸브와 캐릭터 특징 점검으로 자연스러운 힐링 AI 영상 루프를 만드는 방법입니다.",
            readTime: "약 8분",
            verdict: "힐링 영상의 반복은 시청자가 재시작보다 분위기를 먼저 느낄 때 자연스럽습니다. 작은 움직임, 안정적인 조명과 세심하게 고른 겹침 구간이 큰 행동을 첫 프레임으로 억지로 되돌리는 것보다 효과적입니다.",
            sections: [
                {
                    id: "micro-action",
                    title: "실제로 테스트한 것: HARU의 편안한 미세 행동",
                    paragraphs: [
                        "HARU 릴렉스 영상은 큰 자세 변화를 피하고 편안히 쉬는 자세, 호흡, 느린 눈 깜빡임 같은 미세 행동을 중심으로 구성했습니다. 이런 움직임은 시작 상태와 가까운 지점으로 돌아올 수 있습니다. 화면을 가로질러 걷거나 일어서고 소품을 옮기는 행동은 되돌아가는 순간이 눈에 띕니다.",
                        "먼저 같은 행동이 여러 번 반복되어도 이야기의 상태가 바뀌지 않는지 확인합니다. 반복할수록 캐릭터가 갇혀 있거나 기계적으로 보이면 좋은 루프 행동이 아닙니다. 움직임은 분위기를 돕고 재시작을 찾게 만들지 않아야 합니다."
                    ],
                    bullets: [
                        "호흡, 눈 깜빡임과 작은 자세 변화를 우선합니다.",
                        "위치나 소품 상태를 영구적으로 바꾸는 행동은 피합니다.",
                        "배경의 보조 움직임도 작고 일정하게 유지합니다."
                    ]
                },
                {
                    id: "pose-light",
                    title: "문제가 생긴 방식: 자세와 구도를 크게 바꾸기",
                    paragraphs: [
                        "반복 구간의 처음과 끝이 완전히 같을 필요는 없지만 서로 연결 가능한 상태여야 합니다. 몸의 각도, 머리 높이, 귀 위치, 발의 접촉과 화면 속 위치를 비교합니다. 큰 자세 차이는 부드러운 전환을 사용해도 눈에 띕니다.",
                        "조명도 중요합니다. 하이라이트 위치, 그림자 방향이나 노출이 갑자기 바뀌면 신체 움직임보다 먼저 반복 지점을 드러냅니다. 안정적인 카메라를 사용하고, 반복 자체로 설계한 변화가 아니라면 불필요한 날씨와 조명 변화를 줄입니다."
                    ],
                    note: "디졸브는 두 프레임을 섞을 뿐이며, 다른 몸 자세와 얼굴 정체성 또는 조명 방향을 고쳐주지는 않습니다."
                },
                {
                    id: "loop-region",
                    title: "전체 영상을 본 뒤 반복 구간을 고릅니다",
                    paragraphs: [
                        "생성된 영상의 첫 프레임과 마지막 프레임이 가장 좋은 반복 지점이라고 가정하지 않습니다. 전체 영상을 본 뒤 자세, 표정과 움직임 방향이 비슷한 두 개의 잔잔한 구간을 찾습니다. 안쪽으로 잘라내면 변화가 큰 준비 동작과 마무리를 제외할 수 있습니다.",
                        "겹칠 구간은 호흡이나 배경 움직임의 리듬도 유지해야 합니다. 가까운 여러 시작점과 끝점을 정상 속도로 반복해 봅니다. 가장 짧은 루프보다 조금 긴 구간이 반복 패턴을 덜 눈에 띄게 만들 때도 있습니다."
                    ],
                    steps: [
                        "전체 영상을 보고 안정적인 한 프레임이 아니라 구간을 표시합니다.",
                        "두 지점의 자세, 표정, 조명과 움직임 방향을 비교합니다.",
                        "소리와 최종 색 보정을 넣기 전에 반복 재생을 시험합니다."
                    ]
                },
                {
                    id: "dissolve",
                    title: "효과가 있었던 방법: CapCut에서 루프 마무리하기",
                    paragraphs: [
                        "FourFeetz는 CapCut에서 최종 루프를 조립하고 반복 재생으로 확인합니다. 짧은 디졸브는 서로 연결 가능한 구간의 작은 호흡, 털이나 조명 차이를 부드럽게 만들 수 있습니다. 너무 길면 캐릭터가 투명해지거나 두 개로 보이고, 너무 짧으면 위치가 튀어 보입니다. 한 번의 전환이 아니라 여러 번 반복해서 보며 길이를 조정합니다.",
                        "겹치는 동안 얼굴이 두 개가 되거나 귀와 발이 늘어나고 미끄러지면 원본 구간의 차이가 너무 큰 것입니다. 디졸브를 더 길게 하지 않고 새로운 반복 지점을 고르거나 해당 장면을 교체합니다.",
                        "모든 생성 결과가 완벽한 루프로 이어진 것은 아닙니다. 마지막 자세가 달라진 클립은 길이를 줄였고, 일부는 시작점과 끝점을 다시 고르거나 디졸브를 짧게 조정했으며, 신체나 얼굴이 깨진 결과는 교체했습니다. CapCut은 타이밍과 연결을 보완하지만 달라진 얼굴과 잘못된 신체 형태까지 고칠 수는 없었습니다."
                    ],
                    table: {
                        title: "디졸브가 해결할 수 있는 차이",
                        headers: [
                            "차이",
                            "짧은 디졸브",
                            "더 나은 대응"
                        ],
                        rows: [
                            [
                                "작은 호흡이나 털 움직임",
                                "효과적일 수 있음",
                                "겹침 길이 미세 조정"
                            ],
                            [
                                "큰 자세 또는 머리 위치 변화",
                                "잔상이 생김",
                                "새 반복 지점 선택"
                            ],
                            [
                                "다른 얼굴, 귀 또는 발",
                                "중복이 드러남",
                                "실패한 원본 교체"
                            ]
                        ]
                    }
                },
                {
                    id: "quality-check",
                    title: "실전 핵심 정리: 얼굴·귀·발·이름표 점검하기",
                    paragraphs: [
                        "반복 재생에서는 작은 정체성 오류가 더 잘 보입니다. 여러 번 재생하면서 얼굴, 귀, 발과 이름표 또는 목걸이를 확인합니다. 배경 가장자리, 그림자 방향과 디졸브를 지나는 물체도 점검하며, 한 번의 변화가 반복되면 규칙적인 깜빡임처럼 보일 수 있습니다.",
                        "마지막으로 사용할 앰비언스와 함께 들어봅니다. 소리에 클릭, 갑작스러운 음량 변화나 재시작을 드러내는 사건이 없어야 합니다. 영상과 소리를 함께 검토하지만, 눈에 보이는 불일치를 소리로 가리지 않습니다."
                    ],
                    bullets: [
                        "겹침 구간에서 얼굴과 나이가 안정적으로 유지됩니다.",
                        "귀, 발과 이름표가 중복되거나 사라지고 위치가 바뀌지 않습니다.",
                        "조명, 배경 가장자리와 앰비언스가 눈에 띄는 끊김 없이 반복됩니다."
                    ]
                }
            ],
            faqs: [
                {
                    question: "첫 프레임과 마지막 프레임이 완전히 같아야 하나요?",
                    answer: "반드시 같을 필요는 없습니다. 자세, 조명과 움직임 방향이 비슷해 재시작을 드러내지 않고 겹칠 수 있는 구간이면 됩니다."
                },
                {
                    question: "디졸브 길이는 얼마나 길어야 하나요?",
                    answer: "고정된 정답은 없습니다. 잔상과 중복을 만들지 않으면서 작은 차이를 부드럽게 만드는 가장 짧은 겹침을 사용합니다."
                },
                {
                    question: "어떤 움직임이 반복하기 쉬운가요?",
                    answer: "호흡과 눈 깜빡임 같은 작고 순환적인 움직임이 걷기, 일어서기나 소품을 새 위치로 옮기는 행동보다 반복하기 쉽습니다."
                }
            ]
        }
    }
];
const productionExampleLinks = {
    "extend-ai-video-scenes-google-flow": {
        en: [
            {
                label: "Production Example",
                title: "HARU — Snowy Hearth Nap",
                href: "/works/haru-snowy-hearth-nap"
            }
        ],
        ko: [
            {
                label: "실제 제작 영상",
                title: "HARU — Snowy Hearth Nap",
                href: "/works/haru-snowy-hearth-nap"
            }
        ]
    },
    "common-ai-video-generation-failures": {
        en: [
            {
                label: "Character Library",
                title: "Explore FourFeetz Characters",
                href: "/characters"
            }
        ],
        ko: [
            {
                label: "캐릭터 라이브러리",
                title: "FourFeetz 캐릭터 보기",
                href: "/ko/characters"
            }
        ]
    },
    "create-ai-shorts-9-16-from-start": {
        en: [
            {
                label: "Character Example",
                title: "Meet HARU",
                href: "/characters/haru"
            }
        ],
        ko: [
            {
                label: "캐릭터 사례",
                title: "HARU 캐릭터 보기",
                href: "/characters/haru"
            }
        ]
    },
    "reduce-character-inconsistency-ai-video": {
        en: [
            {
                label: "Character Example",
                title: "Meet HARU",
                href: "/characters/haru"
            }
        ],
        ko: [
            {
                label: "캐릭터 사례",
                title: "HARU 캐릭터 보기",
                href: "/characters/haru"
            }
        ]
    },
    "seamless-loops-relaxing-ai-videos": {
        en: [
            {
                label: "Production Example",
                title: "HARU — Snowy Hearth Nap",
                href: "/works/haru-snowy-hearth-nap"
            },
            {
                label: "Related Character",
                title: "Meet HARU",
                href: "/characters/haru"
            }
        ],
        ko: [
            {
                label: "실제 제작 영상",
                title: "HARU — Snowy Hearth Nap",
                href: "/works/haru-snowy-hearth-nap"
            },
            {
                label: "관련 캐릭터",
                title: "HARU 캐릭터 보기",
                href: "/characters/haru"
            }
        ]
    }
};
function createArticle(seed, language) {
    const copy = seed[language];
    const guideLinks = guides.filter((entry)=>entry.slug !== seed.slug).map((entry)=>({
            label: language === "ko" ? "관련 제작 가이드" : "Related Production Guide",
            title: entry[language].shortTitle,
            href: `${language === "ko" ? "/ko" : ""}/insights/${entry.slug}`
        }));
    const related = [
        ...productionExampleLinks[seed.slug]?.[language] ?? [],
        ...guideLinks
    ].slice(0, 4);
    return {
        slug: seed.slug,
        ...copy,
        hero: seed.hero,
        heroAlt: seed.heroAlt[language],
        heroFit: seed.heroFit,
        heroPosition: seed.heroPosition,
        published,
        updated: seed.updated ?? published,
        tags: seed.tags,
        keywords: seed.keywords[language],
        tools: seed.tools,
        characters: seed.characters,
        related
    };
}
const existingProductionGuides = Object.fromEntries(guides.map((seed)=>[
        seed.slug,
        {
            en: createArticle(seed, "en"),
            ko: createArticle(seed, "ko")
        }
    ]));
const newProductionGuides = {
    ...existingProductionGuides,
    ...__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$experienceProductionGuides$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["experienceProductionGuides"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$studioWorkflowInsights$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["studioWorkflowInsights"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$recentProductionExperiences$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["recentProductionExperiences"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$petMemoryProductionExperiences$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["petMemoryProductionExperiences"],
    ...__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$protofaceWorkflowInsights$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["protofaceWorkflowInsights"]
};
function isNewProductionGuideSlug(slug) {
    return newProductionGuideSlugs.includes(slug);
}
function getNewProductionGuide(slug, language) {
    return isNewProductionGuideSlug(slug) ? newProductionGuides[slug][language] : undefined;
}
function createNewProductionGuideMetadata(slug, language) {
    const article = newProductionGuides[slug][language];
    const englishPath = `/insights/${slug}`;
    const koreanPath = `/ko/insights/${slug}`;
    const path = language === "ko" ? koreanPath : englishPath;
    const title = `${article.seoTitle ?? article.title} | FourFeetz`;
    return {
        title: {
            absolute: title
        },
        description: article.description,
        alternates: language === "ko" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$localization$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["languageAlternates"])(englishPath, koreanPath) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$localization$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["englishLanguageAlternates"])(englishPath, koreanPath),
        openGraph: {
            type: "article",
            siteName: "FourFeetz Studios",
            title,
            description: article.description,
            url: path,
            locale: language === "ko" ? "ko_KR" : "en_US",
            alternateLocale: [
                language === "ko" ? "en_US" : "ko_KR"
            ],
            images: [
                {
                    url: article.hero,
                    alt: article.heroAlt
                }
            ]
        },
        twitter: {
            card: "summary_large_image",
            title,
            description: article.description,
            images: [
                article.hero
            ]
        }
    };
}
}),
"[project]/lib/petBusinessServices.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getPetIndustryService",
    ()=>getPetIndustryService,
    "petIndustryServices",
    ()=>petIndustryServices,
    "petServiceSlugs",
    ()=>petServiceSlugs,
    "petVideoLandingMetadata",
    ()=>petVideoLandingMetadata,
    "videoPricingPackages",
    ()=>videoPricingPackages
]);
const petServiceSlugs = [
    "personal-pet-video",
    "pet-video",
    "grooming-hotel",
    "pet-products",
    "veterinary",
    "pet-funeral"
];
const videoPricingPackages = [
    {
        name: "STANDARD",
        price: "99,000원",
        rootFeatures: [
            "AI 맞춤 영상 1장면",
            "1장면 중심의 최대 15초 영상",
            "16:9 또는 9:16 중 한 가지",
            "배경음악",
            "간단한 문구",
            "Full HD",
            "제공 개수 1개",
            "작업일 2일",
            "수정 1회"
        ],
        detailFeatures: [
            "1장면",
            "최대 15초",
            "9:16 또는 16:9 중 한 가지",
            "배경음악·간단한 문구",
            "수정 1회",
            "작업일 2일"
        ]
    },
    {
        name: "DELUXE",
        price: "199,000원",
        rootFeatures: [
            "AI 스토리 영상 2장면",
            "2장면 구성의 최대 30초 영상",
            "16:9 또는 9:16 중 한 가지",
            "배경음악",
            "간단한 문구",
            "Full HD",
            "제공 개수 1개",
            "작업일 4일",
            "수정 2회"
        ],
        detailFeatures: [
            "2장면",
            "최대 30초",
            "9:16 또는 16:9 중 한 가지",
            "배경음악·간단한 문구",
            "수정 2회",
            "작업일 4일"
        ]
    },
    {
        name: "PREMIUM",
        price: "299,000원",
        rootFeatures: [
            "AI 스토리 영상 최대 5장면",
            "최대 5장면 구성의 최대 45초 영상",
            "16:9 또는 9:16 중 한 가지",
            "배경음악",
            "간단한 문구",
            "Full HD",
            "제공 개수 1개",
            "작업일 6일",
            "수정 3회"
        ],
        detailFeatures: [
            "최대 5장면",
            "최대 45초",
            "9:16 또는 16:9 중 한 가지",
            "배경음악·간단한 문구",
            "수정 3회",
            "작업일 6일"
        ]
    }
];
const petIndustryServices = [
    {
        slug: "grooming-hotel",
        cardTitle: "애견미용실·호텔",
        cardDescription: "매장의 분위기, 미용 전후의 인상과 돌봄 서비스를 짧은 세로 영상으로 소개합니다.",
        cardBadge: "실제 영상 예시",
        title: "애견미용실·호텔을 위한 AI 홍보영상",
        description: "매장의 분위기와 서비스를 짧고 인상적인 세로 영상으로 소개해 보세요.",
        image: "/images/services/pet-grooming-hotel-cover.webp",
        imageAlt: "밝고 따뜻한 애견미용실에서 편안하게 쉬는 갈색 푸들",
        imageLabel: "애견미용실·호텔 SNS 홍보영상 예시",
        eyebrow: "Pet Grooming & Hotel",
        intro: "첫 방문 전 고객은 사진 몇 장만으로 매장의 청결함, 반려견이 머무는 분위기와 서비스의 차이를 판단하기 어렵습니다. 세로형 홍보영상은 공간의 인상, 예약 포인트와 핵심 서비스를 한 흐름으로 보여 주어 릴스·쇼츠·네이버 클립처럼 짧은 채널에서도 매장의 장점을 빠르게 이해하게 합니다.",
        reasonTitle: "짧은 영상으로 안심과 예약 이유를 함께 전합니다",
        reason: [
            "미용실은 스타일과 세심한 케어를, 호텔은 편안한 공간과 돌봄 방식을 보여 주는 것이 중요합니다. 실제 매장 사진이나 제공 자료가 있다면 이를 우선 활용하고, 자료가 부족한 경우에는 매장 분위기에 맞는 AI 장면을 구성해 핵심 메시지를 보완할 수 있습니다.",
            "상호, 로고, 연락처와 예약 유도 문구를 영상 안에 자연스럽게 배치해 시청이 문의로 이어지도록 설계합니다. 실제 제공 서비스와 시설 범위를 상담 단계에서 확인하여 과장된 장면이나 사실과 다른 표현은 사용하지 않습니다."
        ],
        recommended: [
            {
                title: "첫인상",
                description: "외관이나 밝은 실내 분위기로 매장의 성격을 빠르게 전달합니다."
            },
            {
                title: "서비스 포인트",
                description: "미용, 목욕, 호텔링 등 실제 제공 항목을 짧은 장면과 자막으로 정리합니다."
            },
            {
                title: "안심 정보",
                description: "운영 시간, 예약 방식, 상담 연락처처럼 방문 결정에 필요한 정보를 보여 줍니다."
            },
            {
                title: "예약 유도",
                description: "마지막 화면에 상호·로고·연락처와 행동 문구를 명확히 배치합니다."
            }
        ],
        trustTitle: "고객이 확인하고 싶은 신뢰 요소",
        trust: [
            "청결하고 정돈된 공간",
            "반려견을 편안하게 대하는 분위기",
            "실제 제공 서비스와 이용 조건",
            "찾기 쉬운 연락처와 예약 방법"
        ],
        channels: [
            "인스타그램 릴스",
            "네이버 클립·플레이스",
            "유튜브 쇼츠",
            "틱톡",
            "카카오톡·문자 홍보"
        ],
        deliverables: [
            "9:16 세로형 홍보영상",
            "업체 상호·로고·연락처 적용",
            "매장 분위기에 맞춘 문구와 음악",
            "자막 및 예약 유도 화면",
            "16:9 가로형 영상 추가 선택 가능"
        ],
        process: [
            {
                title: "상담 및 자료 전달",
                description: "매장 정보, 사진·영상, 로고와 원하는 분위기를 확인합니다."
            },
            {
                title: "견적·계약 및 계약금",
                description: "길이, 장면 수, 사용 채널과 수정 범위를 정한 뒤 진행합니다."
            },
            {
                title: "영상 제작",
                description: "합의한 구성에 따라 장면 생성, 편집, 자막과 음악 작업을 진행합니다."
            },
            {
                title: "시안 확인 및 수정",
                description: "시안을 공유하고 계약에 포함된 범위에서 필요한 수정을 반영합니다."
            },
            {
                title: "잔금 결제 후 납품",
                description: "최종 확인과 잔금 결제 후 게시 가능한 파일을 전달합니다."
            }
        ],
        faqs: [
            {
                question: "업체 사진이 없어도 제작 가능한가요?",
                answer: "가능합니다. 매장의 실제 정보와 원하는 분위기를 바탕으로 AI 장면을 구성할 수 있습니다. 다만 실제 시설로 오해할 수 있는 표현은 피하고, 보유한 로고나 공간 사진이 있다면 함께 사용하는 편이 매장 고유성을 높이는 데 도움이 됩니다."
            },
            {
                question: "상호·로고·전화번호를 넣을 수 있나요?",
                answer: "네. 상호, 로고, 전화번호, 주소, 예약 링크 등 필요한 정보를 영상의 시작·중간·마지막 화면에 맞춰 배치할 수 있습니다."
            },
            {
                question: "인스타그램과 네이버 클립에 바로 올릴 수 있나요?",
                answer: "기본 결과물은 9:16 세로형으로 제작해 릴스, 쇼츠, 네이버 클립 등 주요 숏폼 채널에 게시하기 좋게 전달합니다. 플랫폼별 길이 제한이나 문구 차이는 상담 시 확인합니다."
            },
            {
                question: "수정은 어떻게 진행되나요?",
                answer: "초기 견적과 계약에서 시안 확인 단계, 포함 수정 횟수와 범위를 안내합니다. 확정된 기획을 크게 바꾸는 추가 장면이나 전면 재제작은 별도 협의가 필요할 수 있습니다."
            },
            {
                question: "가로형 영상도 제작 가능한가요?",
                answer: "네. 홈페이지, 유튜브 일반 영상이나 매장 디스플레이를 위한 16:9 가로형 결과물을 추가로 선택할 수 있습니다."
            }
        ],
        finalTitle: "우리 매장만의 홍보영상을 만들어 보세요.",
        finalDescription: "업종과 매장 분위기에 맞는 영상 구성을 상담해 드립니다.",
        video: {
            src: "/videos/services/pet-grooming-hotel-promo.mp4",
            poster: "/images/services/pet-grooming-hotel-cover.webp",
            label: "애견미용실·호텔 SNS 홍보영상 예시",
            note: "본 영상은 AI를 활용해 제작한 포트폴리오 샘플입니다.",
            duration: "PT24.45S",
            durationLabel: "24.45초",
            uploadDate: "2026-08-17"
        },
        additionalVideos: [
            {
                src: "/videos/services/pet-hotel-promo-0907.mp4",
                poster: "/images/services/pet-hotel-promo-0907-poster.webp",
                label: "펫호텔 SNS 홍보영상",
                note: "따뜻하고 편안한 돌봄 분위기를 세로형 숏폼으로 구성한 AI 포트폴리오 샘플입니다.",
                duration: "PT24.87S",
                durationLabel: "24.87초",
                uploadDate: "2026-09-07"
            }
        ]
    },
    {
        slug: "pet-products",
        cardTitle: "애견용품 브랜드·쇼핑몰",
        cardDescription: "제품의 쓰임, 차별점과 구매 포인트가 한눈에 보이는 숏폼 광고를 기획합니다.",
        cardBadge: "서비스 안내",
        title: "애견용품 브랜드·쇼핑몰 AI 홍보영상",
        description: "제품의 특징을 반려생활의 장면과 연결해 이해하기 쉬운 구매 콘텐츠로 만듭니다.",
        image: "/images/resources/character-consistency-prompt-pack-detail.png",
        imageAlt: "중립적인 색상의 카드와 소재 견본을 정돈해 놓은 FourFeetz 디자인 예시",
        imageLabel: "서비스 예시 이미지",
        eyebrow: "Pet Products & Commerce",
        intro: "온라인 쇼핑에서 고객은 짧은 시간 안에 제품이 무엇인지, 어떤 상황에 쓰는지, 기존 선택지와 무엇이 다른지를 판단합니다. 정지 이미지 중심의 상세페이지에 짧은 영상이 더해지면 소재의 인상, 사용 순서, 크기감과 핵심 혜택을 순서 있게 보여 줄 수 있어 광고와 상품 페이지 사이의 메시지도 일관되게 유지할 수 있습니다.",
        reasonTitle: "제품 설명을 반려생활의 사용 장면으로 바꿉니다",
        reason: [
            "사료, 간식, 산책용품, 의류, 장난감과 생활용품은 강조할 정보가 서로 다릅니다. 제품 사진과 패키지, 로고, 필수 표기 문구를 먼저 확인한 뒤 문제 상황, 제품 등장, 사용 이점, 구매 유도의 흐름으로 영상을 설계합니다. 실물 자료가 충분하면 실제 이미지를 중심에 두고 AI는 배경이나 전환처럼 보조적인 범위에서 활용합니다.",
            "효능이나 안전성을 입증되지 않은 방식으로 단정하지 않으며, 원료·규격·인증·배송 조건처럼 사실 확인이 가능한 정보만 자막에 반영합니다. 현재 페이지의 이미지는 특정 상품이나 고객 사례가 아닌 FourFeetz의 기존 디자인 자산을 활용한 서비스 예시입니다."
        ],
        recommended: [
            {
                title: "고객 상황 제시",
                description: "산책, 급여, 놀이, 휴식 등 제품이 필요한 순간을 짧게 보여 줍니다."
            },
            {
                title: "제품 집중 화면",
                description: "패키지, 형태, 색상과 사용 방법이 잘 보이도록 시선을 모읍니다."
            },
            {
                title: "구매 근거 정리",
                description: "소재, 규격, 관리법과 검증 가능한 장점을 읽기 쉬운 자막으로 구성합니다."
            },
            {
                title: "판매 채널 연결",
                description: "브랜드명, 쇼핑몰 주소, 검색어 또는 프로모션 정보를 마지막에 안내합니다."
            }
        ],
        trustTitle: "구매 전환을 돕는 신뢰 요소",
        trust: [
            "실제 제품과 일치하는 패키지·색상",
            "검증 가능한 소재·규격 정보",
            "과장하지 않은 사용 장면",
            "명확한 구매처·배송·문의 안내"
        ],
        channels: [
            "인스타그램 릴스·광고",
            "유튜브 쇼츠",
            "틱톡",
            "스마트스토어·자사몰 상세페이지",
            "카카오톡 채널·라이브커머스 예고"
        ],
        deliverables: [
            "9:16 제품 홍보영상",
            "브랜드 로고·패키지·구매 문구 적용",
            "제품별 핵심 메시지와 자막",
            "쇼핑몰 링크 유도용 엔드카드",
            "캠페인별 짧은 변형본 별도 협의"
        ],
        process: [
            {
                title: "제품 자료 검토",
                description: "제품 사진, 상세 정보, 타깃 고객과 금지 표현을 함께 확인합니다."
            },
            {
                title: "콘셉트와 견적 확정",
                description: "판매 채널과 광고 목적에 맞춰 길이, 장면, 납품 규격을 정합니다."
            },
            {
                title: "스토리보드·문구 확인",
                description: "제작 전에 핵심 장면과 사실 표기 문구를 브랜드와 맞춥니다."
            },
            {
                title: "제작 및 시안 검수",
                description: "영상, 편집, 음악과 자막을 구성하고 제품 표현의 정확성을 검수합니다."
            },
            {
                title: "수정·채널별 납품",
                description: "합의한 수정을 반영한 뒤 게시 채널에 맞는 최종 파일을 전달합니다."
            }
        ],
        faqs: [
            {
                question: "제품을 보내야 하나요?",
                answer: "고해상도 제품 사진과 패키지 자료만으로 가능한 구성도 있습니다. 질감, 사용 과정이나 실제 크기를 정밀하게 보여 줘야 한다면 촬영 자료 또는 제품 제공 방식이 필요한지 상담에서 안내합니다."
            },
            {
                question: "상세페이지에도 영상을 넣을 수 있나요?",
                answer: "가능합니다. 쇼핑몰이 지원하는 파일 형식과 용량을 확인해 세로형 또는 가로형 결과물을 협의할 수 있습니다."
            },
            {
                question: "제품 효능 문구도 만들어 주나요?",
                answer: "제공된 공식 자료를 바탕으로 읽기 쉬운 문구를 제안하지만, 확인되지 않은 효능이나 의학적 표현은 만들지 않습니다. 최종 표기 책임과 검수 절차도 제작 전에 협의합니다."
            },
            {
                question: "여러 상품을 한 영상에 넣을 수 있나요?",
                answer: "가능하지만 짧은 영상에서 정보가 과해질 수 있습니다. 대표 제품 중심의 브랜드 영상 또는 제품별 시리즈 중 목적에 맞는 구성을 제안합니다."
            },
            {
                question: "광고용 짧은 버전도 필요한데 가능한가요?",
                answer: "기본 영상에서 핵심 장면을 추려 6초·10초 등 짧은 변형본을 만드는 방식은 원본 기획과 함께 별도 견적할 수 있습니다."
            }
        ],
        finalTitle: "제품의 장점을 스크롤 안에서 이해시키세요.",
        finalDescription: "판매 채널, 제품 자료와 광고 목적에 맞는 영상 구성을 함께 설계합니다."
    },
    {
        slug: "veterinary",
        cardTitle: "동물병원",
        cardDescription: "진료 범위를 과장하지 않고 병원의 안내, 청결과 보호자 안심 요소를 차분하게 전합니다.",
        cardBadge: "서비스 안내",
        title: "동물병원을 위한 AI 홍보영상 제작",
        description: "보호자가 방문 전에 확인해야 할 정보를 정확하고 차분한 영상으로 안내합니다.",
        image: "/images/insights/production/character-consistency-family.png",
        imageAlt: "밝고 정돈된 스튜디오에서 여러 동물 캐릭터가 나란히 있는 FourFeetz 제작 장면",
        imageLabel: "서비스 예시 이미지",
        eyebrow: "Veterinary Communication",
        intro: "동물병원을 찾는 보호자는 화려한 광고보다 진료 범위, 위치, 운영 시간, 예약 방법과 반려동물을 대하는 태도를 먼저 확인합니다. 짧은 안내 영상은 홈페이지와 플레이스에 흩어진 정보를 한 번에 정리하고, 처음 방문하는 보호자가 어디로 연락하고 무엇을 준비해야 하는지 이해하도록 도울 수 있습니다.",
        reasonTitle: "의료 광고가 아니라 정확한 방문 안내에서 시작합니다",
        reason: [
            "병원 영상은 실제 시설, 의료진과 제공 진료에 근거해야 합니다. 대기 공간, 접수 흐름, 진료 시간, 주차와 예약 안내처럼 확인 가능한 내용을 중심으로 구성하고, AI 이미지는 실제 병원이나 의료행위로 오인되지 않는 설명용 장면과 그래픽에 한정합니다. 치료 결과를 보장하거나 불안을 자극하는 연출은 사용하지 않습니다.",
            "현재 사용한 이미지는 병원 사진이 아니라 밝음, 정돈, 다양한 반려동물을 존중하는 태도를 표현하기 위해 선택한 FourFeetz의 기존 제작 이미지입니다. 페이지와 결과물에서는 이를 ‘서비스 예시 이미지’로 명확히 구분하고 실제 고객 사례처럼 소개하지 않습니다."
        ],
        recommended: [
            {
                title: "병원 기본 안내",
                description: "진료 동물, 진료 과목, 운영 시간과 위치를 간결하게 정리합니다."
            },
            {
                title: "방문 준비 정보",
                description: "예약 여부, 내원 시 준비물, 주차·접수 방법처럼 실용적인 정보를 안내합니다."
            },
            {
                title: "공간과 응대 원칙",
                description: "실제 제공 자료를 바탕으로 청결 관리와 보호자 소통 방식을 보여 줍니다."
            },
            {
                title: "문의 연결",
                description: "응급·야간 진료 여부를 정확히 구분하고 대표 전화나 예약 채널로 연결합니다."
            }
        ],
        trustTitle: "의료 정보에서 지켜야 할 신뢰 요소",
        trust: [
            "실제 진료 범위와 운영 정보",
            "의료진·시설 자료의 정확한 출처",
            "치료 효과를 단정하지 않는 문구",
            "응급·야간·예약 조건의 명확한 구분"
        ],
        channels: [
            "병원 홈페이지",
            "네이버 플레이스·클립",
            "인스타그램 릴스",
            "유튜브 쇼츠",
            "카카오톡 채널·내원 안내 메시지"
        ],
        deliverables: [
            "9:16 병원 안내영상",
            "병원명·로고·대표 연락처 적용",
            "진료·운영 정보 자막 구성",
            "차분한 배경음과 읽기 쉬운 화면",
            "홈페이지용 16:9 버전 추가 협의"
        ],
        process: [
            {
                title: "사실 자료 확인",
                description: "진료 범위, 의료진, 운영 시간과 광고상 주의 문구를 병원 자료로 확인합니다."
            },
            {
                title: "보호자 동선 기획",
                description: "검색부터 예약·내원까지 보호자가 필요한 정보 순서로 장면을 설계합니다."
            },
            {
                title: "표현·견적 승인",
                description: "사용할 실제 사진, 설명용 이미지, 자막과 납품 범위를 확정합니다."
            },
            {
                title: "영상 제작과 의료 정보 검수",
                description: "초안 제작 후 병원 측이 명칭, 수치와 오인 가능성을 직접 확인합니다."
            },
            {
                title: "수정 후 최종 전달",
                description: "승인된 수정 사항을 반영하고 채널별 게시 파일을 전달합니다."
            }
        ],
        faqs: [
            {
                question: "실제 병원 사진이 꼭 필요한가요?",
                answer: "실제 공간과 의료진을 소개하려면 병원에서 제공하고 사용 권한을 확인한 사진이 필요합니다. 사진이 부족한 경우에는 로고, 텍스트와 중립적인 설명 그래픽 중심으로 구성하며 AI 장면을 실제 시설처럼 표현하지 않습니다."
            },
            {
                question: "수술이나 치료 장면도 만들 수 있나요?",
                answer: "실제 의료행위로 오해할 수 있는 AI 재현은 권장하지 않습니다. 필요한 경우 병원이 권리를 가진 실제 자료의 사용 가능성과 관련 규정을 먼저 검토해야 합니다."
            },
            {
                question: "진료 과목을 모두 넣을 수 있나요?",
                answer: "가능하지만 짧은 영상에서는 핵심 진료와 보호자가 자주 찾는 정보를 우선하는 편이 이해하기 쉽습니다. 전체 목록은 홈페이지나 플레이스 링크로 이어지게 구성할 수 있습니다."
            },
            {
                question: "의료 광고 관련 문구는 누가 확인하나요?",
                answer: "FourFeetz는 제공된 자료를 바탕으로 표현을 정리하고 과장 문구를 피하지만, 최종 의료 정보와 광고 규정 준수 여부는 병원 측 확인·승인을 거쳐야 합니다."
            },
            {
                question: "정기적인 안내 영상도 만들 수 있나요?",
                answer: "휴진, 예방 일정, 계절별 주의사항처럼 반복 안내가 필요하다면 공통 디자인을 정하고 주제별 시리즈로 운영하는 방식을 상담할 수 있습니다."
            }
        ],
        finalTitle: "보호자가 안심하고 방문할 수 있는 정보를 전하세요.",
        finalDescription: "병원의 실제 진료와 운영 원칙에 맞는 정확한 영상 구성을 상담합니다."
    },
    {
        slug: "pet-funeral",
        cardTitle: "반려동물 장례식장",
        cardDescription: "따뜻한 추억, 존중과 위로를 중심으로 절차와 상담 정보를 절제해 안내합니다.",
        cardBadge: "서비스 안내",
        title: "반려동물 장례식장 AI 안내영상",
        description: "보호자의 마음을 존중하며 필요한 절차와 공간의 태도를 차분하게 전달합니다.",
        image: "/images/insights/haru-luna-rainy-window-02-rain-watching.webp",
        imageAlt: "비 오는 창가에서 강아지와 고양이가 조용히 함께 머무는 따뜻한 실내 장면",
        imageLabel: "서비스 예시 이미지",
        eyebrow: "Pet Memorial & Care",
        intro: "반려동물과의 이별을 준비하는 보호자는 자극적인 홍보보다 장례 절차, 이용 시간, 이동 지원, 개별 추모 방식과 상담 창구를 조용히 확인하고 싶어 합니다. 잘 구성된 안내영상은 복잡한 정보를 서두르지 않는 속도로 전달하고, 시설이 생명을 존중하는 방식과 보호자를 대하는 태도를 보여 주는 역할을 합니다.",
        reasonTitle: "설득보다 존중과 명확한 안내가 먼저입니다",
        reason: [
            "영상은 직접적인 죽음이나 장례 장면을 재현하지 않고, 따뜻한 빛, 창가, 손글씨 메시지, 추억을 떠올리는 사물처럼 간접적인 상징을 사용합니다. 귀엽거나 장난스러운 캐릭터 연출, 공포나 슬픔을 과도하게 자극하는 음악과 문구는 배제하고 차분한 화면 전환과 충분한 읽기 시간을 둡니다.",
            "실제 시설의 위치, 허가·등록 정보, 장례 절차, 유골 인도 방식, 비용 안내 원칙과 상담 가능 시간은 업체가 제공한 자료로만 표시합니다. 현재 이미지는 특정 장례식장이나 실제 고객 사례가 아니라 위로와 동행의 정서를 표현한 FourFeetz의 서비스 예시 이미지입니다."
        ],
        recommended: [
            {
                title: "조용한 시작",
                description: "따뜻한 추억과 존중을 연상시키는 차분한 장면으로 보호자의 감정을 배려합니다."
            },
            {
                title: "절차 안내",
                description: "상담, 이동, 추모, 장례와 인도까지 실제 제공 절차를 쉬운 순서로 설명합니다."
            },
            {
                title: "확인 가능한 정보",
                description: "시설 위치, 운영 시간, 개별 진행 여부와 비용 안내 방식을 정확히 표기합니다."
            },
            {
                title: "상담 연결",
                description: "급하게 결정하도록 재촉하지 않고 전화·메시지 상담 방법을 마지막에 안내합니다."
            }
        ],
        trustTitle: "보호자가 필요로 하는 신뢰 요소",
        trust: [
            "허가·등록과 실제 시설 정보",
            "절차·비용·인도 방식의 투명한 안내",
            "개별 추모와 유골 관리 원칙",
            "과장·공포·감정 압박이 없는 표현"
        ],
        channels: [
            "업체 홈페이지 안내 페이지",
            "네이버 플레이스",
            "유튜브 안내영상",
            "인스타그램의 차분한 정보 콘텐츠",
            "카카오톡 상담 전 안내"
        ],
        deliverables: [
            "9:16 차분한 안내영상",
            "업체명·로고·상담 연락처 적용",
            "절차와 운영 정보 자막",
            "절제된 음악과 부드러운 화면 전환",
            "홈페이지용 가로형 안내영상 추가 협의"
        ],
        process: [
            {
                title: "운영 원칙과 표현 기준 상담",
                description: "시설 정보, 절차, 보호자 응대 원칙과 사용하지 않을 표현을 먼저 확인합니다."
            },
            {
                title: "안내 순서·견적 제안",
                description: "보호자가 실제로 묻는 순서에 따라 영상 길이와 장면 구성을 제안합니다."
            },
            {
                title: "문구와 정서 톤 사전 승인",
                description: "사실 정보와 위로 문구, 음악 방향을 제작 전에 세심하게 맞춥니다."
            },
            {
                title: "제작 및 전체 흐름 검수",
                description: "장면의 속도, 자막 가독성과 감정적으로 불편한 요소가 없는지 확인합니다."
            },
            {
                title: "수정·최종 납품",
                description: "업체의 사실 확인과 피드백을 반영한 뒤 게시 파일을 전달합니다."
            }
        ],
        faqs: [
            {
                question: "실제 장례 장면 없이도 안내가 가능한가요?",
                answer: "가능합니다. 공간의 일부, 추모 소품, 차분한 자연과 텍스트 중심으로 절차를 설명할 수 있습니다. 직접적인 장면을 보여 주지 않아도 필요한 정보와 운영 태도를 충분히 전달하도록 구성합니다."
            },
            {
                question: "AI 동물 캐릭터를 사용하나요?",
                answer: "이 업종에서는 귀엽거나 장난스러운 캐릭터 연출을 기본적으로 사용하지 않습니다. 필요하더라도 특정 반려동물의 죽음을 재현하지 않고, 보호자의 동의와 서비스의 정서적 맥락을 우선해 매우 제한적으로 검토합니다."
            },
            {
                question: "비용 정보를 영상에 넣을 수 있나요?",
                answer: "업체가 공식적으로 제공하고 변동 조건을 명확히 설명할 수 있는 정보라면 가능합니다. 오해가 없도록 포함 항목과 별도 비용, 최신 확인 경로를 함께 안내하는 방식을 권합니다."
            },
            {
                question: "24시간 상담 여부도 표시할 수 있나요?",
                answer: "실제로 운영되는 상담 시간과 연락 방식을 정확히 확인한 뒤 표시합니다. 상시 대응이 아닌 경우에는 가능한 시간대를 분명히 안내합니다."
            },
            {
                question: "홈페이지 첫 화면에 사용할 수 있나요?",
                answer: "가능합니다. 자동 재생 여부와 소리 사용, 접근성, 페이지 로딩을 고려해 짧은 가로형 또는 무음 배경용 별도 편집이 필요한지 상담에서 구분합니다."
            }
        ],
        finalTitle: "따뜻한 기억을 존중하는 안내를 준비하세요.",
        finalDescription: "시설의 실제 운영 원칙과 보호자의 마음을 함께 고려한 영상을 상담해 드립니다."
    }
];
function getPetIndustryService(slug) {
    return petIndustryServices.find((service)=>service.slug === slug);
}
const petVideoLandingMetadata = {
    title: "반려동물 업체 AI 홍보영상 제작 | FourFeetz",
    description: "애견미용실·호텔, 애견용품 브랜드·쇼핑몰, 동물병원과 반려동물 장례식장을 위한 FourFeetz AI 홍보영상 제작 서비스를 안내합니다.",
    path: "/ko/services/pet-video",
    image: "/images/services/pet-grooming-hotel-cover.webp"
};
}),
"[project]/lib/petMemoryProductionExperiences.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "petMemoryProductionExperienceSlugs",
    ()=>petMemoryProductionExperienceSlugs,
    "petMemoryProductionExperiences",
    ()=>petMemoryProductionExperiences
]);
const petMemoryProductionExperienceSlugs = [
    "seedance-2-pet-human-reference-test",
    "ai-pet-memorial-memory-film",
    "protoface-seedance-2-real-production-test"
];
const petMemoryProductionExperiences = {
    "seedance-2-pet-human-reference-test": {
        "en": {
            "slug": "seedance-2-pet-human-reference-test",
            "title": "Testing Seedance 2.0 with Pets and People — Reference Images vs Text-to-Video",
            "shortTitle": "Seedance 2.0: Pet and Human References vs Text-to-Video",
            "description": "Our Protoface Studio test of Seedance 2.0: realistic-person reference restrictions, convincing pet-human contact in Text-to-Video, and unexpected dog placement.",
            "eyebrow": "FourFeetz Production Experience",
            "hero": "/images/insights/pet-memory-experiences/garden-reference.png",
            "heroAlt": "AI backyard environment reference without characters",
            "heroCaption": "Environment reference from a separate pet project; distinct from the café test discussed here.",
            "heroFit": "contain",
            "published": "2026-09-16",
            "updated": "2026-09-17",
            "readTime": "5 min read",
            "verdict": "Our production environment restricted photorealistic human references. Text-to-Video produced convincing interaction, but the dog appeared in the wrong position. Input availability and scene control needed separate checks.",
            "category": "Production Record",
            "tags": [
                "Seedance 2.0",
                "Protoface Studio",
                "Reference Image",
                "Text-to-Video",
                "반려동물 영상"
            ],
            "keywords": [
                "Seedance 2.0",
                "Seedance 2.0 reference image",
                "Seedance 2.0 text to video",
                "AI pet video",
                "AI human pet video",
                "Protoface Seedance"
            ],
            "tools": [
                "Protoface Studio",
                "Seedance 2.0"
            ],
            "characters": [],
            "recordBasis": "Based on the production experience documented by FourFeetz Studios. Observations from this test are distinct from general claims about model performance.",
            "serviceCta": {
                "href": "/services",
                "protofaceAffiliate": true
            },
            "sections": [
                {
                    "id": "test-context",
                    "title": "Testing pet-human interaction through Protoface",
                    "paragraphs": [
                        "Recently, FourFeetz Studios tested Seedance 2.0 through Protoface Studio to explore how naturally AI video can portray interactions between people and pets.",
                        "One of the most interesting findings was the practical difference between using reference images and generating a scene entirely from text."
                    ]
                },
                {
                    "id": "reference-limits",
                    "title": "What happened with starting images and Reference Image",
                    "paragraphs": [
                        "We first created a photorealistic image of a woman with a Golden Retriever in a café and attempted to use it as the visual starting point.",
                        "In the production environment we tested, however, photorealistic human references could trigger a realistic-person reference restriction, preventing the render from proceeding.",
                        "We also tested the Reference Image workflow and encountered a similar limitation."
                    ],
                    "note": "This restriction was observed in the platform environment used for this test. It is not a universal statement about every Seedance 2.0 provider; check the input rules of the platform you use."
                },
                {
                    "id": "text-to-video",
                    "title": "Removing the image and trying Text-to-Video",
                    "paragraphs": [
                        "Instead, we removed the image and generated the scene using only a text prompt.",
                        "The result was surprisingly convincing in several areas.",
                        "Physical contact between the woman's hand and the dog looked natural, the dog's movement around the person was believable, and the overall photorealistic appearance was strong."
                    ]
                },
                {
                    "id": "blocking",
                    "title": "Natural contact did not mean exact blocking",
                    "paragraphs": [
                        "Prompt adherence, however, was not perfect.",
                        "For example, the dog was intended to approach from the floor, but the generated scene placed the dog on the café table."
                    ]
                },
                {
                    "id": "takeaways",
                    "title": "Separate model possibilities from platform input rules",
                    "paragraphs": [
                        "This test gave us an important production lesson.",
                        "For natural emotional interaction between a person and a pet, Seedance 2.0's Text-to-Video workflow can be a useful option.",
                        "However, when exact blocking, position, or action order matters, shorter and more clearly defined scenes are generally easier to control than trying to describe everything in one generation.",
                        "It is also important to distinguish between a model's general capabilities and the input workflows currently available through the platform being used.",
                        "At FourFeetz Studios, we will continue documenting both successful results and practical limitations discovered during real AI pet-video production."
                    ]
                },
                {
                    "id": "production-image-notes",
                    "title": "Reading the reference material and scene blocking",
                    "paragraphs": [
                        "The supplied Haru and Luna board separates individual character references, a shared first frame, and a backyard environment. This makes appearance and setting independently readable. These are AI production images from a separate pet project, not inputs or output frames from the café test described above.",
                        "In the garden composition, Luna sits on the sofa while Haru looks up from the steps. Their starting positions and eyelines are more specific than “the two meet.” Applied to our café placement problem, the next review criterion is to specify the surface beneath the paws and the relative height of each subject before asking for movement.",
                        "The grooming concept makes the hand, brush, and fur contact point visible in a still. A video review would need to check that contact across subsequent frames. A polished still alone cannot establish motion quality or whether a platform accepts human references."
                    ],
                    "images": [
                        {
                            "src": "/images/insights/pet-memory-experiences/character-board.png",
                            "alt": "AI reference board separating Haru, Luna and the backyard",
                            "caption": "Separate character references, an environment reference, and a shared first frame.",
                            "fit": "contain",
                            "presentation": "portrait"
                        },
                        {
                            "src": "/images/insights/pet-memory-experiences/garden-interaction.png",
                            "alt": "A puppy on steps looking up at a cat on an outdoor sofa",
                            "caption": "The steps and sofa make the subjects’ relative heights and eyelines explicit.",
                            "fit": "contain",
                            "presentation": "portrait"
                        },
                        {
                            "src": "/images/insights/pet-memory-experiences/hotel-grooming.png",
                            "alt": "AI hotel concept showing a hand brushing a puppy",
                            "caption": "A separate hotel concept illustrating the contact point, not a café video result.",
                            "fit": "contain",
                            "presentation": "portrait"
                        }
                    ]
                }
            ],
            "faqs": [
                {
                    "question": "Does Seedance 2.0 restrict every realistic-person reference?",
                    "answer": "This record describes the Protoface Studio environment we used at the time. It does not establish a rule for every platform, account or future model version."
                },
                {
                    "question": "Did Text-to-Video follow the intended position?",
                    "answer": "No. The dog was intended to approach from the floor, but the result placed it on the table. We evaluated natural interaction separately from exact position and action order."
                }
            ],
            "related": [
                {
                    "label": "Related Production Experience",
                    "title": "An AI Pet Memorial Film Built Around Happy Memories",
                    "href": "/insights/ai-pet-memorial-memory-film"
                },
                {
                    "label": "Related Production Experience",
                    "title": "Protoface + Seedance 2.0: A 15-Second Multi-Scene Test",
                    "href": "/insights/protoface-seedance-2-real-production-test"
                }
            ]
        },
        "ko": {
            "slug": "seedance-2-pet-human-reference-test",
            "title": "Seedance 2.0으로 반려동물과 사람을 함께 만들어보니 — 이미지 참조와 Text-to-Video의 차이",
            "shortTitle": "Seedance 2.0: 사람·반려동물 이미지 참조와 Text-to-Video",
            "description": "Protoface Studio에서 Seedance 2.0으로 사람과 반려동물 영상을 제작하며 겪은 실사 인물 참조 제한, Text-to-Video의 자연스러운 접촉과 동선 오류를 기록합니다.",
            "eyebrow": "FourFeetz 실제 제작 경험",
            "hero": "/images/insights/pet-memory-experiences/garden-reference.png",
            "heroAlt": "캐릭터 없이 공간을 확인하는 AI 뒷마당 참조 이미지",
            "heroCaption": "별도 반려동물 프로젝트의 공간 참조 이미지. 본문의 카페 테스트 결과와는 구분된다.",
            "heroFit": "contain",
            "published": "2026-09-16",
            "updated": "2026-09-17",
            "readTime": "5분 읽기",
            "verdict": "이번 제작 환경에서는 실사 인물 이미지 참조에 제한을 겪었습니다. Text-to-Video의 교감 표현은 자연스러웠지만 강아지의 위치는 의도와 달랐습니다. 입력 허용 범위와 장면 제어는 따로 검토해야 했습니다.",
            "category": "실제 제작 기록",
            "tags": [
                "Seedance 2.0",
                "Protoface Studio",
                "Reference Image",
                "Text-to-Video",
                "반려동물 영상"
            ],
            "keywords": [
                "Seedance 2.0",
                "Seedance 2.0 reference image",
                "Seedance 2.0 text to video",
                "AI pet video",
                "AI human pet video",
                "Protoface Seedance"
            ],
            "tools": [
                "Protoface Studio",
                "Seedance 2.0"
            ],
            "characters": [],
            "recordBasis": "FourFeetz Studios가 제공한 실제 제작 경험을 바탕으로 정리했습니다. 테스트에서 관찰한 결과와 일반적인 모델 성능은 구분해서 읽어주세요.",
            "serviceCta": {
                "href": "/ko/services/personal-pet-video",
                "protofaceAffiliate": true
            },
            "sections": [
                {
                    "id": "test-context",
                    "title": "Protoface에서 사람과 반려동물의 교감을 테스트하다",
                    "paragraphs": [
                        "최근 FourFeetz Studios에서는 Protoface Studio의 Seedance 2.0을 이용해 사람과 반려동물이 자연스럽게 상호작용하는 영상을 테스트했습니다.",
                        "이번 테스트에서 가장 흥미로웠던 부분은 Text-to-Video와 이미지 참조 방식에서 실제 제작 경험에 차이가 있었다는 점입니다."
                    ]
                },
                {
                    "id": "reference-limits",
                    "title": "시작 이미지와 Reference Image에서 겪은 제한",
                    "paragraphs": [
                        "처음에는 카페에 앉아 있는 여성과 골든리트리버 이미지를 제작한 뒤, 이 이미지를 Seedance 2.0의 시작 이미지로 사용하려고 했습니다.",
                        "하지만 실사에 가까운 사람이 포함된 이미지를 사용했을 때 현재 사용한 제작 환경에서는 realistic people reference 관련 제한으로 렌더링을 진행할 수 없는 경우가 있었습니다.",
                        "Reference Image 방식도 테스트했지만 같은 제한을 경험했습니다."
                    ],
                    "note": "이 제한은 테스트 당시 사용한 플랫폼 환경에서 경험한 내용입니다. 모든 Seedance 2.0 제공처에 동일하게 적용된다는 뜻은 아니며, 현재 허용되는 입력은 사용하는 플랫폼에서 확인해야 합니다."
                },
                {
                    "id": "text-to-video",
                    "title": "이미지를 빼고 Text-to-Video로 바꾼 결과",
                    "paragraphs": [
                        "그래서 이미지를 제거하고 순수한 Text-to-Video 방식으로 여성과 골든리트리버가 카페에서 교감하는 장면을 다시 생성했습니다.",
                        "결과는 예상보다 흥미로웠습니다.",
                        "사람의 손과 강아지가 접촉하는 장면, 강아지가 사람에게 가까이 다가가는 움직임, 얼굴과 털의 실사 표현은 상당히 자연스럽게 생성되었습니다."
                    ]
                },
                {
                    "id": "blocking",
                    "title": "자연스러운 접촉과 정확한 동선은 다른 문제였다",
                    "paragraphs": [
                        "반면 프롬프트에서 의도했던 정확한 위치나 행동이 완벽하게 지켜지지는 않았습니다.",
                        "예를 들어 강아지가 바닥에서 접근하도록 의도했지만 생성 결과에서는 테이블 위에 위치하는 등 구도와 동선에서 예상하지 못한 변화가 발생했습니다."
                    ]
                },
                {
                    "id": "takeaways",
                    "title": "모델의 가능성과 플랫폼의 입력 조건을 구분하기",
                    "paragraphs": [
                        "이번 테스트에서 얻은 가장 큰 경험은 다음과 같습니다.",
                        "Seedance 2.0에서 사람과 반려동물의 자연스러운 교감 자체는 Text-to-Video만으로도 충분히 시도할 가치가 있었습니다.",
                        "하지만 캐릭터의 정확한 위치와 행동 순서가 중요한 영상이라면 한 번의 생성으로 완벽한 결과를 기대하기보다는 장면을 짧고 명확하게 설계하는 것이 중요했습니다.",
                        "또한 모델 자체가 지원하는 기능과 실제로 사용하는 플랫폼에서 허용되는 입력 방식에는 차이가 있을 수 있다는 점도 제작 전에 확인할 필요가 있습니다.",
                        "FourFeetz Studios는 앞으로도 AI 영상 모델을 실제 반려동물 콘텐츠 제작에 적용하면서 성공한 결과뿐 아니라 제작 과정에서 확인한 한계와 해결 방법도 공유할 예정입니다."
                    ]
                },
                {
                    "id": "production-image-notes",
                    "title": "작업 이미지로 정리하는 참조와 장면 배치",
                    "paragraphs": [
                        "함께 제공한 하루·루나 보드에는 두 캐릭터의 개별 모습, 함께 달리는 첫 프레임, 뒷마당 환경이 분리되어 있다. 캐릭터 외형과 공간을 따로 확인할 수 있다는 점이 이 자료의 핵심이다. 이 보드는 별도 반려동물 프로젝트의 AI 제작 이미지이며, 앞서 설명한 카페 테스트의 입력 화면이나 결과 프레임은 아니다.",
                        "정원 장면에서는 루나가 소파 위에 있고 하루는 계단에 서서 올려다본다. 단순히 “둘이 만난다”는 설명보다 시작 위치와 시선이 구체적이다. 카페 테스트에서 강아지가 바닥 대신 테이블 위에 나온 경험을 다음 작업에 적용한다면, 움직임을 요청하기 전에 발이 닿는 면과 서로의 높이부터 명시하는 것이 확인 항목이 된다.",
                        "브러싱 이미지에서는 손·브러시·털이 맞닿는 지점을 정지 상태로 살펴볼 수 있다. 영상 검수에서는 이 접점이 다음 프레임에서도 이어지는지 별도로 확인해야 한다. 정지 이미지의 완성도만으로 영상의 접촉 동작이나 플랫폼의 인물 참조 지원 여부를 판단할 수는 없다."
                    ],
                    "images": [
                        {
                            "src": "/images/insights/pet-memory-experiences/character-board.png",
                            "alt": "하루·루나와 뒷마당을 분리한 AI 참조 보드",
                            "caption": "캐릭터 두 장, 공간 한 장, 함께 등장하는 첫 프레임을 나눠 살펴보는 참조 보드.",
                            "fit": "contain",
                            "presentation": "portrait"
                        },
                        {
                            "src": "/images/insights/pet-memory-experiences/garden-interaction.png",
                            "alt": "소파 위 고양이를 계단에서 올려다보는 강아지",
                            "caption": "계단과 소파가 캐릭터의 높이와 시선을 명확하게 만든다.",
                            "fit": "contain",
                            "presentation": "portrait"
                        },
                        {
                            "src": "/images/insights/pet-memory-experiences/hotel-grooming.png",
                            "alt": "강아지 털을 빗는 손과 브러시의 AI 콘셉트 이미지",
                            "caption": "별도 호텔 콘셉트의 접촉 장면. 카페 영상 결과가 아닌, 손과 털의 접점을 설명하는 자료.",
                            "fit": "contain",
                            "presentation": "portrait"
                        }
                    ]
                }
            ],
            "faqs": [
                {
                    "question": "Seedance 2.0은 모든 실사 인물 참조를 제한하나요?",
                    "answer": "이 글은 당시 사용한 Protoface Studio 제작 환경에서 겪은 제한을 기록한 것입니다. 모든 플랫폼이나 계정, 모든 시점의 모델 동작에 적용되는 결론은 아닙니다."
                },
                {
                    "question": "Text-to-Video에서 의도한 위치까지 지켜졌나요?",
                    "answer": "아니요. 바닥에서 접근하도록 의도한 강아지가 테이블 위에 배치되었습니다. 자연스러운 교감 표현과 정확한 위치·행동 순서를 구분해서 검토했습니다."
                }
            ],
            "related": [
                {
                    "label": "관련 제작 경험",
                    "title": "반려동물 추모영상: 이별보다 행복했던 기억",
                    "href": "/ko/insights/ai-pet-memorial-memory-film"
                },
                {
                    "label": "관련 제작 경험",
                    "title": "Protoface + Seedance 2.0: 15초 다중 장면 제작기",
                    "href": "/ko/insights/protoface-seedance-2-real-production-test"
                }
            ]
        }
    },
    "ai-pet-memorial-memory-film": {
        "en": {
            "slug": "ai-pet-memorial-memory-film",
            "title": "Creating an AI Pet Memorial Film — Why We Focused on Memories, Not Goodbye",
            "shortTitle": "An AI Pet Memorial Film Built Around Happy Memories",
            "description": "How FourFeetz shaped an AI pet memorial film around home, outdoor memories and a shared sunset, preserving companionship instead of depicting a goodbye.",
            "eyebrow": "FourFeetz Production Experience",
            "hero": "/images/insights/pet-memory-experiences/memorial-closing.png",
            "heroAlt": "AI memorial closing image of a person and dog watching the sunset",
            "heroCaption": "Supplied memorial closing artwork, pairing a shared sunset with a message about lasting memories.",
            "heroFit": "contain",
            "published": "2026-09-16",
            "updated": "2026-09-17",
            "readTime": "5 min read",
            "verdict": "We chose not to recreate a departure. An ordinary peaceful moment, happy outdoor memories and a final shot together gave this memorial film its emotional direction.",
            "category": "Production Record",
            "tags": [
                "Pet Memorial",
                "Pet Memory Film",
                "AI Pet Video",
                "반려동물 추모영상",
                "추억영상"
            ],
            "keywords": [
                "반려동물 추모영상",
                "반려동물 추억영상",
                "강아지 추모영상",
                "pet memorial video",
                "AI pet memorial",
                "pet memory film"
            ],
            "tools": [],
            "characters": [],
            "recordBasis": "Based on the production experience documented by FourFeetz Studios. Observations from this test are distinct from general claims about model performance.",
            "serviceCta": {
                "href": "/services"
            },
            "sections": [
                {
                    "id": "creative-direction",
                    "title": "Start with a creative choice: do not show the pet leaving",
                    "paragraphs": [
                        "FourFeetz Studios recently explored a different approach to creating an AI-assisted pet memorial film.",
                        "From the beginning, one creative decision was especially important:",
                        "We did not want to portray the pet leaving.",
                        "Pet memorial imagery can often rely on familiar symbols such as a pet walking into the distance, a rainbow bridge, angel wings, or a gradual disappearance.",
                        "For this film, we deliberately avoided those ideas."
                    ]
                },
                {
                    "id": "memory-selection",
                    "title": "Choose the moments worth holding onto",
                    "paragraphs": [
                        "Instead, we focused on the memories people may actually want to hold onto.",
                        "Resting beside a favorite toy at home.",
                        "Running happily through the grass.",
                        "Walking together.",
                        "And finally, sitting close to a loved one while watching a warm sunset."
                    ]
                },
                {
                    "id": "emotional-arc",
                    "title": "Move from an ordinary day to a shared sunset",
                    "paragraphs": [
                        "The emotional structure of the film was also designed around remembrance rather than loss.",
                        "It begins with an ordinary peaceful moment, moves through happy outdoor memories, and ends with the person and the dog still together.",
                        "The dog does not walk away.",
                        "The dog does not disappear.",
                        "They remain side by side through the final shot."
                    ]
                },
                {
                    "id": "relationship",
                    "title": "Preserve a relationship, not just movement in a photograph",
                    "paragraphs": [
                        "This production taught us that the most important part of an AI pet memorial film may not be the most technically impressive animation.",
                        "It is choosing the right memories and preserving the emotional relationship behind them.",
                        "The goal is not simply to make a photograph move.",
                        "The goal is to create a film that reflects how someone wants to remember their companion."
                    ]
                },
                {
                    "id": "final-message",
                    "title": "End with a memory rather than a goodbye",
                    "paragraphs": [
                        "That is why the final message of the film became:",
                        "“The moments we shared stay with us forever.”",
                        "“함께했던 순간은 언제나 우리 곁에 있습니다.”",
                        "For FourFeetz Studios, a pet memorial film should not be about recreating a departure.",
                        "It should be about remembering a beautiful life together."
                    ],
                    "videos": [
                        {
                            "src": "/videos/services/pet-memorial-0914.mp4",
                            "poster": "/images/services/pet-memorial-0914-cover.jpg",
                            "title": "FourFeetz pet memory and memorial film",
                            "caption": "The film published with the FourFeetz memorial service, showing the memory-focused direction and closing message.",
                            "presentation": "portrait"
                        }
                    ]
                },
                {
                    "id": "production-image-notes",
                    "title": "Reading the order of memories in the storyboard",
                    "paragraphs": [
                        "The supplied memorial board moves through indoor rest and an embrace, outdoor running, and a shared sunset. Small everyday moments lead into a closing composition about the relationship. These are AI production images, not archival photographs of a real pet or a documented client case.",
                        "The board can be read as three scene roles: rest, activity, and being together. A toy and blanket communicate familiar comfort; grass and sunlight distinguish the active moments. The closing frame does not need another action: the person and dog looking in the same direction already carry its emotional purpose.",
                        "The closing image places its message in the sky rather than over the faces. Long text quickly consumes the available space in a vertical frame. Separating the English and Korean lines supports reading, while the final video text should still be checked in the editing stage."
                    ],
                    "images": [
                        {
                            "src": "/images/insights/pet-memory-experiences/memory-storyboard.png",
                            "alt": "AI memorial storyboard linking daily life, outdoor activity and a sunset ending",
                            "caption": "The supplied production board connects happy everyday moments to a final scene of togetherness.",
                            "fit": "contain",
                            "aspect": "landscape"
                        }
                    ]
                }
            ],
            "faqs": [
                {
                    "question": "Did the film use a rainbow bridge or disappearance?",
                    "answer": "Not in this production. The pet does not walk away or disappear; the person and pet remain together through the final shot."
                },
                {
                    "question": "What mattered most in making this film?",
                    "answer": "Choosing the memories and preserving the relationship mattered more than impressive animation. We focused on ordinary peace at home, happy outdoor moments and a shared sunset."
                }
            ],
            "related": [
                {
                    "label": "Related Production Experience",
                    "title": "Seedance 2.0: Pet and Human References vs Text-to-Video",
                    "href": "/insights/seedance-2-pet-human-reference-test"
                },
                {
                    "label": "Related Production Experience",
                    "title": "Protoface + Seedance 2.0: A 15-Second Multi-Scene Test",
                    "href": "/insights/protoface-seedance-2-real-production-test"
                }
            ]
        },
        "ko": {
            "slug": "ai-pet-memorial-memory-film",
            "title": "AI 반려동물 추모영상을 만들어보니 — ‘이별’보다 ‘행복했던 기억’에 집중한 이유",
            "shortTitle": "반려동물 추모영상: 이별보다 행복했던 기억",
            "description": "FourFeetz의 AI 반려동물 추모영상 제작 경험. 떠나는 장면 대신 집, 산책, 잔디밭과 함께 보는 석양을 선택하고 추억 중심으로 감정을 구성한 이유를 설명합니다.",
            "eyebrow": "FourFeetz 실제 제작 경험",
            "hero": "/images/insights/pet-memory-experiences/memorial-closing.png",
            "heroAlt": "보호자와 반려동물이 함께 노을을 보는 AI 추모영상 엔딩 이미지",
            "heroCaption": "제공된 추모영상 엔딩 이미지: 함께했던 순간을 기억하는 문구와 노을 구도.",
            "heroFit": "contain",
            "published": "2026-09-16",
            "updated": "2026-09-17",
            "readTime": "5분 읽기",
            "verdict": "이번 추모영상에서는 떠나는 모습을 재현하지 않았습니다. 평온한 일상, 행복했던 야외 기억, 마지막까지 함께 있는 장면으로 보호자와 반려동물의 관계를 표현했습니다.",
            "category": "실제 제작 기록",
            "tags": [
                "Pet Memorial",
                "Pet Memory Film",
                "AI Pet Video",
                "반려동물 추모영상",
                "추억영상"
            ],
            "keywords": [
                "반려동물 추모영상",
                "반려동물 추억영상",
                "강아지 추모영상",
                "pet memorial video",
                "AI pet memorial",
                "pet memory film"
            ],
            "tools": [],
            "characters": [],
            "recordBasis": "FourFeetz Studios가 제공한 실제 제작 경험을 바탕으로 정리했습니다. 테스트에서 관찰한 결과와 일반적인 모델 성능은 구분해서 읽어주세요.",
            "serviceCta": {
                "href": "/ko/services/pet-memorial-video"
            },
            "sections": [
                {
                    "id": "creative-direction",
                    "title": "추모영상의 시작점: 떠나는 모습을 표현하지 않기",
                    "paragraphs": [
                        "FourFeetz Studios에서는 최근 AI를 활용한 반려동물 추억·추모영상 제작을 테스트했습니다.",
                        "처음 기획하면서 가장 중요하게 생각했던 것은 반려동물이 떠나는 모습을 표현하지 않는 것이었습니다.",
                        "추모영상이라고 하면 흔히 멀리 걸어가는 반려동물, 무지개다리, 천사 날개, 사라지는 모습과 같은 장면을 떠올릴 수 있습니다.",
                        "하지만 이번 영상에서는 이러한 표현을 사용하지 않았습니다."
                    ]
                },
                {
                    "id": "memory-selection",
                    "title": "기억하고 싶은 네 가지 순간 고르기",
                    "paragraphs": [
                        "대신 우리가 실제로 기억하고 싶은 순간에 집중했습니다.",
                        "집에서 장난감 옆에 편안하게 쉬던 모습, 햇빛 아래 잔디밭을 신나게 뛰어다니던 모습, 함께 산책했던 순간, 그리고 보호자와 나란히 앉아 따뜻한 석양을 바라보는 장면입니다."
                    ]
                },
                {
                    "id": "emotional-arc",
                    "title": "평온한 일상에서 함께 보는 석양까지",
                    "paragraphs": [
                        "영상의 감정도 슬픔에서 시작하지 않았습니다.",
                        "따뜻한 일상에서 시작해 행복했던 야외의 기억으로 이어지고, 마지막에는 보호자와 반려동물이 서로 가까이 기대어 석양을 바라보는 장면으로 마무리했습니다.",
                        "반려동물이 멀리 걸어가거나 사라지지 않습니다.",
                        "마지막 순간까지 함께 있습니다."
                    ]
                },
                {
                    "id": "relationship",
                    "title": "사진을 움직이는 것보다 관계를 표현하기",
                    "paragraphs": [
                        "이번 제작을 통해 느낀 것은 AI 반려동물 추모영상에서 기술적인 화려함보다 어떤 기억을 선택해서 보여주는지가 훨씬 중요하다는 점이었습니다.",
                        "사진 속 반려동물의 모습을 단순히 움직이게 만드는 것이 목적이 아니라, 보호자가 기억하고 싶은 분위기와 관계를 영상으로 표현해야 했습니다."
                    ]
                },
                {
                    "id": "final-message",
                    "title": "작별 인사 대신 남긴 마지막 문구",
                    "paragraphs": [
                        "그래서 최종 문구 역시 작별 인사 대신 다음과 같이 정했습니다.",
                        "“The moments we shared stay with us forever.”",
                        "“함께했던 순간은 언제나 우리 곁에 있습니다.”",
                        "FourFeetz Studios가 만들고 싶은 반려동물 추모영상은 떠나는 순간을 재현하는 영상이 아니라, 함께했던 행복한 시간을 다시 떠올릴 수 있는 영상입니다."
                    ],
                    "videos": [
                        {
                            "src": "/videos/services/pet-memorial-0914.mp4",
                            "poster": "/images/services/pet-memorial-0914-cover.jpg",
                            "title": "FourFeetz 반려동물 추억·추모영상",
                            "caption": "기존 FourFeetz 추모영상 서비스에 공개된 영상입니다. 따뜻한 기억과 마지막 문구를 함께 확인할 수 있습니다.",
                            "presentation": "portrait"
                        }
                    ]
                },
                {
                    "id": "production-image-notes",
                    "title": "스토리보드에서 확인한 기억의 순서",
                    "paragraphs": [
                        "제공한 추모영상 보드는 실내에서 쉬는 모습과 보호자의 포옹, 야외에서 달리는 모습, 함께 노을을 보는 장면으로 이어진다. 앞의 작은 일상들이 쌓인 뒤 마지막에 관계를 보여주는 구성이다. 이 자료는 AI 제작 이미지이며 실제 반려동물의 생전 사진이나 고객 사례로 소개하지 않는다.",
                        "보드의 모든 컷을 같은 비중으로 넣기보다는 휴식·활동·함께 머무는 장면으로 역할을 나누어 읽을 수 있다. 장난감과 담요는 편안한 일상의 단서가 되고, 잔디와 햇빛은 활동 장면을 구분한다. 마지막 컷에서는 행동을 추가하는 대신 보호자와 반려동물이 같은 방향을 바라보는 구도 자체가 감정을 전달한다.",
                        "마지막 이미지의 문구는 얼굴 위를 가리지 않는 하늘 영역에 놓여 있다. 세로 화면에서는 문장이 길어지면 여백이 빠르게 줄어들므로 영문과 한글을 나누어 읽히게 하고, 실제 영상에서는 편집 단계의 텍스트로 다시 확인하는 것이 적절하다."
                    ],
                    "images": [
                        {
                            "src": "/images/insights/pet-memory-experiences/memory-storyboard.png",
                            "alt": "일상·야외 활동·노을 엔딩을 연결한 AI 추모영상 스토리보드",
                            "caption": "제공된 작업 보드: 행복했던 일상에서 함께 있는 마지막 장면으로 연결한다.",
                            "fit": "contain",
                            "aspect": "landscape"
                        }
                    ]
                }
            ],
            "faqs": [
                {
                    "question": "무지개다리나 사라지는 장면을 사용했나요?",
                    "answer": "이번 영상에서는 사용하지 않았습니다. 반려동물이 멀리 걸어가거나 사라지지 않고 마지막까지 보호자 곁에 있도록 구성했습니다."
                },
                {
                    "question": "이번 제작에서 가장 중요하게 본 것은 무엇인가요?",
                    "answer": "기술적으로 화려한 움직임보다 어떤 기억과 관계를 보여줄지였습니다. 집에서 쉬는 모습, 행복한 야외 기억, 함께 바라보는 석양을 선택했습니다."
                }
            ],
            "related": [
                {
                    "label": "관련 제작 경험",
                    "title": "Seedance 2.0: 사람·반려동물 이미지 참조와 Text-to-Video",
                    "href": "/ko/insights/seedance-2-pet-human-reference-test"
                },
                {
                    "label": "관련 제작 경험",
                    "title": "Protoface + Seedance 2.0: 15초 다중 장면 제작기",
                    "href": "/ko/insights/protoface-seedance-2-real-production-test"
                }
            ]
        }
    },
    "protoface-seedance-2-real-production-test": {
        "en": {
            "slug": "protoface-seedance-2-real-production-test",
            "title": "Protoface + Seedance 2.0 Production Test — What We Learned from a 15-Second Multi-Scene Video",
            "shortTitle": "Protoface + Seedance 2.0: A 15-Second Multi-Scene Test",
            "description": "What FourFeetz learned from a roughly 15-second pet-memory sequence in Protoface and Seedance 2.0: one action per scene, emotional boundaries and edited titles.",
            "eyebrow": "FourFeetz Production Experience",
            "hero": "/images/insights/pet-memory-experiences/memory-storyboard.png",
            "heroAlt": "AI production storyboard connecting everyday and outdoor scenes to a sunset ending",
            "heroCaption": "Supplied memory-scene storyboard. Still composition and continuity in the resulting video require separate review.",
            "heroFit": "contain",
            "published": "2026-09-16",
            "updated": "2026-09-17",
            "readTime": "5 min read",
            "verdict": "For this 15-second test, one main action per scene was easier to manage than a longer prompt. We excluded imagery that conflicted with the emotional purpose and added important wording during final editing.",
            "category": "Production Record",
            "tags": [
                "Protoface Studio",
                "Seedance 2.0",
                "AI Video Workflow",
                "Pet Memory Film",
                "반려동물 영상"
            ],
            "keywords": [
                "Protoface Studio",
                "Seedance 2.0",
                "Seedance 2.0 review",
                "Protoface review",
                "AI video workflow",
                "AI pet video production"
            ],
            "tools": [
                "Protoface Studio",
                "Seedance 2.0"
            ],
            "characters": [],
            "recordBasis": "Based on the production experience documented by FourFeetz Studios. Observations from this test are distinct from general claims about model performance.",
            "serviceCta": {
                "href": "/services",
                "protofaceAffiliate": true
            },
            "sections": [
                {
                    "id": "sequence-test",
                    "title": "Connect several memories in roughly 15 seconds",
                    "paragraphs": [
                        "FourFeetz Studios has recently been using Protoface Studio and Seedance 2.0 as part of our practical AI pet-video production workflow.",
                        "For this test, we moved beyond generating a single action and explored how several short memories could be connected within an approximately 15-second sequence.",
                        "The pet-memory film begins with a peaceful moment at home, transitions into the dog running happily outdoors, and ends in a warm golden-hour meadow.",
                        "One of the most interesting results was how multiple environments could still feel connected when they shared the same emotional direction."
                    ]
                },
                {
                    "id": "one-action",
                    "title": "Give each scene one primary action",
                    "paragraphs": [
                        "However, we also learned that a longer prompt does not automatically produce better control.",
                        "What mattered more was simplifying the main action in each scene.",
                        "At home: rest comfortably beside a favorite toy.",
                        "Outside: run happily through the grass.",
                        "In the final meadow: remain peaceful, look toward the camera, and gently wag the tail.",
                        "Giving each section one clear primary action made the overall sequence easier to manage."
                    ]
                },
                {
                    "id": "negative-direction",
                    "title": "Define what would break the emotional direction",
                    "paragraphs": [
                        "Negative direction was also important.",
                        "For this memorial project, we explicitly asked the model not to have the dog walk away, disappear, or create imagery associated with death or farewell.",
                        "When a film depends on a specific emotional tone, defining what should not happen can be almost as important as describing what should happen."
                    ]
                },
                {
                    "id": "workflow",
                    "title": "Four principles to carry into the next production",
                    "paragraphs": [
                        "Our practical takeaway from this production was simple:",
                        "Give each scene one primary action.",
                        "Use only the camera movement you actually need.",
                        "Describe the pet's behavior clearly.",
                        "Explicitly exclude unwanted emotional or visual outcomes."
                    ]
                },
                {
                    "id": "typography",
                    "title": "Add important typography during final editing",
                    "paragraphs": [
                        "And for important titles or memorial messages, adding typography during final editing can be more reliable than asking the video model to generate the text itself.",
                        "Through these experiments, FourFeetz Studios is focusing not only on AI generation quality, but on building a production workflow that can be used for real creative services."
                    ]
                },
                {
                    "id": "production-image-notes",
                    "title": "One scene, one action: a separate hotel concept series",
                    "paragraphs": [
                        "The supplied hotel series presents arrival, resting awake, running on grass, and sleeping as four separate states. These are AI concept images from another project, not extracted frames from the approximately 15-second test discussed above. They provide concrete comparisons for the size of an action assigned to each shot.",
                        "In the arrival image, the threshold and lobby establish direction. In the running image, the puppy approaches the camera with paws visible against the grass. The bed and sleeping images depend more on posture and expression. Keeping those different roles avoids adding travel and camera motion to every shot.",
                        "The awake and sleeping images both include bedding and a toy, but that does not establish an identical room. Before joining such shots, compare the room layout and prop positions; mismatched images can work as separate memories instead. Logos and lettering visible in the stills also need a readability check in the final edit, since their stability in motion is not established by these images."
                    ],
                    "images": [
                        {
                            "src": "/images/insights/pet-memory-experiences/hotel-arrival.png",
                            "alt": "AI concept of a puppy entering a hotel lobby",
                            "caption": "Arrival: the threshold and lobby establish the direction of travel.",
                            "fit": "contain",
                            "presentation": "portrait"
                        },
                        {
                            "src": "/images/insights/pet-memory-experiences/hotel-bed.png",
                            "alt": "AI concept of a puppy resting awake beside bedding and a toy",
                            "caption": "Staying: posture and expression take priority over movement.",
                            "fit": "contain",
                            "presentation": "portrait"
                        },
                        {
                            "src": "/images/insights/pet-memory-experiences/hotel-play.png",
                            "alt": "AI concept of a puppy running toward the camera in a hotel garden",
                            "caption": "Activity: approach direction and paw placement are concrete review points.",
                            "fit": "contain",
                            "presentation": "portrait"
                        },
                        {
                            "src": "/images/insights/pet-memory-experiences/hotel-rest.png",
                            "alt": "AI concept of a puppy sleeping with a soft toy",
                            "caption": "Rest: a state suited to subtle breathing and a relaxed posture.",
                            "fit": "contain",
                            "presentation": "portrait"
                        }
                    ]
                }
            ],
            "faqs": [
                {
                    "question": "Is 15 seconds a fixed Seedance 2.0 limit?",
                    "answer": "Approximately 15 seconds describes this test sequence. It is not a claim about maximum model duration or a specification that applies to every platform or account."
                },
                {
                    "question": "Did a longer prompt produce more accurate control?",
                    "answer": "In this production, simplifying the action in each scene helped more than adding length. We also added important wording during editing instead of relying on generated text."
                }
            ],
            "related": [
                {
                    "label": "Related Production Experience",
                    "title": "Seedance 2.0: Pet and Human References vs Text-to-Video",
                    "href": "/insights/seedance-2-pet-human-reference-test"
                },
                {
                    "label": "Related Production Experience",
                    "title": "An AI Pet Memorial Film Built Around Happy Memories",
                    "href": "/insights/ai-pet-memorial-memory-film"
                }
            ]
        },
        "ko": {
            "slug": "protoface-seedance-2-real-production-test",
            "title": "Protoface + Seedance 2.0 실제 제작기 — 15초 안에 여러 장면을 연결할 때 배운 것",
            "shortTitle": "Protoface + Seedance 2.0: 15초 다중 장면 제작기",
            "description": "Protoface Studio와 Seedance 2.0으로 약 15초 안에 반려동물의 여러 기억을 연결하며 배운 한 장면·한 행동, 감정 연출 제한과 후편집 텍스트 처리 경험입니다.",
            "eyebrow": "FourFeetz 실제 제작 경험",
            "hero": "/images/insights/pet-memory-experiences/memory-storyboard.png",
            "heroAlt": "일상과 야외 장면을 노을 엔딩으로 연결한 AI 작업 스토리보드",
            "heroCaption": "제공된 기억 장면 스토리보드. 정지 이미지의 장면 설계와 실제 영상의 연결 품질은 별도로 검수한다.",
            "heroFit": "contain",
            "published": "2026-09-16",
            "updated": "2026-09-17",
            "readTime": "5분 읽기",
            "verdict": "이번 15초 테스트에서는 긴 프롬프트보다 장면마다 한 가지 행동을 정하는 방식이 흐름을 관리하기 쉬웠습니다. 감정과 맞지 않는 연출을 제외하고 중요한 문구는 최종 편집에서 추가했습니다.",
            "category": "실제 제작 기록",
            "tags": [
                "Protoface Studio",
                "Seedance 2.0",
                "AI Video Workflow",
                "Pet Memory Film",
                "반려동물 영상"
            ],
            "keywords": [
                "Protoface Studio",
                "Seedance 2.0",
                "Seedance 2.0 review",
                "Protoface review",
                "AI video workflow",
                "AI pet video production"
            ],
            "tools": [
                "Protoface Studio",
                "Seedance 2.0"
            ],
            "characters": [],
            "recordBasis": "FourFeetz Studios가 제공한 실제 제작 경험을 바탕으로 정리했습니다. 테스트에서 관찰한 결과와 일반적인 모델 성능은 구분해서 읽어주세요.",
            "serviceCta": {
                "href": "/ko/services/personal-pet-video",
                "protofaceAffiliate": true
            },
            "sections": [
                {
                    "id": "sequence-test",
                    "title": "약 15초 안에 여러 기억을 연결한 테스트",
                    "paragraphs": [
                        "FourFeetz Studios에서는 최근 Protoface Studio와 Seedance 2.0을 실제 반려동물 영상 제작 과정에 사용해보고 있습니다.",
                        "이번 테스트에서는 단순한 한 장면 생성이 아니라 약 15초 안에서 여러 개의 기억을 하나의 영상처럼 연결하는 방식을 시도했습니다.",
                        "반려동물 추억영상에서는 집 안에서 편안하게 쉬는 장면으로 시작해 야외에서 신나게 뛰는 장면, 그리고 골든아워의 들판에서 평화롭게 있는 모습까지 연결했습니다.",
                        "실제 결과에서 가장 인상적이었던 부분은 짧은 시간 안에서도 공간과 분위기가 바뀌는 장면을 하나의 감정 흐름으로 연결할 수 있었다는 점입니다."
                    ]
                },
                {
                    "id": "one-action",
                    "title": "장면마다 한 가지 핵심 행동만 남기기",
                    "paragraphs": [
                        "하지만 프롬프트를 길게 작성한다고 해서 항상 더 정확한 결과가 나오는 것은 아니었습니다.",
                        "중요했던 것은 각 장면마다 행동을 단순하게 만드는 것이었습니다.",
                        "예를 들어,",
                        "집에서는 장난감 옆에서 편안하게 쉬기.",
                        "야외에서는 잔디 위를 즐겁게 달리기.",
                        "마지막 들판에서는 카메라를 바라보며 편안하게 꼬리를 흔들기.",
                        "이처럼 한 장면에 하나의 핵심 행동을 부여했을 때 전체 영상의 흐름을 관리하기가 훨씬 쉬웠습니다."
                    ]
                },
                {
                    "id": "negative-direction",
                    "title": "감정과 맞지 않는 행동을 미리 제외하기",
                    "paragraphs": [
                        "또 하나 중요했던 것은 원하지 않는 행동을 명확하게 제외하는 것이었습니다.",
                        "이번 추모영상에서는 반려동물이 멀리 걸어가지 않도록 하고, 사라지거나 슬픈 표정을 짓는 연출을 피하도록 프롬프트에 명확하게 지정했습니다.",
                        "영상의 목적과 반대되는 행동을 미리 정의해두는 것이 감정적인 영상에서는 특히 중요했습니다."
                    ]
                },
                {
                    "id": "workflow",
                    "title": "다음 제작에 적용할 네 가지 원칙",
                    "paragraphs": [
                        "이번 작업에서 얻은 실전 원칙은 간단했습니다.",
                        "한 장면에는 하나의 핵심 행동.",
                        "카메라 움직임은 필요한 것만.",
                        "반려동물의 감정과 행동은 구체적으로.",
                        "원하지 않는 연출은 명확하게 제외."
                    ]
                },
                {
                    "id": "typography",
                    "title": "중요한 문구는 최종 편집에서 추가하기",
                    "paragraphs": [
                        "그리고 AI가 생성한 영상 안에 중요한 문구를 직접 만들게 하기보다는 최종 편집 과정에서 텍스트를 추가하는 방식이 더 안정적이었습니다.",
                        "FourFeetz Studios는 이러한 테스트를 통해 AI 영상 생성 자체보다 실제 서비스에 사용할 수 있는 제작 워크플로우를 만들어가고 있습니다."
                    ]
                },
                {
                    "id": "production-image-notes",
                    "title": "별도 호텔 콘셉트에서 살펴본 한 장면, 한 동작",
                    "paragraphs": [
                        "첨부한 호텔 시리즈는 입장, 침대에서 머무르기, 잔디에서 달리기, 잠들기의 네 상태를 각각 한 이미지로 보여준다. 이 자료는 앞서 설명한 약 15초 테스트의 영상 추출본이 아니라 별도 프로젝트의 AI 콘셉트 이미지다. 여러 장면을 설계할 때 한 컷에 담을 행동의 크기를 비교하는 자료로 배치했다.",
                        "입장 컷은 문턱과 안쪽 로비가 진행 방향을 보여준다. 달리기 컷은 카메라 쪽으로 다가오는 강아지와 잔디 위 발의 위치가 중심이다. 침대 컷과 수면 컷은 동작보다 표정과 자세가 중요하다. 이 차이를 유지해야 모든 컷에 이동과 카메라 움직임을 반복해서 넣지 않게 된다.",
                        "침대 컷과 수면 컷에는 공통으로 침구와 장난감이 보이지만, 같은 방의 연속 장면이라고 단정할 수는 없다. 연결 편집 전에는 배경 구조와 소품 위치를 대조하고, 일치하지 않는 컷은 별개의 기억 장면으로 사용하는 편이 자연스럽다. 이미지 속 로고와 글자도 영상에서 유지된다고 보장되지 않으므로 최종 편집에서 가독성을 확인할 항목으로 남긴다."
                    ],
                    "images": [
                        {
                            "src": "/images/insights/pet-memory-experiences/hotel-arrival.png",
                            "alt": "호텔 로비 문턱을 넘어가는 강아지의 AI 콘셉트",
                            "caption": "입장: 문턱과 로비가 이동 방향을 보여준다.",
                            "fit": "contain",
                            "presentation": "portrait"
                        },
                        {
                            "src": "/images/insights/pet-memory-experiences/hotel-bed.png",
                            "alt": "침구와 장난감 옆에 머무는 강아지의 AI 콘셉트",
                            "caption": "머무르기: 이동보다 자세와 표정을 중심으로 보는 컷.",
                            "fit": "contain",
                            "presentation": "portrait"
                        },
                        {
                            "src": "/images/insights/pet-memory-experiences/hotel-play.png",
                            "alt": "호텔 정원에서 카메라 쪽으로 달리는 강아지의 AI 콘셉트",
                            "caption": "활동: 접근 방향과 발의 위치를 검수할 수 있는 구도.",
                            "fit": "contain",
                            "presentation": "portrait"
                        },
                        {
                            "src": "/images/insights/pet-memory-experiences/hotel-rest.png",
                            "alt": "장난감을 안고 침대에서 잠든 강아지의 AI 콘셉트",
                            "caption": "휴식: 작은 호흡과 편안한 자세에 집중할 수 있는 상태.",
                            "fit": "contain",
                            "presentation": "portrait"
                        }
                    ]
                }
            ],
            "faqs": [
                {
                    "question": "15초는 Seedance 2.0의 고정 제한인가요?",
                    "answer": "이 글의 약 15초는 이번 제작 테스트의 길이입니다. 모델이나 플랫폼의 최대 길이 또는 모든 계정에 적용되는 규격을 의미하지 않습니다."
                },
                {
                    "question": "길게 작성한 프롬프트가 더 정확했나요?",
                    "answer": "이번 제작에서는 길이보다 각 장면의 행동을 단순하게 정하는 것이 관리에 도움이 되었습니다. 중요한 문구는 생성 영상 안에 만들기보다 편집 과정에서 추가했습니다."
                }
            ],
            "related": [
                {
                    "label": "관련 제작 경험",
                    "title": "Seedance 2.0: 사람·반려동물 이미지 참조와 Text-to-Video",
                    "href": "/ko/insights/seedance-2-pet-human-reference-test"
                },
                {
                    "label": "관련 제작 경험",
                    "title": "반려동물 추모영상: 이별보다 행복했던 기억",
                    "href": "/ko/insights/ai-pet-memorial-memory-film"
                }
            ]
        }
    }
};
}),
"[project]/lib/practicalResources.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createPracticalResourceMetadata",
    ()=>createPracticalResourceMetadata,
    "getPracticalResource",
    ()=>getPracticalResource,
    "isPracticalResourceSlug",
    ()=>isPracticalResourceSlug,
    "practicalResourceSlugs",
    ()=>practicalResourceSlugs,
    "practicalResources",
    ()=>practicalResources
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$localization$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/localization.ts [app-rsc] (ecmascript)");
;
const practicalResourceSlugs = [
    "ai-video-shot-list-template",
    "first-shot-image-review-checklist",
    "ai-video-prompt-simplification-worksheet",
    "ai-video-error-review-sheet",
    "shorts-publishing-checklist",
    "long-form-relaxing-video-planning-sheet",
    "ai-video-continuity-checklist",
    "ai-video-asset-organization-guide"
];
const published = "2026-07-29";
const practicalResources = [
    {
        slug: "ai-video-shot-list-template",
        published,
        updated: published,
        keywords: [
            "AI video shot list",
            "production planning",
            "scene planning",
            "AI 영상 샷 리스트",
            "영상 기획"
        ],
        en: {
            title: "AI Video Shot List Template",
            category: "Planning Template",
            description: "A printable shot-planning template for defining every AI video scene before image generation, animation, and editing begin.",
            intro: "Use one copy for each planned shot. The template keeps creative intent, composition, continuity, and delivery requirements visible in one place, so a scene can be reviewed before generation time is spent.",
            instructions: [
                "Start with the scene purpose and the one story beat the audience must understand.",
                "Complete the visual and timing fields before creating the First Shot.",
                "Review the transition field together with the previous and next shots."
            ],
            fields: [
                {
                    label: "Scene number",
                    hint: "Example: 03"
                },
                {
                    label: "Scene purpose",
                    hint: "What must this shot communicate?",
                    multiline: true
                },
                {
                    label: "Aspect ratio and estimated duration",
                    hint: "Delivery ratio and approximate screen time"
                },
                {
                    label: "Starting frame",
                    hint: "Describe the approved opening composition",
                    multiline: true
                },
                {
                    label: "Character position",
                    hint: "Position, facing direction, and eyeline"
                },
                {
                    label: "Primary action",
                    hint: "One clearly readable action",
                    multiline: true
                },
                {
                    label: "Camera composition",
                    hint: "Shot size, angle, distance, and any intentional movement"
                },
                {
                    label: "Background and lighting",
                    hint: "Location, time, light direction, and mood",
                    multiline: true
                },
                {
                    label: "Required props",
                    hint: "Only props needed for the action or story"
                },
                {
                    label: "Connection to next scene",
                    hint: "Direct continuation, cut, dissolve, or separate setup",
                    multiline: true
                }
            ],
            checklist: [
                "The scene has one clear purpose.",
                "The planned action fits the estimated duration.",
                "Character position and camera direction support the adjacent shots.",
                "Only necessary props and background details are listed.",
                "The next-scene connection has been reviewed before generation."
            ],
            tips: [
                "Test difficult or continuity-critical shots early.",
                "If one shot contains several independent actions, split it into separate rows.",
                "Record approved changes on the sheet so the shot list matches the final edit."
            ],
            relatedGuide: {
                title: "AI Storyboarding Guide",
                href: "/insights/ai-storyboarding-guide"
            }
        },
        ko: {
            title: "AI 영상 샷 리스트 템플릿",
            category: "기획 템플릿",
            description: "이미지 생성과 영상 편집을 시작하기 전에 장면의 목적, 구도, 행동과 연결 방식을 정리하는 인쇄용 샷 리스트입니다.",
            intro: "계획한 샷마다 한 장씩 작성해 보세요. 장면의 의도와 화면 구성, 연속성, 납품 조건을 한곳에서 확인할 수 있어 생성 작업 전에 빠진 요소를 점검하기 좋습니다.",
            instructions: [
                "먼저 장면의 목적과 시청자가 이해해야 할 한 가지 내용을 적습니다.",
                "First Shot을 만들기 전에 화면과 길이 관련 항목을 완성합니다.",
                "이전 장면과 다음 장면을 함께 보며 연결 방식을 검토합니다."
            ],
            fields: [
                {
                    label: "장면 번호",
                    hint: "예: 03"
                },
                {
                    label: "장면 목적",
                    hint: "이 장면에서 반드시 전달해야 할 내용",
                    multiline: true
                },
                {
                    label: "화면 비율과 예상 길이",
                    hint: "최종 화면 비율과 대략적인 노출 시간"
                },
                {
                    label: "시작 화면",
                    hint: "승인할 첫 화면의 구도를 설명해 주세요.",
                    multiline: true
                },
                {
                    label: "캐릭터 위치",
                    hint: "위치, 바라보는 방향과 시선"
                },
                {
                    label: "핵심 행동",
                    hint: "명확하게 읽히는 행동 한 가지",
                    multiline: true
                },
                {
                    label: "카메라 구도",
                    hint: "샷 크기, 각도, 거리와 필요한 움직임"
                },
                {
                    label: "배경과 조명",
                    hint: "장소, 시간대, 빛의 방향과 분위기",
                    multiline: true
                },
                {
                    label: "필요한 소품",
                    hint: "행동과 이야기에 꼭 필요한 소품만 작성"
                },
                {
                    label: "다음 장면 연결 방식",
                    hint: "직접 연결, 컷, 디졸브 또는 별도 장면",
                    multiline: true
                }
            ],
            checklist: [
                "장면의 목적이 한 가지로 분명합니다.",
                "계획한 행동이 예상 길이 안에 들어옵니다.",
                "캐릭터 위치와 카메라 방향이 앞뒤 장면과 맞습니다.",
                "꼭 필요한 소품과 배경 요소만 적었습니다.",
                "생성 전에 다음 장면의 연결 방식을 검토했습니다."
            ],
            tips: [
                "난도가 높거나 연속성이 중요한 장면부터 먼저 테스트해 보세요.",
                "한 샷에 독립적인 행동이 여러 개라면 행을 나누는 편이 좋습니다.",
                "승인된 변경 사항을 기록해 최종 편집본과 샷 리스트가 어긋나지 않게 관리하세요."
            ],
            relatedGuide: {
                title: "AI 스토리보드 제작 가이드 (영문)",
                href: "/insights/ai-storyboarding-guide"
            }
        }
    },
    {
        slug: "first-shot-image-review-checklist",
        published,
        updated: published,
        keywords: [
            "First Shot review",
            "reference image checklist",
            "AI image review",
            "First Shot 검토",
            "기준 이미지"
        ],
        en: {
            title: "First Shot Image Review Checklist",
            category: "Image Review Checklist",
            description: "A practical review sheet for approving a First Shot image before it becomes the visual foundation of an AI video scene.",
            intro: "A visually appealing still is not always easy to animate. Use this checklist at full size and at delivery size to confirm identity, composition, lighting, and elements that may become unstable once motion begins.",
            instructions: [
                "Compare the image with the approved character and scene references.",
                "Review it once for visual quality and again for animation practicality.",
                "Record any required correction before the image is approved for video generation."
            ],
            fields: [
                {
                    label: "Shot or scene ID",
                    hint: "Project and shot reference"
                },
                {
                    label: "Character appearance and age",
                    hint: "Matches the approved reference?"
                },
                {
                    label: "Face, ears, eyes, and tail",
                    hint: "Note any shape or proportion issue",
                    multiline: true
                },
                {
                    label: "Body size and pose",
                    hint: "Stable, readable, and physically plausible?"
                },
                {
                    label: "Aspect ratio",
                    hint: "Matches the intended delivery format"
                },
                {
                    label: "Safe area",
                    hint: "Important subjects clear of interface and crop zones"
                },
                {
                    label: "Camera height and distance",
                    hint: "Angle, eyeline, and subject scale"
                },
                {
                    label: "Background and props",
                    hint: "Structure, placement, and unwanted complexity",
                    multiline: true
                },
                {
                    label: "Light direction and color",
                    hint: "Direction, contrast, and color continuity"
                },
                {
                    label: "Hard-to-animate elements",
                    hint: "Fine details, overlaps, reflections, text, or unstable geometry",
                    multiline: true
                }
            ],
            checklist: [
                "The character identity reads correctly at full size.",
                "Small anatomical features are complete and consistent.",
                "The pose leaves room for the intended action.",
                "The subject remains readable inside the final crop and safe area.",
                "Background, props, and lighting can remain stable during motion.",
                "No visible element depends on impossible or ambiguous geometry."
            ],
            tips: [
                "Zoom in on the face and extremities, then review the entire silhouette.",
                "Avoid approving a frame just because the lighting is attractive.",
                "If a correction changes composition significantly, repeat the full review."
            ],
            relatedGuide: {
                title: "How to Extend AI Video Scenes Naturally in Google Flow",
                href: "/insights/extend-ai-video-scenes-google-flow"
            }
        },
        ko: {
            title: "First Shot 이미지 검토 체크리스트",
            category: "이미지 검토 체크리스트",
            description: "AI 영상 장면의 기준이 될 First Shot 이미지를 승인하기 전에 외형, 구도, 조명과 영상화 난도를 확인하는 검토표입니다.",
            intro: "보기 좋은 한 장의 이미지가 항상 자연스러운 영상으로 이어지는 것은 아닙니다. 원본 크기와 최종 노출 크기에서 각각 확인하고, 움직임이 시작되었을 때 불안정해질 요소를 생성 전에 찾아보세요.",
            instructions: [
                "승인된 캐릭터와 장면 기준 이미지 옆에 놓고 비교합니다.",
                "시각적 완성도와 영상화 가능성을 나누어 두 번 검토합니다.",
                "수정할 부분을 기록한 뒤에만 영상 생성용 이미지로 승인합니다."
            ],
            fields: [
                {
                    label: "샷 또는 장면 ID",
                    hint: "프로젝트와 샷 식별 정보"
                },
                {
                    label: "캐릭터 외형과 나이",
                    hint: "승인된 기준과 일치하는지 확인"
                },
                {
                    label: "얼굴, 귀, 눈, 꼬리 형태",
                    hint: "모양이나 비율 문제를 기록해 주세요.",
                    multiline: true
                },
                {
                    label: "몸 크기와 자세",
                    hint: "안정적이고 읽기 쉬우며 자연스러운지 확인"
                },
                {
                    label: "화면 비율",
                    hint: "최종 배포 형식과 일치하는지 확인"
                },
                {
                    label: "안전 영역",
                    hint: "중요한 피사체가 UI와 크롭 영역을 피하는지 확인"
                },
                {
                    label: "카메라 높이와 거리",
                    hint: "각도, 시선과 화면 속 피사체 크기"
                },
                {
                    label: "배경과 소품",
                    hint: "구조, 위치와 불필요한 복잡성을 기록",
                    multiline: true
                },
                {
                    label: "빛의 방향과 색감",
                    hint: "방향, 대비와 앞뒤 장면의 색감"
                },
                {
                    label: "영상으로 만들기 어려운 요소",
                    hint: "미세 묘사, 겹침, 반사, 글자 또는 불안정한 형태",
                    multiline: true
                }
            ],
            checklist: [
                "원본 크기에서 캐릭터 정체성이 정확하게 보입니다.",
                "작은 신체 특징이 빠짐없이 일관됩니다.",
                "계획한 행동을 수행할 수 있는 자세와 여유가 있습니다.",
                "최종 크롭과 안전 영역 안에서 피사체가 잘 보입니다.",
                "배경, 소품과 조명이 움직이는 동안 유지될 수 있습니다.",
                "모호하거나 물리적으로 성립하기 어려운 형태가 없습니다."
            ],
            tips: [
                "얼굴과 손발 같은 끝부분을 확대해서 본 뒤 전체 실루엣도 확인하세요.",
                "조명이 좋아 보인다는 이유만으로 바로 승인하지 마세요.",
                "수정으로 구도가 크게 바뀌었다면 전체 항목을 다시 검토하세요."
            ],
            relatedGuide: {
                title: "Google Flow에서 AI 영상 장면을 자연스럽게 연장하는 방법",
                href: "/ko/insights/extend-ai-video-scenes-google-flow"
            }
        }
    },
    {
        slug: "ai-video-prompt-simplification-worksheet",
        published,
        updated: published,
        keywords: [
            "AI prompt simplification",
            "motion planning",
            "AI video worksheet",
            "프롬프트 단순화",
            "AI 영상 워크시트"
        ],
        en: {
            title: "AI Video Prompt Simplification Worksheet",
            category: "Prompt Planning Worksheet",
            description: "A worksheet for reducing a crowded AI video direction into one clear action, stable conditions, and a manageable shot.",
            intro: "This worksheet does not provide a finished prompt. It helps you decide what the shot truly needs, what can remain fixed, and when a complex idea should become two separate scenes.",
            instructions: [
                "Write the original scene idea in plain language without model-specific syntax.",
                "Circle one action that must succeed and move everything else into keep, remove, or split.",
                "Use the completed decisions to write your own tool-appropriate direction."
            ],
            fields: [
                {
                    label: "Original scene idea",
                    hint: "Describe the intended moment in ordinary language",
                    multiline: true
                },
                {
                    label: "One essential action",
                    hint: "The single action that must succeed",
                    multiline: true
                },
                {
                    label: "Elements that must stay fixed",
                    hint: "Identity, pose details, props, background, or light",
                    multiline: true
                },
                {
                    label: "Actions that can be removed",
                    hint: "Secondary gestures or events that do not change the story",
                    multiline: true
                },
                {
                    label: "Camera movement decision",
                    hint: "None, or one purposeful movement with a reason"
                },
                {
                    label: "Character movement decision",
                    hint: "Stationary, small movement, or clear travel"
                },
                {
                    label: "Background change decision",
                    hint: "Fixed, subtle environment motion, or separate shot"
                },
                {
                    label: "When to split into two scenes",
                    hint: "Identify the natural cut between independent actions",
                    multiline: true
                },
                {
                    label: "Negative-direction review",
                    hint: "Replace long lists of prohibitions with clear positive direction where possible",
                    multiline: true
                }
            ],
            checklist: [
                "Only one primary action remains.",
                "Camera and character movement do not compete.",
                "The background does not change without a story reason.",
                "Independent actions have been separated into different shots.",
                "Negative instructions are limited to essential failure risks."
            ],
            tips: [
                "Specific timing is more useful than adding more adjectives.",
                "If the shot cannot be summarized in one sentence, consider dividing it.",
                "Keep proprietary identity references and internal production instructions outside shared worksheets."
            ],
            relatedGuide: {
                title: "Image-to-Video Prompts: A Practical Guide",
                href: "/insights/image-to-video-prompts"
            }
        },
        ko: {
            title: "AI 영상 프롬프트 단순화 워크시트",
            category: "프롬프트 기획 워크시트",
            description: "복잡한 AI 영상 지시를 한 가지 핵심 행동과 안정적인 조건으로 정리하고 장면을 나눌 시점을 판단하는 워크시트입니다.",
            intro: "이 자료는 완성 프롬프트를 제공하지 않습니다. 장면에 꼭 필요한 요소와 고정할 요소를 구분하고, 복잡한 아이디어를 두 장면으로 나눌지 결정하는 데 활용하세요.",
            instructions: [
                "모델별 문법을 쓰지 말고 원래 장면 아이디어를 평범한 문장으로 적습니다.",
                "반드시 성공해야 하는 행동 하나를 고르고 나머지는 유지, 제거 또는 분리 항목으로 옮깁니다.",
                "완성된 판단을 바탕으로 사용하는 도구에 맞는 지시를 직접 작성합니다."
            ],
            fields: [
                {
                    label: "원래 장면 아이디어",
                    hint: "원하는 순간을 일반적인 문장으로 설명해 주세요.",
                    multiline: true
                },
                {
                    label: "반드시 필요한 핵심 행동 1개",
                    hint: "이 장면에서 꼭 성공해야 하는 단일 행동",
                    multiline: true
                },
                {
                    label: "유지해야 할 요소",
                    hint: "외형, 자세, 소품, 배경 또는 조명",
                    multiline: true
                },
                {
                    label: "제거 가능한 행동",
                    hint: "이야기에 영향을 주지 않는 부수 행동이나 사건",
                    multiline: true
                },
                {
                    label: "카메라 움직임 사용 여부",
                    hint: "사용하지 않음 또는 이유가 분명한 한 가지 움직임"
                },
                {
                    label: "캐릭터 이동 여부",
                    hint: "고정, 작은 움직임 또는 명확한 이동"
                },
                {
                    label: "배경 변화 여부",
                    hint: "고정, 미세한 환경 움직임 또는 별도 장면"
                },
                {
                    label: "한 장면을 두 장면으로 나눌 기준",
                    hint: "서로 독립적인 행동 사이의 자연스러운 컷 지점",
                    multiline: true
                },
                {
                    label: "부정 지시 점검",
                    hint: "긴 금지 목록을 가능한 범위에서 명확한 긍정 지시로 바꿔 보세요.",
                    multiline: true
                }
            ],
            checklist: [
                "핵심 행동이 한 가지만 남았습니다.",
                "카메라와 캐릭터 움직임이 서로 경쟁하지 않습니다.",
                "이야기상 이유 없이 배경이 변하지 않습니다.",
                "독립적인 행동은 서로 다른 샷으로 나눴습니다.",
                "부정 지시는 꼭 피해야 할 오류에만 사용했습니다."
            ],
            tips: [
                "형용사를 늘리는 것보다 동작의 순서와 시간을 명확히 하는 편이 유용합니다.",
                "한 문장으로 요약하기 어려운 장면이라면 나누는 것을 검토하세요.",
                "비공개 캐릭터 기준과 내부 제작 지시는 공유용 워크시트에 기록하지 마세요."
            ],
            relatedGuide: {
                title: "이미지 투 비디오 프롬프트 실전 가이드 (영문)",
                href: "/insights/image-to-video-prompts"
            }
        }
    },
    {
        slug: "ai-video-error-review-sheet",
        published,
        updated: published,
        keywords: [
            "AI video error review",
            "generation QA",
            "AI 오류 검토",
            "영상 품질 관리"
        ],
        en: {
            title: "AI Video Error Review Sheet",
            category: "Quality Review Sheet",
            description: "A structured review sheet for identifying AI video failures and choosing whether to regenerate, edit, or discard a result.",
            intro: "Review the clip at normal speed, frame by frame, and beside its reference image. Record the first frame where a problem appears and choose the least wasteful resolution instead of regenerating automatically.",
            instructions: [
                "Watch once without pausing to judge the overall shot.",
                "Inspect the face, body, props, background, camera, and lighting separately.",
                "Select regenerate, edit, or discard and record the reason."
            ],
            fields: [
                {
                    label: "Clip ID and version",
                    hint: "Shot, generation, and review version"
                },
                {
                    label: "First affected frame or time",
                    hint: "Where the issue becomes visible"
                },
                {
                    label: "Face and body deformation",
                    hint: "Identity, expression, silhouette, or anatomy",
                    multiline: true
                },
                {
                    label: "Fingers, paws, feet, or legs",
                    hint: "Missing, merged, duplicated, or unstable parts",
                    multiline: true
                },
                {
                    label: "Character count or duplication",
                    hint: "Unexpected extra subject or repeated body part"
                },
                {
                    label: "Prop shape and color",
                    hint: "Change, disappearance, or incorrect interaction"
                },
                {
                    label: "Background structure",
                    hint: "Geometry, placement, or continuity change",
                    multiline: true
                },
                {
                    label: "Unwanted camera movement",
                    hint: "Pan, zoom, shake, or drift"
                },
                {
                    label: "Lighting and color shift",
                    hint: "Unexpected direction, exposure, or palette change"
                },
                {
                    label: "Off-screen re-entry",
                    hint: "Appearance or position after the character returns",
                    multiline: true
                },
                {
                    label: "Resolution decision",
                    hint: "Regenerate, edit, or discard — include the reason",
                    multiline: true
                }
            ],
            checklist: [
                "The full clip and the transition frames were both reviewed.",
                "The issue is described with a location, not only a general impression.",
                "The approved reference was used for comparison.",
                "An edit is considered before regeneration when the error is local and repairable.",
                "Discarded results are not reused accidentally."
            ],
            tips: [
                "Separate model failures from editing or export problems.",
                "Save one representative failure note when it can prevent the same issue later.",
                "Do not spend time repairing a clip whose main action or identity is already unusable."
            ],
            relatedGuide: {
                title: "8 Common AI Video Generation Failures We Encountered",
                href: "/insights/common-ai-video-generation-failures"
            }
        },
        ko: {
            title: "AI 영상 생성 오류 검토표",
            category: "품질 검토표",
            description: "AI 영상의 오류를 구체적으로 기록하고 재생성, 편집 또는 폐기 중 적절한 해결 방법을 선택하는 검토표입니다.",
            intro: "영상을 정상 속도와 프레임 단위로 각각 확인하고 기준 이미지와 나란히 비교해 보세요. 오류가 처음 보이는 위치를 적은 뒤 무조건 재생성하기보다 가장 효율적인 해결 방법을 선택합니다.",
            instructions: [
                "먼저 멈추지 않고 한 번 재생해 장면 전체를 판단합니다.",
                "얼굴, 신체, 소품, 배경, 카메라와 조명을 나누어 확인합니다.",
                "재생성, 편집 또는 폐기 중 하나를 고르고 이유를 기록합니다."
            ],
            fields: [
                {
                    label: "클립 ID와 버전",
                    hint: "샷, 생성본과 검토 버전"
                },
                {
                    label: "오류가 시작되는 프레임 또는 시간",
                    hint: "문제가 처음 보이는 위치"
                },
                {
                    label: "얼굴과 신체 변형",
                    hint: "정체성, 표정, 실루엣 또는 해부학적 문제",
                    multiline: true
                },
                {
                    label: "손가락, 발, 다리 오류",
                    hint: "누락, 결합, 중복 또는 형태 흔들림",
                    multiline: true
                },
                {
                    label: "캐릭터 수 증가 또는 중복",
                    hint: "예상하지 않은 피사체나 신체 일부의 반복"
                },
                {
                    label: "소품 모양과 색상 변경",
                    hint: "형태 변화, 사라짐 또는 잘못된 상호작용"
                },
                {
                    label: "배경 구조 변경",
                    hint: "형태, 위치 또는 연속성 문제",
                    multiline: true
                },
                {
                    label: "원하지 않은 카메라 이동",
                    hint: "팬, 줌, 흔들림 또는 드리프트"
                },
                {
                    label: "조명과 색감 변화",
                    hint: "방향, 노출 또는 색상 변화"
                },
                {
                    label: "화면 밖 캐릭터의 재등장",
                    hint: "다시 나타난 뒤의 외형과 위치",
                    multiline: true
                },
                {
                    label: "해결 방법 선택",
                    hint: "재생성, 편집 또는 폐기 — 선택 이유 포함",
                    multiline: true
                }
            ],
            checklist: [
                "전체 클립과 장면 연결 프레임을 모두 확인했습니다.",
                "막연한 느낌이 아니라 오류 위치와 내용을 기록했습니다.",
                "승인된 기준 이미지와 비교했습니다.",
                "부분적으로 고칠 수 있는 오류라면 재생성 전에 편집 가능성을 검토했습니다.",
                "폐기한 결과물이 실수로 다시 사용되지 않게 표시했습니다."
            ],
            tips: [
                "생성 모델의 오류와 편집 또는 내보내기 오류를 구분하세요.",
                "같은 문제를 예방할 수 있다면 대표 실패 사례 한 건은 기록해 두세요.",
                "핵심 행동이나 캐릭터 정체성이 이미 무너진 클립은 과도하게 보정하지 마세요."
            ],
            relatedGuide: {
                title: "FourFeetz 제작 중 실제로 겪은 AI 영상 생성 실패 사례 8가지",
                href: "/ko/insights/common-ai-video-generation-failures"
            }
        }
    },
    {
        slug: "shorts-publishing-checklist",
        published,
        updated: published,
        keywords: [
            "Shorts publishing checklist",
            "vertical video QA",
            "쇼츠 업로드 체크리스트",
            "9:16 영상"
        ],
        en: {
            title: "Shorts Publishing Checklist",
            category: "Publishing Checklist",
            description: "A final mobile-first review checklist for vertical video framing, audio, metadata, thumbnails, and website links.",
            intro: "Use this after the edit is locked and before uploading. Platform interfaces and requirements can change, so confirm current publishing specifications in the destination platform while using this sheet for creative and quality review.",
            instructions: [
                "Review the exported file on a phone, not only in the editing timeline.",
                "Check the opening, safe areas, subtitles, audio, and thumbnail separately.",
                "Open every included website link before publishing."
            ],
            fields: [
                {
                    label: "Video title",
                    hint: "Final publishing title"
                },
                {
                    label: "9:16 resolution check",
                    hint: "Confirm the current platform requirements"
                },
                {
                    label: "Video length",
                    hint: "Final duration and current destination requirements"
                },
                {
                    label: "First 1–2 second focus",
                    hint: "What earns attention immediately?",
                    multiline: true
                },
                {
                    label: "Top and bottom UI safe areas",
                    hint: "Note any element that needs repositioning"
                },
                {
                    label: "Subtitle readability",
                    hint: "Size, contrast, timing, and line breaks"
                },
                {
                    label: "Music and sound-effect levels",
                    hint: "Balanced on phone speakers and headphones"
                },
                {
                    label: "Thumbnail frame",
                    hint: "Selected frame and subject placement"
                },
                {
                    label: "Title and description",
                    hint: "Clear, accurate, and consistent with the video",
                    multiline: true
                },
                {
                    label: "Hashtags",
                    hint: "Relevant tags only; avoid unsupported claims"
                },
                {
                    label: "Website connection",
                    hint: "Final landing-page URL"
                },
                {
                    label: "Mobile final-playback notes",
                    hint: "Record any issue found on the final device",
                    multiline: true
                }
            ],
            checklist: [
                "The export uses the intended 9:16 composition.",
                "The opening is understandable without setup.",
                "Key subjects and captions stay clear of interface areas.",
                "Speech, music, and effects remain comfortable on mobile playback.",
                "The thumbnail represents the actual video.",
                "Title, description, hashtags, and website link are final.",
                "The uploaded preview was watched from beginning to end on a phone."
            ],
            tips: [
                "Recheck current platform settings instead of relying on an old checklist.",
                "Test captions against both bright and dark frames.",
                "Keep the original master and the publishing export as separate versions."
            ],
            relatedGuide: {
                title: "Why AI Shorts Should Be Created in 9:16 from the Start",
                href: "/insights/create-ai-shorts-9-16-from-start"
            }
        },
        ko: {
            title: "쇼츠 업로드 전 최종 점검표",
            category: "업로드 체크리스트",
            description: "세로형 영상의 화면 구성, 오디오, 메타데이터, 썸네일과 웹사이트 링크를 모바일 환경에서 최종 확인하는 체크리스트입니다.",
            intro: "편집이 끝난 뒤 업로드 직전에 사용하세요. 플랫폼 화면과 요구 사항은 바뀔 수 있으므로, 이 자료로 창작물과 품질을 검토하면서 실제 업로드 화면에서 최신 조건도 함께 확인해야 합니다.",
            instructions: [
                "편집 프로그램뿐 아니라 실제 휴대전화에서 최종 파일을 재생합니다.",
                "시작 부분, 안전 영역, 자막, 오디오와 썸네일을 나누어 확인합니다.",
                "게시 전에 포함된 웹사이트 링크를 직접 열어 봅니다."
            ],
            fields: [
                {
                    label: "영상 제목",
                    hint: "최종 업로드 제목"
                },
                {
                    label: "9:16 해상도",
                    hint: "업로드할 플랫폼의 현재 조건과 함께 확인"
                },
                {
                    label: "영상 길이",
                    hint: "최종 재생 시간과 현재 플랫폼 조건"
                },
                {
                    label: "시작 1~2초의 집중 요소",
                    hint: "처음부터 시선을 끄는 요소는 무엇인가요?",
                    multiline: true
                },
                {
                    label: "상단·하단 UI 안전 영역",
                    hint: "위치를 조정해야 할 요소를 기록"
                },
                {
                    label: "자막 가독성",
                    hint: "크기, 대비, 타이밍과 줄바꿈"
                },
                {
                    label: "음악과 효과음 크기",
                    hint: "휴대전화 스피커와 이어폰에서 균형 확인"
                },
                {
                    label: "썸네일 화면",
                    hint: "선택한 프레임과 피사체 위치"
                },
                {
                    label: "제목과 설명",
                    hint: "명확하고 정확하며 영상과 일치하는지 확인",
                    multiline: true
                },
                {
                    label: "해시태그",
                    hint: "관련 있는 태그만 사용하고 근거 없는 표현은 제외"
                },
                {
                    label: "웹사이트 연결",
                    hint: "최종 연결 페이지 URL"
                },
                {
                    label: "모바일 최종 재생 확인",
                    hint: "최종 기기에서 발견한 문제를 기록",
                    multiline: true
                }
            ],
            checklist: [
                "최종 파일이 의도한 9:16 구도를 사용합니다.",
                "별도 설명 없이도 시작 부분을 이해할 수 있습니다.",
                "주요 피사체와 자막이 UI 영역을 피합니다.",
                "모바일 재생에서 대사, 음악과 효과음이 편안하게 들립니다.",
                "썸네일이 실제 영상 내용을 정확히 보여줍니다.",
                "제목, 설명, 해시태그와 웹사이트 링크가 확정되었습니다.",
                "업로드 미리보기를 휴대전화에서 처음부터 끝까지 확인했습니다."
            ],
            tips: [
                "예전 수치에 의존하지 말고 플랫폼의 현재 설정을 다시 확인하세요.",
                "밝은 화면과 어두운 화면에서 자막을 모두 테스트하세요.",
                "원본 마스터와 업로드용 파일을 별도 버전으로 보관하세요."
            ],
            relatedGuide: {
                title: "AI 쇼츠를 처음부터 9:16으로 제작해야 하는 이유",
                href: "/ko/insights/create-ai-shorts-9-16-from-start"
            }
        }
    },
    {
        slug: "long-form-relaxing-video-planning-sheet",
        published,
        updated: published,
        keywords: [
            "relaxing video planning",
            "ambient video worksheet",
            "롱폼 힐링 영상",
            "영상 기획표"
        ],
        en: {
            title: "Long-Form Relaxing Video Planning Sheet",
            category: "Planning Worksheet",
            description: "A planning sheet for building calm long-form videos with restrained character motion, coherent ambience, and reusable segments.",
            intro: "Relaxing videos need controlled change rather than constant action. Define the environment, the character’s resting state, permitted micro-movements, sound, and edit points before producing multiple clips.",
            instructions: [
                "Describe the place and mood before deciding how the character moves.",
                "Separate allowed micro-movements from movements that would break the calm scene.",
                "Plan repeatable sections and transitions while the visual and audio structure is still flexible."
            ],
            fields: [
                {
                    label: "Location and time of day",
                    hint: "Place, season, weather, and time"
                },
                {
                    label: "Overall mood",
                    hint: "A concise emotional and visual direction",
                    multiline: true
                },
                {
                    label: "Character’s base pose",
                    hint: "Stable resting position and eyeline"
                },
                {
                    label: "Allowed micro-movements",
                    hint: "Breathing, blinking, small ear or head movement",
                    multiline: true
                },
                {
                    label: "Large movements to limit",
                    hint: "Actions that change pose, framing, or identity",
                    multiline: true
                },
                {
                    label: "Environmental movement",
                    hint: "Light, steam, rain, leaves, fabric, or other subtle motion",
                    multiline: true
                },
                {
                    label: "Music and ambience",
                    hint: "Music function, environmental sound, and quiet areas",
                    multiline: true
                },
                {
                    label: "Repeatable segment",
                    hint: "Start and end conditions that can connect"
                },
                {
                    label: "Transition points",
                    hint: "Where cuts or short dissolves can remain unobtrusive"
                },
                {
                    label: "Final duration plan",
                    hint: "Section lengths, repeats, and total target duration",
                    multiline: true
                }
            ],
            checklist: [
                "The base pose can remain stable across the sequence.",
                "Micro-movements support the mood instead of drawing attention.",
                "Environment motion has a consistent direction and rhythm.",
                "Music and ambience leave space for quiet moments.",
                "Repeat points and scene transitions have been marked."
            ],
            tips: [
                "Build a short stable segment before planning a long timeline.",
                "Review loops with audio as well as picture.",
                "A cut is often cleaner than forcing continuity across incompatible poses."
            ],
            relatedGuide: {
                title: "How to Create Seamless Loops for Relaxing AI Videos",
                href: "/insights/seamless-loops-relaxing-ai-videos"
            }
        },
        ko: {
            title: "롱폼 힐링 영상 기획표",
            category: "기획 워크시트",
            description: "절제된 캐릭터 움직임, 일관된 분위기와 반복 가능한 구간을 계획하는 롱폼 힐링 영상용 기획표입니다.",
            intro: "힐링 영상은 계속되는 큰 동작보다 통제된 작은 변화가 중요합니다. 여러 클립을 만들기 전에 장소, 캐릭터의 기본 자세, 허용할 미세 움직임, 소리와 편집 지점을 정리하세요.",
            instructions: [
                "캐릭터 움직임보다 먼저 장소와 전체 분위기를 정합니다.",
                "허용할 미세 움직임과 차분한 장면을 깨뜨릴 큰 움직임을 구분합니다.",
                "영상과 오디오 구성이 유연할 때 반복 구간과 전환 위치를 계획합니다."
            ],
            fields: [
                {
                    label: "영상의 장소와 시간대",
                    hint: "장소, 계절, 날씨와 시간"
                },
                {
                    label: "전체 분위기",
                    hint: "감정과 시각 방향을 간결하게 작성",
                    multiline: true
                },
                {
                    label: "캐릭터의 기본 자세",
                    hint: "안정적인 휴식 자세와 시선"
                },
                {
                    label: "허용할 미세 움직임",
                    hint: "호흡, 눈 깜빡임, 작은 귀나 머리 움직임",
                    multiline: true
                },
                {
                    label: "제한할 큰 움직임",
                    hint: "자세, 구도 또는 외형을 크게 바꾸는 행동",
                    multiline: true
                },
                {
                    label: "환경 움직임",
                    hint: "빛, 김, 비, 나뭇잎, 천 등 작은 움직임",
                    multiline: true
                },
                {
                    label: "음악과 환경음",
                    hint: "음악의 역할, 주변 소리와 조용한 구간",
                    multiline: true
                },
                {
                    label: "반복 가능한 구간",
                    hint: "서로 연결할 수 있는 시작과 종료 상태"
                },
                {
                    label: "장면 전환 위치",
                    hint: "컷이나 짧은 디졸브가 자연스러운 지점"
                },
                {
                    label: "최종 영상 길이 계획",
                    hint: "구간별 길이, 반복 횟수와 전체 목표 길이",
                    multiline: true
                }
            ],
            checklist: [
                "기본 자세를 장면 전체에서 안정적으로 유지할 수 있습니다.",
                "미세 움직임이 시선을 빼앗지 않고 분위기를 돕습니다.",
                "환경 움직임의 방향과 리듬이 일관됩니다.",
                "음악과 환경음 사이에 조용한 여유가 있습니다.",
                "반복 지점과 장면 전환 위치를 표시했습니다."
            ],
            tips: [
                "긴 타임라인을 만들기 전에 짧고 안정적인 구간부터 완성하세요.",
                "화면뿐 아니라 오디오도 함께 들으며 반복 지점을 확인하세요.",
                "서로 다른 자세를 억지로 연결하는 것보다 컷이 더 자연스러울 수 있습니다."
            ],
            relatedGuide: {
                title: "힐링 AI 영상을 자연스럽게 반복 재생하는 제작 방법",
                href: "/ko/insights/seamless-loops-relaxing-ai-videos"
            }
        }
    },
    {
        slug: "ai-video-continuity-checklist",
        published,
        updated: published,
        keywords: [
            "AI video continuity",
            "scene connection checklist",
            "AI 영상 연속성",
            "장면 연결"
        ],
        en: {
            title: "AI Video Continuity Checklist",
            category: "Continuity Checklist",
            description: "A scene-to-scene checklist for matching pose, eyeline, camera, props, lighting, wardrobe, weather, and edit points.",
            intro: "Complete this sheet with the last frame of the previous shot and the first frame of the next shot visible together. It helps distinguish a connection that can cut directly from one that needs a dissolve or a separate setup.",
            instructions: [
                "Place the outgoing and incoming frames side by side.",
                "Review spatial continuity before judging color or fine detail.",
                "Choose the edit method only after every mismatch is identified."
            ],
            fields: [
                {
                    label: "Previous scene’s final pose",
                    hint: "Body, head, limbs, and action state",
                    multiline: true
                },
                {
                    label: "Next scene’s starting pose",
                    hint: "What must match and what intentionally changes?",
                    multiline: true
                },
                {
                    label: "Character position and eyeline",
                    hint: "Screen side, facing direction, and gaze"
                },
                {
                    label: "Camera direction and distance",
                    hint: "Angle, shot size, height, and movement"
                },
                {
                    label: "Background prop positions",
                    hint: "Fixed objects and their screen locations",
                    multiline: true
                },
                {
                    label: "Light direction and brightness",
                    hint: "Source direction, exposure, and color"
                },
                {
                    label: "Wardrobe and accessories",
                    hint: "Shape, placement, color, and visibility"
                },
                {
                    label: "Weather and time of day",
                    hint: "Conditions that must carry across the cut"
                },
                {
                    label: "Connection choice",
                    hint: "Direct cut, direct continuation, dissolve, or separate shot"
                },
                {
                    label: "Join-frame notes",
                    hint: "Record the exact mismatch or approved transition",
                    multiline: true
                }
            ],
            checklist: [
                "The final and starting poses support the same action.",
                "Screen direction and eyeline remain understandable.",
                "Camera distance changes intentionally rather than drifting.",
                "Props, wardrobe, lighting, weather, and time remain coherent.",
                "The connection frames have been reviewed one frame at a time."
            ],
            tips: [
                "Judge silhouette and screen direction before small texture differences.",
                "Use a short dissolve only when it supports the edit; it cannot hide every mismatch.",
                "If the character leaves frame, scrutinize identity and position when it returns."
            ],
            relatedGuide: {
                title: "How to Extend AI Video Scenes Naturally in Google Flow",
                href: "/insights/extend-ai-video-scenes-google-flow"
            }
        },
        ko: {
            title: "AI 영상 장면 연속성 체크리스트",
            category: "연속성 체크리스트",
            description: "앞뒤 장면의 자세, 시선, 카메라, 소품, 조명, 의상, 날씨와 편집 지점을 맞추기 위한 장면 연결 체크리스트입니다.",
            intro: "이전 샷의 마지막 프레임과 다음 샷의 첫 프레임을 나란히 놓고 작성하세요. 직접 연결할 수 있는 장면과 디졸브 또는 별도 구성이 필요한 장면을 구분하는 데 도움이 됩니다.",
            instructions: [
                "나가는 프레임과 들어오는 프레임을 나란히 배치합니다.",
                "색감과 작은 묘사보다 먼저 공간 연속성을 확인합니다.",
                "모든 차이를 기록한 뒤 편집 방식을 결정합니다."
            ],
            fields: [
                {
                    label: "이전 장면의 마지막 자세",
                    hint: "몸, 머리, 손발과 행동 상태",
                    multiline: true
                },
                {
                    label: "다음 장면의 시작 자세",
                    hint: "유지할 요소와 의도적으로 바뀌는 요소",
                    multiline: true
                },
                {
                    label: "캐릭터 위치와 시선",
                    hint: "화면 방향, 몸이 향한 쪽과 시선"
                },
                {
                    label: "카메라 방향과 거리",
                    hint: "각도, 샷 크기, 높이와 움직임"
                },
                {
                    label: "배경 소품 위치",
                    hint: "고정된 물체와 화면 안 위치",
                    multiline: true
                },
                {
                    label: "조명의 방향과 밝기",
                    hint: "광원 방향, 노출과 색상"
                },
                {
                    label: "의상과 액세서리",
                    hint: "형태, 위치, 색상과 화면 노출 여부"
                },
                {
                    label: "날씨와 시간대",
                    hint: "컷 사이에 유지해야 하는 환경 조건"
                },
                {
                    label: "연결 방식 선택",
                    hint: "직접 컷, 바로 연장, 디졸브 또는 별도 장면"
                },
                {
                    label: "연결부 프레임 검토",
                    hint: "정확한 불일치 또는 승인한 전환 내용을 기록",
                    multiline: true
                }
            ],
            checklist: [
                "마지막 자세와 시작 자세가 같은 행동으로 이어집니다.",
                "화면 방향과 시선을 자연스럽게 이해할 수 있습니다.",
                "카메라 거리가 의도 없이 변하지 않습니다.",
                "소품, 의상, 조명, 날씨와 시간대가 일관됩니다.",
                "연결부를 프레임 단위로 확인했습니다."
            ],
            tips: [
                "작은 질감 차이보다 실루엣과 화면 방향을 먼저 판단하세요.",
                "짧은 디졸브는 편집 의도가 있을 때 사용하며 모든 오류를 숨길 수는 없습니다.",
                "캐릭터가 화면 밖으로 나갔다면 재등장할 때 외형과 위치를 자세히 확인하세요."
            ],
            relatedGuide: {
                title: "Google Flow에서 AI 영상 장면을 자연스럽게 연장하는 방법",
                href: "/ko/insights/extend-ai-video-scenes-google-flow"
            }
        }
    },
    {
        slug: "ai-video-asset-organization-guide",
        published,
        updated: published,
        keywords: [
            "AI video asset organization",
            "file naming guide",
            "AI 제작 파일 정리",
            "버전 관리"
        ],
        en: {
            title: "AI Video Asset Organization Guide",
            category: "Organization Guide",
            description: "A practical, platform-neutral worksheet for organizing First Shots, generated clips, selects, audio, thumbnails, edits, versions, and backups.",
            intro: "A clear asset structure makes successful shots easy to find and prevents discarded generations from returning to the edit. Adapt the generic labels below to your own storage system without copying private paths or studio-specific names.",
            instructions: [
                "Choose one project root and create folders by asset purpose.",
                "Use the same scene and version identifiers from planning through final delivery.",
                "Complete the backup review after final files and usage records are organized."
            ],
            fields: [
                {
                    label: "Project folder structure",
                    hint: "List the top-level folders used for this project",
                    multiline: true
                },
                {
                    label: "First Shot images",
                    hint: "Location, approval status, and reference version"
                },
                {
                    label: "Generated source videos",
                    hint: "Organize by scene, shot, and generation batch"
                },
                {
                    label: "Selects and rejects",
                    hint: "Keep approved and discarded files clearly separated"
                },
                {
                    label: "Extended scenes",
                    hint: "Connect each extension to its source clip and version"
                },
                {
                    label: "Music and sound effects",
                    hint: "Source, license record, edit version, and mix status"
                },
                {
                    label: "Thumbnails",
                    hint: "Aspect ratio, language, and approved version"
                },
                {
                    label: "Final edits",
                    hint: "Master, platform variants, captions, and delivery copies"
                },
                {
                    label: "File naming pattern",
                    hint: "Project_scene_shot_content_version_status"
                },
                {
                    label: "Version distinction",
                    hint: "Define draft, review, approved, and final labels"
                },
                {
                    label: "Pre-backup review",
                    hint: "Missing assets, licenses, project files, and recovery test",
                    multiline: true
                }
            ],
            checklist: [
                "Every asset belongs to one clearly named project.",
                "First Shots and source videos retain their scene and version relationship.",
                "Selects and rejects cannot be confused in the edit.",
                "Music and sound files include source or rights records.",
                "Final masters and platform exports are clearly distinguished.",
                "The backup includes project files and has been checked for recoverability."
            ],
            tips: [
                "Use short, readable names and put changing information at the end.",
                "Do not overwrite approved files; create a new version.",
                "Document the system in neutral terms that teammates can understand without private machine paths."
            ],
            relatedGuide: {
                title: "A Repeatable AI Video Production Workflow",
                href: "/insights/repeatable-ai-video-workflow"
            }
        },
        ko: {
            title: "AI 영상 제작 파일 정리 가이드",
            category: "파일 정리 가이드",
            description: "First Shot, 생성 원본, 선택본, 오디오, 썸네일, 편집본, 버전과 백업을 체계적으로 관리하는 범용 워크시트입니다.",
            intro: "명확한 파일 구조는 성공한 결과물을 빠르게 찾게 하고 폐기한 생성본이 편집에 다시 들어오는 실수를 줄입니다. 아래의 일반적인 항목을 개인 환경에 맞게 적용하되 비공개 경로나 내부 전용 파일명은 공유하지 마세요.",
            instructions: [
                "프로젝트 기준 폴더 하나를 정하고 자산의 용도별로 하위 폴더를 만듭니다.",
                "기획부터 최종 납품까지 같은 장면과 버전 식별 방식을 사용합니다.",
                "최종 파일과 사용 권리 기록을 정리한 뒤 백업 항목을 점검합니다."
            ],
            fields: [
                {
                    label: "프로젝트별 폴더 구조",
                    hint: "이 프로젝트에서 사용할 최상위 폴더를 작성",
                    multiline: true
                },
                {
                    label: "First Shot 이미지",
                    hint: "보관 위치, 승인 상태와 기준 버전"
                },
                {
                    label: "생성된 원본 영상",
                    hint: "장면, 샷과 생성 묶음별로 정리"
                },
                {
                    label: "선택본과 폐기본",
                    hint: "승인 파일과 제외 파일이 확실히 구분되게 관리"
                },
                {
                    label: "연장 장면",
                    hint: "원본 클립과 연장본의 버전 관계를 기록"
                },
                {
                    label: "음악과 효과음",
                    hint: "출처, 사용 권리 기록, 편집 버전과 믹스 상태"
                },
                {
                    label: "썸네일",
                    hint: "화면 비율, 언어와 승인 버전"
                },
                {
                    label: "최종 편집본",
                    hint: "마스터, 플랫폼별 파일, 자막과 납품본"
                },
                {
                    label: "파일명 작성 방식",
                    hint: "프로젝트_장면_샷_내용_버전_상태"
                },
                {
                    label: "버전 구분",
                    hint: "초안, 검토, 승인과 최종 상태 표기 정의"
                },
                {
                    label: "백업 전 확인 항목",
                    hint: "누락 자산, 사용 권리, 프로젝트 파일과 복구 가능 여부",
                    multiline: true
                }
            ],
            checklist: [
                "모든 자산이 명확한 하나의 프로젝트에 속합니다.",
                "First Shot과 원본 영상의 장면 및 버전 관계를 추적할 수 있습니다.",
                "선택본과 폐기본이 편집 과정에서 섞이지 않습니다.",
                "음악과 사운드 파일에 출처 또는 권리 기록이 있습니다.",
                "최종 마스터와 플랫폼별 내보내기 파일이 구분됩니다.",
                "백업에 프로젝트 파일이 포함되며 복구 가능 여부를 확인했습니다."
            ],
            tips: [
                "짧고 읽기 쉬운 이름을 사용하고 변경되는 정보는 뒤쪽에 배치하세요.",
                "승인된 파일을 덮어쓰지 말고 새 버전을 만드세요.",
                "개인 컴퓨터 경로 없이도 팀원이 이해할 수 있는 중립적인 용어로 체계를 기록하세요."
            ],
            relatedGuide: {
                title: "반복 가능한 AI 영상 제작 워크플로 (영문)",
                href: "/insights/repeatable-ai-video-workflow"
            }
        }
    }
];
function isPracticalResourceSlug(slug) {
    return practicalResourceSlugs.includes(slug);
}
function getPracticalResource(slug) {
    return practicalResources.find((resource)=>resource.slug === slug);
}
function createPracticalResourceMetadata(slug, language) {
    const resource = getPracticalResource(slug);
    const copy = resource[language];
    const englishPath = `/resources/${slug}`;
    const koreanPath = `/ko/resources/${slug}`;
    const path = language === "ko" ? koreanPath : englishPath;
    const title = `${copy.title} | FourFeetz Resources`;
    return {
        title: {
            absolute: title
        },
        description: copy.description,
        alternates: language === "ko" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$localization$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["languageAlternates"])(englishPath, koreanPath) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$localization$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["englishLanguageAlternates"])(englishPath, koreanPath),
        openGraph: {
            type: "website",
            siteName: "FourFeetz Studios",
            title,
            description: copy.description,
            url: path,
            locale: language === "ko" ? "ko_KR" : "en_US",
            alternateLocale: [
                language === "ko" ? "en_US" : "ko_KR"
            ]
        },
        twitter: {
            card: "summary",
            title,
            description: copy.description
        }
    };
}
}),
"[project]/lib/productionInsights.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createProductionInsightMetadata",
    ()=>createProductionInsightMetadata,
    "getProductionInsight",
    ()=>getProductionInsight,
    "productionInsights",
    ()=>productionInsights
]);
function makeGuide(seed) {
    const articleType = [
        "runway-gen45-review",
        "kling-ai-complete-review",
        "best-ai-music-tools"
    ].includes(seed.slug) ? "FourFeetz Studio Analysis" : "FourFeetz Production Guide";
    if ("TURBOPACK compile-time truthy", 1) {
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
            updated: seed.updated ?? "2026-08-20",
            readTime: seed.readTime ?? "8 min read",
            verdict: `Use ${seed.shortTitle} only when it answers this production question: ${seed.productionGoal}. The public method is ${seed.method}.`,
            category: seed.category,
            tags: seed.tags,
            keywords: seed.keywords,
            tools: seed.tools,
            characters: seed.characters,
            sections: [
                {
                    id: "question",
                    title: `${seed.shortTitle}: the decision this page can support`,
                    paragraphs: [
                        `This page asks one production question: can ${seed.topic} support a result where ${seed.productionGoal}? The hard part is ${seed.hardProblem}. It does not claim a universal winner, score, success rate or fixed production time.`,
                        `The review boundary is ${seed.reviewScope}. Anything beyond the files, frames and public project links shown here is a question for a future project, not a completed FourFeetz test.`
                    ]
                },
                {
                    id: "visible-evidence",
                    title: `Visible evidence for ${seed.characters.join(" and ")}`,
                    paragraphs: [
                        `For ${seed.shortTitle}, the repository contains the featured ${seed.characters.join(" and ")} image and the character reference shown below. They support a discussion of composition, identity and review criteria; they do not by themselves prove hidden settings, generation counts or a tool-wide benchmark.`,
                        `The comparison anchor is ${seed.anchor}. This keeps the page tied to observable material instead of borrowing evidence from an unrelated character article.`
                    ],
                    images: [
                        {
                            src: seed.hero,
                            alt: `${seed.characters.join(" and ")} image used for ${seed.shortTitle}`,
                            caption: `The public image associated with this ${seed.shortTitle} article.`
                        },
                        {
                            src: seed.characterReference,
                            alt: `${seed.characters.join(" and ")} character reference`,
                            caption: "A repository character image used only for visible identity and composition review."
                        }
                    ]
                },
                {
                    id: "failure-boundary",
                    title: `Where the ${seed.topic} approach can break`,
                    paragraphs: [
                        `The material is most vulnerable when ${seed.failure}. A polished frame is not enough if it cannot preserve the intended character, action or edit relationship.`,
                        `The appropriate response is ${seed.resolution}. This is a review decision, not a claim that every model or project will behave the same way.`
                    ],
                    note: `Current limitation: ${seed.budgetNote}`
                },
                ...seed.featureSections ?? [],
                {
                    id: "public-method",
                    title: `A bounded method for ${seed.shortTitle}`,
                    paragraphs: [
                        `The public method is ${seed.method}. The useful controls are ${seed.recommendedSettings.join(", ")}. They are planning prompts rather than private presets or guaranteed settings.`,
                        `The ${seed.shortTitle} example below demonstrates instruction order only. It deliberately omits master prompts, character-bible details, weighting logic and private production configuration.`
                    ],
                    prompt: seed.promptExample,
                    table: {
                        title: `${seed.shortTitle}: options and limits`,
                        headers: [
                            "Option",
                            "Useful for",
                            "Limit"
                        ],
                        rows: seed.comparison
                    }
                },
                {
                    id: "scope-and-next-step",
                    title: `What this ${seed.shortTitle} analysis does not establish`,
                    paragraphs: [
                        `This ${seed.shortTitle} article does not establish a numerical rating, a winning tool, a repeatable success percentage or a fixed budget. Tool access, model behavior, credits and terms can change, so those facts must be checked in the live service before production.`,
                        `A future test should keep ${seed.anchor} fixed, change one relevant variable and record whether the result can enter the intended edit. The page remains useful only while its claims stay inside that evidence boundary.`
                    ]
                }
            ],
            faqs: [
                {
                    question: `Is ${seed.shortTitle} a scored review?`,
                    answer: `No. ${seed.shortTitle} is a bounded production guide or studio analysis based on the visible repository evidence and stated limitations.`
                },
                {
                    question: `Does this ${seed.shortTitle} page publish FourFeetz master prompts?`,
                    answer: `No. The ${seed.shortTitle} page shares review questions and a safe instruction example, not private character or workflow settings.`
                }
            ],
            related: [
                {
                    label: "Production workflow",
                    title: "A Repeatable AI Video Workflow",
                    href: "/insights/repeatable-ai-video-workflow"
                },
                {
                    label: "Character review",
                    title: "Character Consistency Guide",
                    href: "/insights/character-consistency-guide"
                }
            ]
        };
    }
    //TURBOPACK unreachable
    ;
    const sharedContext = undefined;
    const reviewContext = undefined;
}
const seeds = [
    {
        slug: "google-flow-complete-guide",
        hero: "/images/insights/production/google-flow-studio-haru.png",
        characters: [
            "HARU"
        ],
        haruFrame: "/images/works/haru-first-journey/hero.png",
        characterReference: "/images/characters/haru/expression.png",
        reviewScope: "beat-sheet intent, shot cards, motion candidates, rough-edit continuity and final approval were reviewed as separate stages",
        budgetNote: "Generation was gated by shot approval, with finishing reserved for material that already passed the rough edit.",
        recommendedSettings: [
            "approved ingredient references",
            "one shot function per generation",
            "locked screen direction",
            "rough-edit test before finishing"
        ],
        resolution: "returning to the shot card, removing simultaneous camera and subject changes, and rebuilding the sequence around one clean HARU action",
        title: "Google Flow Complete Guide: Directing HARU as a Multi-Shot Production",
        shortTitle: "Google Flow Complete Guide",
        description: "The FourFeetz production manual for planning, generating, reviewing and editing a controlled HARU sequence in Google Flow.",
        category: "Workflow",
        tags: [
            "AI VIDEO",
            "WORKFLOW",
            "FILMMAKING",
            "PROMPTS",
            "BEHIND THE SCENES"
        ],
        keywords: [
            "Google Flow",
            "Veo",
            "HARU",
            "AI filmmaking",
            "shot planning"
        ],
        tools: [
            "Google Flow",
            "Editing tools",
            "Image tools"
        ],
        topic: "reference-led multi-shot production in Google Flow",
        productionGoal: "separate HARU shots feel like one directed scene after they enter the edit",
        hardProblem: "keeping identity, screen direction, camera height and afternoon light coherent across independently generated shots",
        anchor: "the approved HARU reference, beat sheet, shot cards and neighboring frames in the rough edit",
        method: "build the sequence outside the generator, approve ingredients, request one shot function at a time and judge every result in the edit",
        failure: "a beautiful clip changed camera height, reversed screen direction and raised the scene energy before the story was ready",
        promptExample: "HARU pauses on the village road, facing screen right. Begin in a stable medium-wide frame at puppy eye level. One slow head turn toward a distant sound; camera remains locked. Late-afternoon key from camera left, quiet breathing, no new objects. Preserve the supplied identity reference.",
        comparison: [
            [
                "Google Flow",
                "Scene development and shot families",
                "Continuity still requires editorial review"
            ],
            [
                "Runway",
                "Fast camera and motion alternatives",
                "May require more handoff planning"
            ],
            [
                "Kling",
                "Continuation and end-frame repair",
                "Best when the destination is already defined"
            ]
        ],
        updated: "2026-07-25",
        readTime: "23 min read",
        featureSections: [
            {
                id: "extend-video",
                title: "Extending a Video in Google Flow",
                paragraphs: [
                    "Flow's Extend workflow is most useful when an approved clip reaches the right moment but needs more screen time or a new story beat. Instead of regenerating the opening, continue from a stable end frame so the next clip inherits the current subject, environment, light and camera relationship. Treat the extension as a new shot decision, not as free extra seconds.",
                    "For the HUGO and HARU meadow sequence, the safest extension point was a frame with readable silhouettes, planted feet and no fast camera move. We described only the next action, kept the camera behavior modest and generated short alternatives. Each result was placed immediately after the source clip to check motion cadence, screen direction and whether the cut seam became visible.",
                    "Extend can preserve useful context, but it does not lock every detail. Character age, anatomy, collar placement, background geography and light can drift as the generated duration grows. A clean first second can also hide a failure near the end, so review the full continuation frame by frame before approving another extension."
                ],
                steps: [
                    "Choose an approved source clip and inspect its final second for a stable pose, clear anatomy and usable composition.",
                    "Set the next beat in one sentence: one subject action, one camera behavior and one intended end state.",
                    "Extend in a short controlled pass; avoid introducing a new location, dramatic camera move and complex performance at the same time.",
                    "Compare the seam at normal speed and frame by frame, checking identity, direction, velocity, lighting and background continuity.",
                    "Place the candidate in the real vertical edit before extending again, then keep only the version that creates a usable next choice."
                ],
                note: "Production rule — never build a long sequence by repeatedly extending an unchecked result. Every accepted continuation becomes the source evidence for the next pass, so a small error compounds quickly."
            },
            {
                id: "extend-production-cautions",
                title: "Real Production Cautions Before You Extend",
                paragraphs: [
                    "The main production risk is compounding drift. A slightly different face or body proportion may look harmless in one continuation, then become the new starting point and grow more obvious in the next. Return to the last approved source whenever identity or anatomy changes; do not ask a later extension to repair an unstable earlier one.",
                    "Motion continuity needs the same attention as appearance. If the source ends during a step, head turn or camera push, the extension must respect direction and speed. Generating from a calm hold is usually more predictable than continuing from motion blur, crossed legs, occlusion or a whip pan. Preserve extra handles around the seam so the editor can trim through the cleanest transition.",
                    "Budget by accepted seconds, not generated seconds. Extensions that pass identity review can still fail because they offer no cut point, repeat an action, change the landscape or move the light source. Save the source clip, extension prompt, model setting, date and rejection reason together so another attempt changes one known variable instead of restarting the search."
                ],
                bullets: [
                    "Lock the delivery ratio before generation; extending a 16:9 composition does not automatically make its action safe for a 9:16 crop.",
                    "Avoid end frames with hidden faces, tangled legs, partial exits, motion blur or objects crossing the subject.",
                    "Check collars, tags, coat texture, eye spacing and body age at the first, middle and final extension frames.",
                    "Listen at the seam after picture approval; music and ambience can reveal a timing discontinuity that the eye misses.",
                    "Keep the original and every approved extension as separate files. Assemble them non-destructively in the editor.",
                    "Confirm current Flow controls, model availability, credits and output limits in the live interface before budgeting a production."
                ],
                table: {
                    title: "Extend failure diagnosis",
                    headers: [
                        "What you see",
                        "Likely cause",
                        "Production response"
                    ],
                    rows: [
                        [
                            "Character changes after the seam",
                            "Unstable end frame or compounded identity drift",
                            "Return to the last approved clip and choose a clearer extension point"
                        ],
                        [
                            "Movement jumps or repeats",
                            "The next beat conflicts with the source velocity",
                            "Simplify the action and preserve direction and pace"
                        ],
                        [
                            "Background or light shifts",
                            "Too much new scene information requested",
                            "Lock location and light; introduce one change only"
                        ],
                        [
                            "Clip looks smooth but cannot cut",
                            "No planned end state or editorial handle",
                            "Define the destination frame before generating again"
                        ]
                    ]
                }
            }
        ]
    },
    {
        slug: "runway-gen45-review",
        hero: "/images/insights/production/runway-gen45-set-hugo.png",
        characters: [
            "HUGO"
        ],
        haruFrame: "/images/shorts/haru/short-001.jpg",
        characterReference: "/images/characters/hugo/portrait.png",
        reviewScope: "body motion, character identity, a camera alternate and the edit decision were assessed in separate passes",
        budgetNote: "Short candidates were reviewed before any hero treatment; current Runway credits and plan limits must be checked live.",
        recommendedSettings: [
            "strong first frame",
            "one body action",
            "one camera move",
            "short test duration before hero pass"
        ],
        resolution: "simplifying HUGO's performance to one measured step, removing the orbit and approving identity before increasing motion",
        title: "Runway Gen-4.5 Review: HUGO Camera Tests on a Real Production Set",
        shortTitle: "Runway Gen-4.5 Review",
        description: "A FourFeetz studio review of Runway Gen-4.5 based on HUGO motion, camera, lighting and editability tests.",
        category: "AI Video",
        tags: [
            "AI VIDEO",
            "TOOLS",
            "FILMMAKING",
            "WORKFLOW",
            "CHARACTERS"
        ],
        keywords: [
            "Runway Gen-4.5",
            "HUGO",
            "camera test",
            "AI video",
            "motion"
        ],
        tools: [
            "Runway",
            "Editing tools",
            "Image tools"
        ],
        topic: "controlled motion and camera testing in Runway Gen-4.5",
        productionGoal: "HUGO's movement stays physically readable and the camera move creates a usable editorial choice",
        hardProblem: "moving a compact calf through frame without age drift, unstable legs or a camera move that overwhelms the performance",
        anchor: "the approved HUGO portrait, taped performance mark, start/end framing and neighboring edit beat",
        method: "test body mechanics in a locked frame, approve identity, then add one modest camera action in a separate pass",
        failure: "a combined walk, turn and orbit produced soft facial geometry, extra leg motion and no stable edit handle",
        promptExample: "HUGO takes one careful step from the taped mark and settles. Low calf-eye camera, slow lateral track only, stable lens behavior, soft key from camera left, preserve cream coat texture and compact calf proportions. Begin and end gently.",
        comparison: [
            [
                "Locked-frame test",
                "Body mechanics and identity",
                "Less cinematic by itself"
            ],
            [
                "Slow lateral track",
                "Walking coverage",
                "Scale drift if speed is vague"
            ],
            [
                "Manual edit or crop",
                "Timing repair",
                "Cannot fix broken anatomy"
            ]
        ]
    },
    {
        slug: "kling-ai-complete-review",
        hero: "/images/insights/production/kling-ai-storyboard-luna.png",
        characters: [
            "LUNA"
        ],
        haruFrame: "/images/shorts/haru/short-002.jpg",
        characterReference: "/images/characters/luna/portrait.png",
        reviewScope: "the handoff frame, continuation, planned end frame and edit-only alternative were reviewed against the same storyboard destination",
        budgetNote: "Only the failing layer was retested; model, duration and output choices can change live credit use.",
        recommendedSettings: [
            "clean handoff frame",
            "defined visual destination",
            "one repair target",
            "frame-by-frame final-second review"
        ],
        resolution: "selecting an earlier clean handoff, holding LUNA's body stable and asking only for the head turn needed by the storyboard",
        title: "Kling AI Complete Review: LUNA, End Frames and Targeted Animation Repair",
        shortTitle: "Kling AI Complete Review",
        description: "A FourFeetz review of Kling AI continuation and repair work, documented through LUNA storyboard and animation tests.",
        category: "AI Video",
        tags: [
            "AI VIDEO",
            "TOOLS",
            "WORKFLOW",
            "CHARACTERS",
            "BEHIND THE SCENES"
        ],
        keywords: [
            "Kling AI",
            "LUNA",
            "End Frame",
            "Continue",
            "video repair"
        ],
        tools: [
            "Kling",
            "Editing tools",
            "Image tools"
        ],
        topic: "continuation, end-frame control and targeted animation repair in Kling AI",
        productionGoal: "LUNA reaches a planned final pose that connects cleanly to the next storyboard frame",
        hardProblem: "extending a useful performance without magnifying small face, paw or collar errors in the handoff frame",
        anchor: "the approved LUNA portrait, storyboard destination, clean handoff frame and next edit composition",
        method: "diagnose the first failing layer, choose the cleanest handoff rather than the longest clip and repair only one problem per pass",
        failure: "continuing from the final available frame preserved duration but amplified a soft muzzle, shifting collar and unstable paw contact",
        promptExample: "Starting from the supplied LUNA frame, LUNA holds the body position and turns only the head toward the storyboard light cue. Camera locked, natural breathing, stable collar and white chest, soft desk-lamp key. Finish in the supplied end composition without adding objects.",
        comparison: [
            [
                "Continue",
                "Clean handoff into a next beat",
                "Amplifies defects in the source frame"
            ],
            [
                "End Frame",
                "Planned destination and transition",
                "Middle motion still needs review"
            ],
            [
                "Edit-only repair",
                "Timing and removal of unstable tails",
                "Cannot create missing action"
            ]
        ]
    },
    {
        slug: "flux-image-guide",
        hero: "/images/characters/ruru/portrait.png",
        characters: [
            "RURU"
        ],
        haruFrame: "/images/works/haru-first-journey/gallery/window-scene.png",
        characterReference: "/images/characters/ruru/expression.png",
        reviewScope: "identity references, composition candidates and the approved still family were reviewed before surface finishing",
        budgetNote: "Image candidates were kept at review quality until identity and composition passed; live plan terms must be checked before use.",
        recommendedSettings: [
            "16:9 delivery frame",
            "one locked identity reference",
            "a small comparison sheet",
            "upscale only after approval"
        ],
        resolution: "returning to the approved RURU silhouette, brown collar, and gold name tag, removing decorative variables and rebuilding composition before surface finish",
        title: "Flux Image Guide: Building Production-Ready HARU Frames",
        shortTitle: "Flux Image Guide",
        description: "A FourFeetz field guide to using Flux-style image generation for character references, cinematic frames and controlled HARU production tests.",
        category: "Images",
        tags: [
            "IMAGES",
            "TOOLS",
            "PROMPTS",
            "CHARACTERS",
            "DESIGN"
        ],
        keywords: [
            "Flux",
            "AI images",
            "reference images",
            "HARU"
        ],
        tools: [
            "Flux",
            "Image tools"
        ],
        topic: "reference-led AI image generation",
        productionGoal: "a still can enter the HARU reference library without creating identity conflicts",
        hardProblem: "moving from an attractive isolated image to a repeatable, production-ready character frame",
        anchor: "the neutral HARU identity portrait and the intended delivery crop",
        method: "lock identity evidence first, test composition second and add cinematic finish only after both pass",
        failure: "surface detail improves while silhouette, age or facial geometry quietly changes",
        promptExample: "A small cream-colored puppy waits beside a canvas field bag in a quiet wooden studio. Medium framing at puppy eye level. Soft window light from camera left, preserved pale-fur detail, simple background shapes, calm attentive expression. Keep the approved collar and compact puppy proportions stable.",
        comparison: [
            [
                "Flux-style generation",
                "Reference and image families",
                "Identity averaging"
            ],
            [
                "Dedicated character image model",
                "Fast controlled variations",
                "Style lock-in"
            ],
            [
                "Manual compositing",
                "Precise layout repair",
                "More finishing time"
            ]
        ]
    },
    {
        slug: "ai-lighting-guide",
        hero: "/images/insights/production/ai-lighting-test-milo.png",
        characters: [
            "MILO"
        ],
        haruFrame: "/images/works/haru-first-journey/gallery/sunset.png",
        characterReference: "/images/characters/milo/expression.png",
        reviewScope: "key-light direction, pale-coat detail and adjacent-shot color were reviewed together before grading",
        budgetNote: "Lighting candidates were compared before grading, while tool credits still vary by model and output choice.",
        recommendedSettings: [
            "one physical key direction",
            "protected pale-skin highlights",
            "locked white-balance note",
            "adjacent-shot review before grade"
        ],
        resolution: "locking the key to camera left, lowering highlight exposure and matching color temperature before any creative grade",
        title: "AI Lighting Guide: Keeping HARU Cinematic and Consistent",
        shortTitle: "AI Lighting Guide",
        description: "Practical lighting direction for AI images and video, based on FourFeetz tests with HARU's pale coat and warm cinematic environments.",
        category: "Filmmaking",
        tags: [
            "AI VIDEO",
            "IMAGES",
            "DESIGN",
            "FILMMAKING",
            "PROMPTS"
        ],
        keywords: [
            "AI lighting",
            "cinematic lighting",
            "pale fur",
            "HARU"
        ],
        tools: [
            "Google Flow",
            "Runway",
            "Image tools"
        ],
        topic: "AI lighting direction",
        productionGoal: "light supports the scene while HARU's pale coat retains texture, shape and emotional readability",
        hardProblem: "keeping key direction and coat color consistent across shots created by different systems",
        anchor: "the scene lighting diagram, key-light direction and approved HARU coat tone",
        method: "define one physical light source, protect exposure on pale fur and match adjacent shots before grading",
        failure: "warmth becomes yellow fur, highlights clip or the key light jumps sides between cuts",
        promptExample: "HARU rests near a cabin window at late afternoon. One soft directional key enters from camera left; the background stays slightly darker than the face. Preserve texture in cream fur, gentle brown bounce from the room, no glowing rim or floating particles. Locked medium shot with one quiet blink.",
        comparison: [
            [
                "Soft window key",
                "Intimate character beats",
                "Flat white fur"
            ],
            [
                "Overcast exterior",
                "Reference continuity",
                "Low separation"
            ],
            [
                "Golden backlight",
                "Transitions and reveals",
                "Yellow color drift"
            ]
        ]
    },
    {
        slug: "camera-movement-guide",
        hero: "/images/insights/production/camera-movement-hugo.png",
        characters: [
            "HUGO"
        ],
        haruFrame: "/images/works/haru-first-journey/gallery/village-road.png",
        characterReference: "/images/characters/hugo/expression.png",
        reviewScope: "the locked composition, subject action, camera alternate and edit handles were reviewed as separate decisions",
        budgetNote: "Motion candidates were judged by editability, and current tool credit terms must be confirmed in the live service.",
        recommendedSettings: [
            "one subject action",
            "one camera action",
            "defined start and end framing",
            "clean edit handles"
        ],
        resolution: "removing the orbit, lowering the virtual camera to HUGO eye level and specifying a single slow lateral track",
        title: "Camera Movement Guide for AI Films: Directing HARU with Purpose",
        shortTitle: "Camera Movement Guide",
        description: "A practical FourFeetz guide to pushes, tracks, pulls, orbits and locked frames in AI video—using real HARU production decisions.",
        category: "Filmmaking",
        tags: [
            "AI VIDEO",
            "FILMMAKING",
            "PROMPTS",
            "WORKFLOW"
        ],
        keywords: [
            "camera movement",
            "AI film",
            "dolly",
            "tracking shot",
            "HARU"
        ],
        tools: [
            "Google Flow",
            "Runway",
            "Kling"
        ],
        topic: "camera movement in AI video",
        productionGoal: "each move changes audience distance for a story reason and still cuts cleanly into the HARU sequence",
        hardProblem: "directing camera motion without overloading the model or turning every quiet beat into spectacle",
        anchor: "the shot purpose, starting frame, ending frame and neighboring screen direction",
        method: "choose the emotional verb, state start and end framing and combine one camera action with one subject action",
        failure: "the camera rushes, changes lens behavior mid-shot or competes with HARU's performance",
        promptExample: "HARU pauses at the edge of a forest path and looks toward camera right. Begin in a stable medium-wide frame at puppy eye level. Make one slow, steady push to a medium frame; no orbit or zoom. HARU turns only the head. Soft morning side light and natural background movement.",
        comparison: [
            [
                "Locked frame",
                "Observation and calm",
                "Unnecessary subject motion"
            ],
            [
                "Slow push",
                "Recognition and intimacy",
                "Rushed ending"
            ],
            [
                "Lateral track",
                "Walking and travel",
                "Scale drift"
            ],
            [
                "Gentle pull-back",
                "Reveal and transition",
                "Invented environment"
            ]
        ]
    },
    {
        slug: "ai-thumbnail-design-guide",
        hero: "/images/insights/ai-thumbnail-design-guide.png",
        characters: [
            "LUNA"
        ],
        haruFrame: "/images/works/haru-first-journey/video-thumbnails/haru-first-journey.jpg",
        characterReference: "/images/characters/luna/expression.png",
        reviewScope: "concept hierarchy, mobile-size readability and the final export were checked in sequence",
        budgetNote: "Only approved image directions moved into manual layout; design labor and live image-tool terms vary by project.",
        recommendedSettings: [
            "platform-ready landscape canvas",
            "one focal face",
            "small-screen readability check",
            "no generated embedded text"
        ],
        resolution: "removing minor props, increasing face-to-background separation and rebuilding type manually outside the generator",
        title: "AI Thumbnail Design Guide: Building Clickable HARU Images Without Noise",
        shortTitle: "AI Thumbnail Design Guide",
        description: "The FourFeetz approach to AI-assisted thumbnail design: clear HARU identity, mobile legibility, honest promise and controlled visual hierarchy.",
        category: "Design",
        tags: [
            "DESIGN",
            "IMAGES",
            "SOCIAL MEDIA",
            "CHARACTERS",
            "TOOLS"
        ],
        keywords: [
            "AI thumbnails",
            "YouTube",
            "thumbnail design",
            "HARU"
        ],
        tools: [
            "Image tools",
            "Editing tools"
        ],
        topic: "AI-assisted thumbnail design",
        productionGoal: "a thumbnail reads on a phone, preserves HARU and honestly previews the film or guide",
        hardProblem: "creating curiosity without clutter, exaggerated expression or a visual promise the content cannot fulfill",
        anchor: "the approved HARU face, one focal action and the final mobile-size preview",
        method: "design hierarchy at thumbnail size, reserve one clear subject zone and use text only when the image cannot carry the promise",
        failure: "extra props, tiny type and exaggerated emotion compete with the character",
        promptExample: "Create a clean 16:9 thumbnail image with HARU on the right third, looking toward one simple glowing storyboard card on the left. Warm cream background, deep brown subject separation, clear eyes and collar, generous negative space, no embedded text, no extra props, readable at small display size.",
        comparison: [
            [
                "Character close-up",
                "Emotion-led episodes",
                "Repetitive expressions"
            ],
            [
                "Character plus object",
                "Tutorial promise",
                "Prop clutter"
            ],
            [
                "Wide cinematic still",
                "Film releases",
                "Weak mobile face read"
            ]
        ]
    },
    {
        slug: "ai-storyboarding-guide",
        hero: "/images/insights/production/ai-storyboarding-haru-pori.png",
        characters: [
            "HARU",
            "PORI"
        ],
        haruFrame: "/images/works/haru-first-journey/gallery/first-step.png",
        characterReference: "/images/characters/pori/expression.png",
        reviewScope: "story beats, shot-card function, screen direction and rough adjacency were reviewed before motion",
        budgetNote: "Board candidates stayed at review quality until timing and adjacency passed; live generation terms vary by tool.",
        recommendedSettings: [
            "a concise beat-card sequence",
            "screen direction locked",
            "wide/medium/close coverage check",
            "vertical-safe action corridor"
        ],
        resolution: "rewriting the beat progression, assigning one editorial function per card and rejecting repeated medium shots",
        title: "AI Storyboarding Guide: Planning HARU Before Generating Video",
        shortTitle: "AI Storyboarding Guide",
        description: "How FourFeetz turns story beats into shot cards, reference frames and edit-ready AI storyboards without exposing private master prompts.",
        category: "Workflow",
        tags: [
            "WORKFLOW",
            "FILMMAKING",
            "IMAGES",
            "PROMPTS",
            "BEHIND THE SCENES"
        ],
        keywords: [
            "AI storyboard",
            "shot list",
            "previsualization",
            "HARU"
        ],
        tools: [
            "Google Flow",
            "Image tools",
            "Editing tools"
        ],
        topic: "AI storyboarding and previsualization",
        productionGoal: "every generated shot has a distinct editorial function and a planned relationship to the shots around it",
        hardProblem: "turning a written emotional beat into coverage that progresses instead of repeating pleasant medium shots",
        anchor: "the beat sentence, screen direction, action phase, camera distance and lighting continuity",
        method: "write beats first, create one shot card per function and test adjacency before motion",
        failure: "individual frames look beautiful but provide no progression, coverage or clean transition",
        promptExample: "Storyboard frame from the middle of the sequence. HARU has just heard a distant bell and pauses on the forest path. Medium profile frame, facing screen right, front paw lifted, quiet curiosity rather than fear. Morning key from left. Preserve empty space ahead of HARU for the next shot's direction.",
        comparison: [
            [
                "Text shot list",
                "Fast story logic",
                "Weak spatial evidence"
            ],
            [
                "Generated boards",
                "Mood and camera tests",
                "False sense of finish"
            ],
            [
                "Rough edit animatic",
                "Timing and adjacency",
                "Requires disciplined labels"
            ]
        ]
    },
    {
        slug: "character-consistency-guide",
        hero: "/images/works/haru-first-journey/gallery/arrival.png",
        heroAlt: "HARU standing beside an open car door in a published First Journey production frame",
        heroCaption: "A published HARU film frame used to review whether identity remains recognizable after environment, lighting and composition are introduced.",
        characters: [
            "HARU",
            "PORI",
            "LUNA",
            "HUGO",
            "RURU",
            "MILO"
        ],
        haruFrame: "/images/works/haru-first-journey/gallery/car-ride.png",
        characterReference: "/images/characters/haru/portrait.png",
        reviewScope: "neutral identity evidence, production frames and visible continuity failures were reviewed by character and shot purpose",
        budgetNote: "Identity work is approved by visible character and angle needs; private weighting and project costs are not published.",
        recommendedSettings: [
            "neutral front and three-quarter anchors",
            "silhouette review first",
            "accessory scale checklist",
            "behavior note per character"
        ],
        resolution: "separating identity facts from shot facts and rebuilding conflicting references before generating another scene",
        title: "Character Consistency Guide: Keeping HARU Recognizable Across AI Shots",
        shortTitle: "Character Consistency Guide",
        description: "The FourFeetz consistency system for silhouette, face, fur, accessories, scale and behavior across AI-generated HARU images and video.",
        category: "Characters",
        tags: [
            "CHARACTERS",
            "AI VIDEO",
            "IMAGES",
            "WORKFLOW",
            "PROMPTS"
        ],
        keywords: [
            "character consistency",
            "AI character",
            "reference sheet",
            "HARU"
        ],
        tools: [
            "Google Flow",
            "Runway",
            "Kling",
            "Image tools"
        ],
        topic: "AI character consistency",
        productionGoal: "the audience experiences one stable HARU performance across changes in camera, light, environment and tool",
        hardProblem: "protecting identity through turns, occlusion, perspective, motion and different model interpretations",
        anchor: "the HARU identity sheet, expression anchors and protected accessory checklist",
        method: "review silhouette before face, face before material and material before finishing; redesign shots that demand unsupported geometry",
        failure: "the face survives while age, body, coat, collar or temperament changes",
        promptExample: "Use the approved HARU reference as identity evidence. HARU sits in a three-quarter view beside a wooden trail sign, compact puppy proportions, pale cream coat, light tan ears, brown collar and calm attentive expression. Change only the camera angle and environment; preserve age, muzzle width, eye spacing and accessory scale.",
        comparison: [
            [
                "Single hero reference",
                "Simple frontal shots",
                "Weak angle evidence"
            ],
            [
                "Curated reference set",
                "Production sequences",
                "Conflicting inputs if uncurated"
            ],
            [
                "End-frame control",
                "Defined transitions",
                "Unstable middle frames"
            ]
        ]
    },
    {
        slug: "best-ai-music-tools",
        hero: "/images/insights/production/ai-music-pori.png",
        characters: [
            "PORI"
        ],
        haruFrame: "/images/works/haru-first-journey/video-thumbnails/haru-window-scene.jpg",
        characterReference: "/images/characters/pori/portrait.png",
        reviewScope: "cue structure, edit points, ambience space and usage rights were reviewed against the picture edit",
        budgetNote: "Only cues that fit the edit moved into stem or mix work; subscription and commercial-rights terms must be checked live.",
        recommendedSettings: [
            "a restrained tempo starting point",
            "section-based cue length",
            "instrumental only",
            "frequency space for ambience and narration"
        ],
        resolution: "removing dense layers, shortening the harmonic arc and rebuilding the cue around PORI's simple felt-piano motif",
        title: "Best AI Music Tools for Creators: The HARU Production Test",
        shortTitle: "Best AI Music Tools",
        description: "An honest FourFeetz framework for testing AI music tools by editability, emotional restraint, stems, rights and fit with HARU's cinematic world.",
        category: "AI Music",
        tags: [
            "AI MUSIC",
            "TOOLS",
            "WORKFLOW",
            "FILMMAKING",
            "BEHIND THE SCENES"
        ],
        keywords: [
            "AI music",
            "film score",
            "music tools",
            "HARU soundtrack"
        ],
        tools: [
            "AI music tools",
            "Editing tools"
        ],
        topic: "AI-assisted music production",
        productionGoal: "music supports HARU's quiet emotional rhythm without over-scoring every gesture",
        hardProblem: "finding editable musical structure, clear rights and consistent motifs rather than one impressive full-length generation",
        anchor: "the scene beat map, temp edit, motif notes and delivery rights checklist",
        method: "score the edit in sections, compare stems and transitions and leave intentional space for environment and sound design",
        failure: "dense arrangements instruct the audience, fight narration or force picture cuts at the wrong moments",
        promptExample: "Instrumental cue for a quiet morning walk with HARU. Restrained tempo, simple felt-piano motif, soft brushed texture and light wooden percussion. Begin sparse, add one gentle lift after the opening section, then resolve without a dramatic trailer ending. Leave frequency space for wind, paws and narration. No vocals.",
        comparison: [
            [
                "Full-song generator",
                "Fast concept and mood",
                "Rigid arrangement"
            ],
            [
                "Stem-based tool",
                "Editorial control",
                "More mix work"
            ],
            [
                "Human-composed motif",
                "Character identity",
                "Longer development"
            ]
        ]
    },
    {
        slug: "repeatable-ai-video-workflow",
        hero: "/images/insights/ai-video-workflow.png",
        characters: [
            "HARU",
            "RURU"
        ],
        haruFrame: "/images/works/haru-first-journey/gallery/car-ride.png",
        characterReference: "/images/characters/ruru/silhouette.png",
        reviewScope: "the brief, boards, controlled candidates and rough edit passed separate approval gates before finishing",
        budgetNote: "Generation and finishing were released by approval gate; the private studio total is not published.",
        recommendedSettings: [
            "named shot cards",
            "one controlled variable",
            "rejection log",
            "delivery checklist before upscale"
        ],
        resolution: "stopping tool switching, returning to the brief and measuring accepted assets instead of total generations",
        title: "A Repeatable AI Workflow: From HARU Brief to Published Film",
        shortTitle: "A Repeatable AI Workflow",
        description: "The public FourFeetz workflow for taking a HARU idea through references, controlled generation, review, editing and publishing.",
        category: "Workflow",
        tags: [
            "WORKFLOW",
            "TOOLS",
            "BEHIND THE SCENES",
            "FILMMAKING",
            "AI VIDEO"
        ],
        keywords: [
            "AI workflow",
            "production pipeline",
            "creator workflow",
            "HARU"
        ],
        tools: [
            "Google Flow",
            "Runway",
            "Kling",
            "Editing tools"
        ],
        topic: "a repeatable AI production workflow",
        productionGoal: "ideas move through visible approval gates and arrive as coherent, documented, publishable HARU stories",
        hardProblem: "preventing generation volume, tool switching and file chaos from replacing actual filmmaking progress",
        anchor: "the brief, shot cards, reference library, rejection log, rough edit and delivery checklist",
        method: "separate development from production, review one gate at a time and measure accepted assets rather than generation count",
        failure: "files multiply while decisions, continuity and edit coverage remain unclear",
        promptExample: "Shot card example — Purpose: HARU decides to continue down the trail. Start: approved medium-wide forest frame. Action: one careful step and a short pause. Camera: locked at puppy eye level. Light: morning key from left. Protected: face, pale coat, collar, screen-right direction. Delivery: 16:9 master with vertical-safe action.",
        comparison: [
            [
                "Ad-hoc prompting",
                "Early play",
                "No reusable knowledge"
            ],
            [
                "Shot-card workflow",
                "Narrative production",
                "Requires setup discipline"
            ],
            [
                "Node workflow",
                "Repeatable technical chains",
                "Can hide weak creative decisions"
            ]
        ]
    },
    {
        slug: "image-to-video-prompts",
        hero: "/images/insights/production/image-to-video-haru-luna.png",
        characters: [
            "HARU",
            "LUNA"
        ],
        haruFrame: "/images/works/haru-first-journey/video-thumbnails/haru-steps-toward-house.jpg",
        characterReference: "/images/characters/luna/silhouette.png",
        reviewScope: "the approved first frame, each character action, camera behavior and closing handoff were reviewed separately",
        budgetNote: "Only candidates with a clean handoff moved forward; live model and credit terms must be checked before production.",
        recommendedSettings: [
            "approved first frame",
            "one action per character",
            "one camera behavior",
            "stable closing hold"
        ],
        resolution: "reducing the request to HARU's head turn and LUNA's held position, then restoring the camera move only after identity passed",
        title: "Writing Better Image-to-Video Prompts: Lessons from HARU",
        shortTitle: "Image-to-Video Prompts",
        description: "A FourFeetz guide to writing restrained, physical image-to-video prompts that protect HARU and create editable motion.",
        category: "Prompts",
        tags: [
            "PROMPTS",
            "AI VIDEO",
            "FILMMAKING",
            "CHARACTERS",
            "TOOLS"
        ],
        keywords: [
            "image to video prompts",
            "AI video prompting",
            "motion prompts",
            "HARU"
        ],
        tools: [
            "Google Flow",
            "Runway",
            "Kling"
        ],
        topic: "image-to-video prompt writing",
        productionGoal: "the source image gains one motivated performance and one legible camera behavior without losing identity",
        hardProblem: "describing time, body mechanics and camera pacing without asking the model to invent an entire scene",
        anchor: "the approved first frame, one-sentence shot purpose and desired edit handles",
        method: "describe the initial state, one action, one camera move, physical pacing and the intended stable ending",
        failure: "adjective-heavy prompts create extra gestures, rushed cameras and identity drift",
        promptExample: "Starting from the supplied HARU forest frame, HARU hears a soft sound off screen right, pauses, and turns only the head. Keep the body planted and the collar stable. Camera makes one slow push from medium-wide to medium framing, beginning and ending gently. Natural breathing, soft morning side light, no new objects.",
        comparison: [
            [
                "Action-only prompt",
                "Simple locked shots",
                "Camera improvisation"
            ],
            [
                "Action plus camera",
                "Directed narrative beats",
                "Overload if compounded"
            ],
            [
                "Start/end frames",
                "Defined destination",
                "Uncertain middle motion"
            ]
        ]
    },
    {
        slug: "reframing-16-9-guide",
        hero: "/images/insights/reframing-16-9-guide.png",
        characters: [
            "HARU",
            "MILO"
        ],
        haruFrame: "/images/works/haru-first-journey/detail-hero.png",
        characterReference: "/images/characters/milo/silhouette.png",
        reviewScope: "the landscape master, subject tracking, caption safety and the published vertical companion cut were reviewed together",
        budgetNote: "Editing-first reframes avoid unnecessary generation, while outpaint or dedicated vertical shots require a separate live budget check.",
        recommendedSettings: [
            "platform-ready 9:16 master",
            "center-safe action corridor",
            "caption-safe lower third",
            "platform preview before export"
        ],
        resolution: "rebuilding the shot around the gaze target instead of forcing a center crop that removed story information",
        title: "Reframing 16:9 AI Films for Vertical Video Without Losing HARU",
        shortTitle: "Reframing for Vertical Video",
        description: "The FourFeetz method for turning 16:9 HARU films into vertical shorts through safe framing, editorial reframing, captions and platform-aware composition.",
        category: "Social Media",
        tags: [
            "SOCIAL MEDIA",
            "FILMMAKING",
            "WORKFLOW",
            "DESIGN",
            "AI VIDEO"
        ],
        keywords: [
            "vertical video",
            "AI film",
            "9:16",
            "social media",
            "HARU"
        ],
        tools: [
            "Editing tools",
            "Image tools"
        ],
        topic: "reframing landscape AI films for vertical delivery",
        productionGoal: "a 9:16 short preserves HARU's performance, screen direction and story information instead of becoming a narrow crop",
        hardProblem: "maintaining character scale and visual meaning when the landscape composition contains important information on both sides",
        anchor: "the 16:9 master, vertical-safe action corridor, caption area and platform preview",
        method: "plan vertical safety during storyboarding, use editorial pans only when motivated and rebuild shots whose meaning cannot survive the crop",
        failure: "HARU's face, gaze target or environmental reveal falls outside the vertical frame",
        promptExample: "Vertical companion frame for the approved 16:9 HARU trail shot. Preserve HARU's exact identity, pose, morning light and screen-right gaze. Recompose the environment naturally around a centered 9:16 action corridor with headroom for interface overlays and lower space for captions. Do not stretch, crop ears or add scenery.",
        comparison: [
            [
                "Center crop",
                "Centered close action",
                "Lost gaze target"
            ],
            [
                "Editorial pan-and-scan",
                "Moving subject",
                "Artificial camera drift"
            ],
            [
                "Generated outpaint/reframe",
                "Important wide context",
                "New continuity errors"
            ],
            [
                "Dedicated vertical shot",
                "Hero moments",
                "Extra production cost"
            ]
        ]
    }
];
const productionInsights = Object.fromEntries(seeds.map((seed)=>[
        seed.slug,
        makeGuide(seed)
    ]));
function getProductionInsight(slug) {
    return productionInsights[slug];
}
function createProductionInsightMetadata(source) {
    const article = typeof source === "string" ? getProductionInsight(source) : source;
    const canonical = `/insights/${article.slug}`;
    return {
        title: `${article.shortTitle} | FourFeetz Studios`,
        description: article.description,
        keywords: article.keywords,
        alternates: {
            canonical
        },
        openGraph: {
            type: "article",
            title: article.title,
            description: article.description,
            url: canonical,
            images: [
                {
                    url: article.hero,
                    alt: article.heroAlt ?? `${article.shortTitle} by FourFeetz Studios`
                }
            ],
            publishedTime: article.published,
            modifiedTime: article.updated,
            authors: [
                "FourFeetz Studios"
            ],
            tags: article.tags
        },
        twitter: {
            card: "summary_large_image",
            title: article.title,
            description: article.description,
            images: [
                article.hero
            ]
        }
    };
}
}),
"[project]/lib/protofaceWorkflowInsights.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "protofaceWorkflowInsightSlugs",
    ()=>protofaceWorkflowInsightSlugs,
    "protofaceWorkflowInsights",
    ()=>protofaceWorkflowInsights
]);
const protofaceWorkflowInsightSlugs = [
    "protoface-multiple-ai-video-models-workflow",
    "protoface-capcut-youtube-production-workflow"
];
const published = "2026-10-26";
const affiliateHref = "https://protoface.com/studio?fpr=fourfeetz";
const promoVideo = "/videos/insights/protoface/protoface-production-workflow.mp4";
const capcutWorkflowVideo = "/videos/insights/protoface/dog-and-cat-0911.mp4";
const promoPoster = "/images/insights/protoface/protoface-promo-poster.jpg";
const protofaceWorkflowInsights = {
    "protoface-multiple-ai-video-models-workflow": {
        en: {
            slug: "protoface-multiple-ai-video-models-workflow",
            eyebrow: "FourFeetz Production Experience",
            title: "Using Multiple AI Video Models in One Place | Our Protoface Production Experience",
            seoTitle: "Protoface AI Video Models: How We Chose Models by Shot",
            shortTitle: "Multiple AI Video Models in One Protoface Workflow",
            description: "What changed when FourFeetz used Protoface to review multiple AI video model options, test shot ideas, select useful footage and reserve deliberate choices for the final edit.",
            hero: "/images/insights/protoface/multiple-ai-video-models-workflow.png",
            heroAlt: "Seven visual AI video options converging into one editing workflow",
            heroCaption: "Our production lesson was not to rank every model, but to make the model choice part of the shot workflow.",
            published,
            updated: published,
            readTime: "8 min read",
            verdict: "Reducing AI video production cost did not mean choosing only the lowest-cost option. It meant testing economically, protecting useful results and choosing a suitable model only when the shot justified it.",
            category: "Experience / AI Video",
            tags: [
                "Protoface",
                "AI Video",
                "Production Workflow",
                "Model Selection"
            ],
            keywords: [
                "Protoface",
                "AI video generator",
                "AI video workflow",
                "Seedance",
                "MiniMax H3",
                "LTX 2.5",
                "Veo 3.1",
                "Kling",
                "Runway",
                "Wan"
            ],
            tools: [
                "Protoface Studio",
                "MiniMax H3",
                "CapCut"
            ],
            characters: [],
            recordBasis: "Based on the Protoface promotional video, interface footage and short generated samples produced and edited by FourFeetz Studios.",
            sections: [
                {
                    id: "new-question",
                    title: "The New Question in AI Video Production",
                    paragraphs: [
                        "As AI video tools multiplied, our question changed. Instead of asking which model was best in the abstract, we needed to ask which option was appropriate for a particular shot. A visual test, a transition and a hero shot do not carry the same creative or production risk.",
                        "We did not need to commit the same level of resources to every generation. Separating exploratory shots from important final shots gave us a clearer way to review an idea before investing more effort in it."
                    ]
                },
                {
                    id: "models-in-one-place",
                    title: "Multiple AI Video Models in One Platform",
                    paragraphs: [
                        "Protoface presented model options in one interface, including Seedance 2.5, MiniMax H3, LTX 2.5, Veo 3.1, Kling 3.0, Runway and the Wan family. These are examples of models available for selection in the platform, not a list of models FourFeetz used for every shot.",
                        "Our documented production work used or tested selected options, including MiniMax H3, according to the needs of a scene. This was not a controlled benchmark of all seven models, and this article does not rank their quality. The practical value was being able to make model access and shot selection part of one production decision."
                    ],
                    bullets: [
                        "Seedance 2.5",
                        "MiniMax H3",
                        "LTX 2.5",
                        "Veo 3.1",
                        "Kling 3.0",
                        "Runway",
                        "Wan family"
                    ],
                    images: [
                        {
                            src: "/images/insights/protoface/protoface-ai-model-guide.png",
                            alt: "Protoface Studio guide showing seven AI video model options in one platform",
                            caption: "A frame from the actual promotional edit showing the AI video model options presented together in Protoface Studio.",
                            presentation: "portrait",
                            fit: "contain"
                        }
                    ]
                },
                {
                    id: "production-method",
                    title: "The Practical Pattern We Used",
                    paragraphs: [
                        "Our working sequence became simple: begin with the idea, use a faster or lower-cost generation option for an exploratory test, review the shot, keep a result that already works, choose the model needed for an important scene, and finish the sequence in the edit.",
                        "Short samples made with options including MiniMax H3 helped us judge whether the scene direction was worth continuing. The point was not that one model should replace every other model. It was that a shot should earn the next production decision."
                    ],
                    steps: [
                        "Define the shot idea and its purpose.",
                        "Use an appropriate economical or fast option for the first test.",
                        "Review the subject, framing and usable duration.",
                        "Keep a result that already supports the edit.",
                        "Choose the model needed for the important shot.",
                        "Finish timing, text and sound in the edit."
                    ],
                    videos: [
                        {
                            src: promoVideo,
                            poster: promoPoster,
                            title: "FourFeetz Protoface promotional production",
                            caption: "The supplied promotional edit combines generated footage, Protoface interface views, text, narration and a final affiliate disclosure.",
                            presentation: "portrait"
                        }
                    ]
                },
                {
                    id: "workflow-over-model",
                    title: "We Did Not Need the Most Expensive Model for Every Shot",
                    paragraphs: [
                        "In our production work, separating exploratory tests from important final shots was more practical than assigning one premium model to every scene. We reviewed the purpose, usable duration, subject consistency, likely retries and editability before choosing the next generation option.",
                        "A technically impressive clip could still be the wrong choice if it did not connect to the edit. Repeated failures could also consume more time and credits than choosing an appropriate model after a clear test."
                    ],
                    steps: [
                        "Define the idea.",
                        "Create a fast exploratory test.",
                        "Review the result.",
                        "Keep the useful shots.",
                        "Choose an appropriate model for the shots that still need work.",
                        "Complete the final edit."
                    ],
                    note: "The key to reducing AI video production costs isn’t simply choosing the cheapest model. It’s choosing the right model for the right shot."
                },
                {
                    id: "conclusion",
                    title: "Our Takeaway",
                    paragraphs: [
                        "For FourFeetz, reducing AI video production cost is not a race toward the cheapest model. It is the discipline of matching the production choice to the scene, testing before committing and refusing to regenerate footage that is already good enough for its editorial role.",
                        "Our earlier Protoface production experience and Seedance test explain narrower projects in more detail. Together, they support the same conclusion: production evidence and editorial purpose are more useful than a universal model ranking."
                    ],
                    links: [
                        {
                            text: "earlier Protoface production experience",
                            href: "/insights/protoface-real-production-experience"
                        },
                        {
                            text: "Seedance test",
                            href: "/insights/protoface-seedance-2-real-production-test"
                        }
                    ]
                }
            ],
            faqs: [
                {
                    question: "Did FourFeetz compare all seven models in a controlled test?",
                    answer: "No. We observed that Protoface provided access to multiple model options and used selected options during production. This article does not claim a complete head-to-head benchmark."
                },
                {
                    question: "Does one model work best for every AI video shot?",
                    answer: "That was not our experience. The shot purpose, duration, consistency needs, retry cost and editability all affect the practical choice."
                }
            ],
            related: [
                {
                    label: "Full Workflow",
                    title: "Protoface to CapCut to YouTube: Our Production Workflow",
                    href: "/insights/protoface-capcut-youtube-production-workflow"
                },
                {
                    label: "Production Experience",
                    title: "Our Protoface Real Production Experience",
                    href: "/insights/protoface-real-production-experience"
                },
                {
                    label: "Seedance Experience",
                    title: "Protoface and Seedance 2 Real Production Test",
                    href: "/insights/protoface-seedance-2-real-production-test"
                },
                {
                    label: "Workflow Guide",
                    title: "A Repeatable AI Video Workflow",
                    href: "/insights/repeatable-ai-video-workflow"
                }
            ],
            secondaryCta: {
                href: affiliateHref,
                description: "Want to explore different AI video models yourself? You can compare available options directly in Protoface Studio.",
                label: "Explore Protoface Studio",
                coupon: "FOURFEETZ",
                disclosure: "This is an affiliate link. FourFeetz may receive a commission at no additional cost to you."
            },
            serviceCta: {
                href: affiliateHref,
                title: "Try Protoface Studio",
                description: "Explore multiple AI video models in one platform and choose an option that fits the work. Use the FourFeetz coupon when joining Studio Unlimited to receive the currently advertised $10 in additional free credits.",
                label: "Start with Protoface Studio",
                protofaceAffiliate: true
            }
        },
        ko: {
            slug: "protoface-multiple-ai-video-models-workflow",
            eyebrow: "FourFeetz 실제 제작 경험",
            title: "여러 AI 영상 모델을 한곳에서 써보니 달라진 제작 방식 | Protoface 실전 사용기",
            seoTitle: "Protoface 여러 AI 영상 모델 선택법 | 실제 제작 경험",
            shortTitle: "여러 AI 영상 모델을 활용한 Protoface 제작 방식",
            description: "FourFeetz가 Protoface 홍보영상을 직접 제작하며 여러 AI 영상 모델 선택 구조를 테스트, 장면 선별과 최종 편집에 연결한 경험을 정리합니다.",
            hero: "/images/insights/protoface/multiple-ai-video-models-workflow.png",
            heroAlt: "여러 AI 영상 선택지가 하나의 편집 워크플로우로 연결되는 모습",
            heroCaption: "모든 모델을 순위로 비교하기보다 모델 선택 자체를 장면 제작 과정에 넣은 경험을 정리했습니다.",
            published,
            updated: published,
            readTime: "약 8분",
            verdict: "AI 영상 제작비를 줄이는 핵심은 저렴한 선택지만 고집하는 것이 아니라, 테스트 비용을 조절하고 유용한 결과를 보존하며 중요한 장면에 필요한 모델을 선택하는 것이었습니다.",
            category: "실제 제작 경험 / AI 영상",
            tags: [
                "Protoface",
                "AI 영상 제작",
                "제작 워크플로우",
                "모델 선택"
            ],
            keywords: [
                "Protoface",
                "AI 영상 제작",
                "AI 영상 모델",
                "Seedance",
                "MiniMax H3",
                "LTX 2.5",
                "Veo 3.1",
                "Kling",
                "Runway",
                "Wan"
            ],
            tools: [
                "Protoface Studio",
                "MiniMax H3",
                "CapCut"
            ],
            characters: [],
            recordBasis: "FourFeetz Studios가 직접 제작·편집한 Protoface 홍보영상, 서비스 화면과 짧은 생성 샘플을 바탕으로 작성했습니다.",
            sections: [
                {
                    id: "new-question",
                    title: "AI 영상 제작에서 생긴 새로운 고민",
                    paragraphs: [
                        "AI 영상 도구가 늘어나면서 질문이 달라졌습니다. 추상적으로 어떤 모델이 가장 좋은지 묻기보다, 테스트 장면과 전환 장면, 중요한 최종 장면 중 지금 만들 장면에 어떤 선택이 적합한지를 먼저 판단해야 했습니다.",
                        "모든 생성에 같은 수준의 비용과 시간을 사용할 필요는 없었습니다. 아이디어를 확인하는 장면과 완성본의 핵심 장면을 구분하자 더 많은 자원을 쓰기 전에 제작 방향을 검토할 수 있었습니다."
                    ]
                },
                {
                    id: "models-in-one-place",
                    title: "한 플랫폼에서 선택할 수 있는 다양한 AI 영상 모델",
                    paragraphs: [
                        "Protoface에서는 Seedance 2.5, MiniMax H3, LTX 2.5, Veo 3.1, Kling 3.0, Runway와 Wan 계열 등 여러 AI 영상 모델 선택지를 한 인터페이스에서 확인할 수 있었습니다. 이는 플랫폼에서 선택 가능한 모델의 예시이며, FourFeetz가 이번 영상의 모든 장면에 전부 사용했다는 의미는 아닙니다.",
                        "FourFeetz가 실제 제작 과정에서 테스트하거나 사용한 것으로 기록된 옵션에는 장면 목적에 따라 선택한 MiniMax H3 등이 포함됩니다. 이번 작업은 일곱 모델 전체를 동일 조건에서 비교한 벤치마크가 아니며 성능 순위를 주장하지 않습니다."
                    ],
                    bullets: [
                        "Seedance 2.5",
                        "MiniMax H3",
                        "LTX 2.5",
                        "Veo 3.1",
                        "Kling 3.0",
                        "Runway",
                        "Wan 계열"
                    ],
                    images: [
                        {
                            src: "/images/insights/protoface/protoface-ai-model-guide.png",
                            alt: "한 플랫폼에 제공되는 7개 AI 영상 모델을 보여주는 Protoface Studio 가이드",
                            caption: "Protoface Studio에서 여러 AI 영상 모델 선택지를 한곳에 보여준 실제 홍보영상의 한 장면입니다.",
                            presentation: "portrait",
                            fit: "contain"
                        }
                    ]
                },
                {
                    id: "production-method",
                    title: "실제 제작에서 사용한 순서",
                    paragraphs: [
                        "아이디어를 정한 뒤 빠르거나 비용 부담이 낮은 생성 옵션으로 먼저 테스트하고, 장면을 확인하고, 이미 만족스러운 결과는 유지했습니다. 그다음 중요한 장면에 필요한 모델을 선택하고 최종 편집에서 전체 흐름을 완성했습니다.",
                        "MiniMax H3 등을 활용한 짧은 샘플은 장면 방향을 계속 발전시킬 가치가 있는지 판단하는 데 사용했습니다. 하나의 모델을 모든 장면에 고집하기보다 장면이 다음 제작 결정을 통과하게 만드는 방식이 실용적이었습니다."
                    ],
                    steps: [
                        "장면 아이디어와 목적을 정합니다.",
                        "빠르거나 비용 부담이 낮은 적절한 옵션으로 먼저 테스트합니다.",
                        "피사체, 구도와 사용할 수 있는 길이를 확인합니다.",
                        "편집에 사용할 수 있는 결과는 유지합니다.",
                        "중요한 장면에 필요한 모델을 선택합니다.",
                        "편집에서 길이, 자막과 사운드를 완성합니다."
                    ],
                    videos: [
                        {
                            src: promoVideo,
                            poster: promoPoster,
                            title: "FourFeetz Protoface 홍보영상 제작본",
                            caption: "제공된 실제 홍보 편집본에는 AI 생성 영상, Protoface 화면, 자막, 내레이션과 마지막 제휴 고지가 함께 들어 있습니다.",
                            presentation: "portrait"
                        }
                    ]
                },
                {
                    id: "workflow-over-model",
                    title: "비싼 모델을 모든 장면에 사용할 필요는 없었습니다",
                    paragraphs: [
                        "FourFeetz의 실제 제작 경험에서는 모든 장면에 하나의 고급 모델만 사용하는 방식보다 테스트 단계와 중요한 최종 장면을 구분하고 목적에 맞는 모델을 선택하는 방식이 더 실용적이었습니다.",
                        "기술적으로 인상적인 클립도 편집 흐름에 연결되지 않으면 적합하지 않을 수 있었습니다. 반대로 이미 목적을 충족한 결과를 불필요하게 다시 만들지 않는 것이 시간과 크레딧을 관리하는 데 도움이 됐습니다."
                    ],
                    steps: [
                        "아이디어를 정합니다.",
                        "빠르게 테스트 영상을 생성합니다.",
                        "결과를 확인합니다.",
                        "좋은 장면을 선별합니다.",
                        "추가 작업이 필요한 장면에 적합한 모델을 선택합니다.",
                        "최종 편집을 완성합니다."
                    ],
                    note: "AI 영상 제작비를 줄이는 핵심은 가장 저렴한 모델만 사용하는 것이 아니라, 필요한 장면에 필요한 모델을 선택하는 것입니다."
                },
                {
                    id: "conclusion",
                    title: "FourFeetz의 결론",
                    paragraphs: [
                        "AI 영상 제작비를 줄인다는 것은 가장 저렴한 모델만 찾는 일이 아니었습니다. 장면의 역할에 제작 선택을 맞추고, 큰 비용을 쓰기 전에 테스트하며, 편집 목적을 이미 충족한 영상을 불필요하게 다시 만들지 않는 과정에 가까웠습니다.",
                        "기존 Protoface 실제 제작 경험 글과 Seedance 실제 제작 테스트에는 더 좁은 범위의 사례가 정리되어 있습니다. 두 기록도 같은 결론을 보여줍니다. 보편적인 모델 순위보다 실제 제작 근거와 편집 목적이 더 중요했습니다."
                    ],
                    links: [
                        {
                            text: "기존 Protoface 실제 제작 경험 글",
                            href: "/ko/insights/protoface-real-production-experience"
                        },
                        {
                            text: "Seedance 실제 제작 테스트",
                            href: "/ko/insights/protoface-seedance-2-real-production-test"
                        }
                    ]
                }
            ],
            faqs: [
                {
                    question: "일곱 개 모델을 동일 조건에서 모두 비교했나요?",
                    answer: "아닙니다. Protoface에서 여러 모델 선택지를 확인하고 일부 옵션을 실제 제작에 활용했지만, 전체 모델의 성능을 순위로 평가하는 벤치마크는 진행하지 않았습니다."
                },
                {
                    question: "모든 AI 영상 장면에 가장 좋은 모델이 하나 있나요?",
                    answer: "이번 경험에서는 그렇지 않았습니다. 장면 목적, 길이, 일관성, 재시도 비용과 편집 가능성에 따라 실용적인 선택이 달라졌습니다."
                }
            ],
            related: [
                {
                    label: "전체 제작 과정",
                    title: "Protoface부터 CapCut·YouTube까지의 실제 제작 과정",
                    href: "/ko/insights/protoface-capcut-youtube-production-workflow"
                },
                {
                    label: "실제 제작 경험",
                    title: "Protoface 실제 제작 경험",
                    href: "/ko/insights/protoface-real-production-experience"
                },
                {
                    label: "Seedance 경험",
                    title: "Protoface와 Seedance 2 실제 제작 테스트",
                    href: "/ko/insights/protoface-seedance-2-real-production-test"
                },
                {
                    label: "워크플로우 가이드",
                    title: "반복 가능한 AI 영상 제작 워크플로우",
                    href: "/ko/insights/repeatable-ai-video-workflow"
                }
            ],
            secondaryCta: {
                href: affiliateHref,
                description: "직접 여러 AI 영상 모델을 비교해보고 싶다면 Protoface Studio에서 작업에 맞는 모델을 확인할 수 있습니다.",
                label: "Protoface Studio 직접 확인하기",
                coupon: "FOURFEETZ",
                disclosure: "이 링크는 제휴 링크이며, 이용자에게 추가 비용 없이 FourFeetz에 수수료가 지급될 수 있습니다."
            },
            serviceCta: {
                href: affiliateHref,
                title: "Try Protoface Studio",
                description: "다양한 AI 영상 모델을 하나의 플랫폼에서 직접 확인하고 작업에 맞는 모델을 선택해 보세요. Studio Unlimited 가입 시 FourFeetz 쿠폰을 사용하면 현재 안내된 $10 상당의 추가 무료 크레딧 혜택을 받을 수 있습니다.",
                label: "Protoface Studio 시작하기",
                protofaceAffiliate: true
            }
        }
    },
    "protoface-capcut-youtube-production-workflow": {
        en: {
            slug: "protoface-capcut-youtube-production-workflow",
            eyebrow: "FourFeetz Production Experience",
            title: "From AI Generation to YouTube | Our Protoface, CapCut and Publishing Workflow",
            seoTitle: "Protoface to CapCut to YouTube: A Real AI Video Workflow",
            shortTitle: "From Protoface Generation to YouTube Publishing",
            description: "The real workflow FourFeetz used to plan Protoface promotional content, select generated clips, edit in CapCut and prepare the finished vertical video for YouTube.",
            hero: "/images/insights/protoface/generation-to-youtube-workflow.png",
            heroAlt: "Four-step AI video workflow from generation and clip selection to editing and YouTube publishing",
            heroCaption: "Generation was one stage. Selection, editing, disclosure and publishing decisions completed the content.",
            published,
            updated: published,
            readTime: "9 min read",
            verdict: "Even when AI generates the footage, the final quality still depends on what you choose, how you edit it, and how you tell the story.",
            category: "Experience / Tutorial",
            tags: [
                "Protoface",
                "CapCut",
                "YouTube",
                "AI Shorts",
                "Publishing Workflow"
            ],
            keywords: [
                "Protoface tutorial",
                "AI video editing",
                "YouTube AI video",
                "AI Shorts production",
                "CapCut AI video editing"
            ],
            tools: [
                "Protoface Studio",
                "MiniMax H3",
                "CapCut",
                "YouTube"
            ],
            characters: [],
            recordBasis: "Based on the supplied FourFeetz Protoface promotional edit and the studio's actual generation, screen-capture, CapCut and publishing preparation process.",
            leadVideo: {
                src: promoVideo,
                poster: promoPoster,
                title: "Completed FourFeetz Protoface promotional video",
                intro: "The video below is an actual promotional video produced by FourFeetz Studios using Protoface and AI video tools. This article breaks down the real workflow from generation and clip selection to CapCut editing and YouTube publishing.",
                caption: "The completed promotional edit discussed in this article, shown before the step-by-step production breakdown.",
                presentation: "portrait"
            },
            sections: [
                {
                    id: "not-finished-at-generation",
                    title: "A Generated Clip Was Not Finished Content",
                    paragraphs: [
                        "It is easy to assume that one good AI video completes the work. In this production, generation was only one layer. The content also needed a clear plan, selected clips, Protoface interface footage, editing, narration, captions, a call to action, a cover and publishing preparation.",
                        "The complete sequence was: concept → AI generation → clip selection → screen capture → edit → narration and captions → CTA → thumbnail → YouTube upload. Each stage solved a different audience question."
                    ],
                    steps: [
                        "Plan the message and audience.",
                        "Generate short AI video options.",
                        "Select only the usable moments.",
                        "Capture the relevant service interface.",
                        "Edit picture, narration and captions.",
                        "Build a separate CTA and cover.",
                        "Review the YouTube upload settings."
                    ]
                },
                {
                    id: "protoface-material",
                    title: "Preparing the Footage in Protoface",
                    paragraphs: [
                        "We reviewed MiniMax H3 and other model options in Protoface while preparing visual material for the promotion. The purpose was not to make a model leaderboard, but to collect clips that could demonstrate different creative possibilities within the service.",
                        "Showing generated footage alone did not explain the product clearly enough. Combining the actual Protoface Studio interface with selected outcomes gave the viewer both context and evidence: where the choice happened and what kind of visual material entered the edit."
                    ],
                    links: [
                        {
                            text: "model options in Protoface",
                            href: "/insights/protoface-multiple-ai-video-models-workflow"
                        }
                    ]
                },
                {
                    id: "short-ui-cuts",
                    title: "Short UI Cuts Worked Better Than a Long Scroll",
                    paragraphs: [
                        "A long recording of the website made the important controls difficult to notice. We divided the interface into short cuts and enlarged the part that mattered for each beat.",
                        "The sequence moved from the Protoface home view to model selection, generation settings, output, key features and the signup benefit. This made the service understandable without asking viewers to study a continuous screen recording."
                    ],
                    steps: [
                        "Protoface main screen",
                        "Model selection",
                        "Generation settings",
                        "Generated result",
                        "Key service features",
                        "Signup benefit and disclosure"
                    ]
                },
                {
                    id: "capcut-edit",
                    title: "Building the Final Video in CapCut",
                    paragraphs: [
                        "CapCut became the assembly stage for generated clips, Protoface screen recordings, narration, captions and the final CTA. The dog-and-cat footage shown below was created with Seedance 2.0 and then brought into this editing workflow as an actual production source. We trimmed each source to the moment that supported the explanation instead of preserving a clip simply because it had taken time or credits to generate.",
                        "The strongest generated moments often needed only two to five seconds. Alternating the interface with the output maintained context, while enlarging one control at a time prevented the mobile frame from becoming a tiny software demo. This Seedance 2.0 clip is presented as a record of our production experience, not as a controlled comparison with other models."
                    ],
                    bullets: [
                        "Use only the strongest two-to-five-second portion when that is all the edit needs.",
                        "Alternate the service interface and generated results.",
                        "Enlarge important UI instead of showing the whole screen at once.",
                        "Prefer short captions to long on-screen explanations.",
                        "Give the final CTA its own clear screen.",
                        "Plan the 9:16 composition from the beginning for Shorts."
                    ],
                    images: [
                        {
                            src: "/images/insights/protoface/seedance-2-backyard-reference.png",
                            alt: "Sunny backyard environment reference used for the Seedance 2.0 dog-and-cat scene",
                            caption: "The backyard environment reference used to establish the location, light and warm visual tone before generating the Seedance 2.0 clip.",
                            presentation: "landscape",
                            fit: "contain"
                        },
                        {
                            src: "/images/insights/protoface/seedance-2-dog-cat-reference-board.png",
                            alt: "Seedance 2.0 reference board showing the dog, cat, first frame and backyard environment",
                            caption: "The actual reference board combined the 9:16 first frame with separate HARU, LUNA and backyard references to guide the production shot.",
                            presentation: "portrait",
                            fit: "contain"
                        }
                    ],
                    videos: [
                        {
                            src: capcutWorkflowVideo,
                            poster: promoPoster,
                            title: "Dog-and-cat video created with Seedance 2.0",
                            caption: "This dog-and-cat video was created with Seedance 2.0 and used as actual source footage in the FourFeetz production and CapCut editing workflow.",
                            presentation: "portrait"
                        }
                    ]
                },
                {
                    id: "experience-led-promo",
                    title: "The Promotion Needed Real Experience",
                    paragraphs: [
                        "A simple claim that a service is good would not match the FourFeetz editorial approach. We preferred a visible structure: use the service, show the resulting material and explain how it entered the workflow.",
                        "That approach also made the limits clearer. The promotional video could show our production path without pretending that every model had been benchmarked or that one edited result guaranteed the same outcome for every user."
                    ],
                    links: [
                        {
                            text: "FourFeetz editorial approach",
                            href: "/editorial-policy"
                        }
                    ]
                },
                {
                    id: "youtube-publishing",
                    title: "Checks Before Publishing to YouTube",
                    paragraphs: [
                        "At upload time, we reviewed the available YouTube settings related to AI-generated or modified content, checked that the affiliate relationship was disclosed, placed the affiliate link and coupon terms in the description, assigned the video to the relevant AI Tools playlist and used a 9:16 cover suitable for Shorts.",
                        "These are the items we checked for this publication, not a legal interpretation or a permanent statement of platform policy. Publishing controls and disclosure requirements can change, so creators should review the current YouTube and provider screens when they upload."
                    ],
                    bullets: [
                        "Review the current AI-generated or modified content settings.",
                        "Disclose an affiliate relationship clearly.",
                        "Put the affiliate link and conditional coupon details in the description.",
                        "Classify the content in the relevant AI Tools playlist.",
                        "Use a cover designed for the 9:16 Shorts frame."
                    ]
                },
                {
                    id: "final-workflow",
                    title: "The Final FourFeetz Workflow",
                    paragraphs: [
                        "The finished process was a chain of editorial decisions rather than a single generation command. Each stage passed only the material needed by the next stage."
                    ],
                    steps: [
                        "IDEA — define the audience and message",
                        "PROTOFACE — AI video generation",
                        "SELECT THE BEST CLIPS — protect only useful moments",
                        "CAPCUT — edit, narration and text",
                        "CTA — present the action and disclosure clearly",
                        "YOUTUBE — publish, SEO and final review"
                    ],
                    note: "Even when AI generates the footage, the final quality still depends on what you choose, how you edit it, and how you tell the story."
                }
            ],
            faqs: [
                {
                    question: "Was the Protoface output uploaded to YouTube without editing?",
                    answer: "No. We selected short portions, combined them with service interface footage, and added narration, captions, a CTA and publishing metadata in the wider workflow."
                },
                {
                    question: "Why show the Protoface interface as well as generated clips?",
                    answer: "The interface gave viewers context for model selection and settings, while the generated clips showed the visual material that entered the final edit."
                }
            ],
            related: [
                {
                    label: "Model Workflow",
                    title: "Multiple AI Video Models in One Workflow",
                    href: "/insights/protoface-multiple-ai-video-models-workflow"
                },
                {
                    label: "Production Experience",
                    title: "Our Protoface Real Production Experience",
                    href: "/insights/protoface-real-production-experience"
                },
                {
                    label: "Publishing Guide",
                    title: "Create AI Shorts in 9:16 From the Start",
                    href: "/insights/create-ai-shorts-9-16-from-start"
                },
                {
                    label: "FourFeetz Videos",
                    title: "Watch FourFeetz Videos",
                    href: "/videos"
                }
            ],
            secondaryCta: {
                href: affiliateHref,
                description: "Want to explore different AI video models yourself? You can compare available options directly in Protoface Studio.",
                label: "Explore Protoface Studio",
                coupon: "FOURFEETZ",
                disclosure: "This is an affiliate link. FourFeetz may receive a commission at no additional cost to you."
            },
            serviceCta: {
                href: affiliateHref,
                title: "Try Protoface Studio",
                description: "Explore multiple AI video models in one platform and choose an option that fits the work. Use the FourFeetz coupon when joining Studio Unlimited to receive the currently advertised $10 in additional free credits.",
                label: "Start with Protoface Studio",
                protofaceAffiliate: true
            }
        },
        ko: {
            slug: "protoface-capcut-youtube-production-workflow",
            eyebrow: "FourFeetz 실제 제작 경험",
            title: "AI 영상 하나를 홍보 콘텐츠로 완성하기까지 | Protoface → CapCut → YouTube 실전 제작 과정",
            seoTitle: "Protoface → CapCut → YouTube 실제 AI 영상 제작 과정",
            shortTitle: "Protoface부터 YouTube 게시까지의 실전 제작 과정",
            description: "FourFeetz가 Protoface 홍보 콘텐츠를 기획하고 AI 영상 소재를 선별해 CapCut에서 편집한 뒤 YouTube 게시를 준비한 전체 과정을 정리합니다.",
            hero: "/images/insights/protoface/generation-to-youtube-workflow.png",
            heroAlt: "AI 영상 생성, 클립 선별, 편집과 YouTube 게시로 이어지는 네 단계 워크플로우",
            heroCaption: "생성은 한 단계였습니다. 클립 선별, 편집, 제휴 고지와 게시 판단이 콘텐츠를 완성했습니다.",
            published,
            updated: published,
            readTime: "약 9분",
            verdict: "AI가 영상을 만들어주는 시대에도 콘텐츠의 완성도를 결정하는 것은 어떤 장면을 선택하고 어떻게 연결하느냐였습니다.",
            category: "실제 제작 경험 / 제작 가이드",
            tags: [
                "Protoface",
                "CapCut",
                "YouTube",
                "AI 쇼츠",
                "게시 워크플로우"
            ],
            keywords: [
                "Protoface 사용법",
                "CapCut AI 영상 편집",
                "AI 유튜브 영상 제작",
                "AI Shorts 제작",
                "Protoface tutorial"
            ],
            tools: [
                "Protoface Studio",
                "MiniMax H3",
                "CapCut",
                "YouTube"
            ],
            characters: [],
            recordBasis: "제공된 FourFeetz Protoface 홍보 편집본과 실제 생성, 화면 녹화, CapCut 편집 및 게시 준비 과정을 바탕으로 작성했습니다.",
            leadVideo: {
                src: promoVideo,
                poster: promoPoster,
                title: "FourFeetz가 완성한 Protoface 홍보영상",
                intro: "아래 영상은 FourFeetz Studios가 실제 Protoface와 AI 영상 제작 도구를 활용해 제작한 홍보 콘텐츠입니다. 이 글에서는 영상 생성부터 클립 선별, CapCut 편집, YouTube 게시까지 실제 제작 과정을 정리합니다.",
                caption: "단계별 제작 과정을 살펴보기 전에 확인할 수 있는 실제 완성 홍보영상입니다.",
                presentation: "portrait"
            },
            sections: [
                {
                    id: "not-finished-at-generation",
                    title: "AI 영상 생성만으로는 콘텐츠가 완성되지 않았습니다",
                    paragraphs: [
                        "좋은 AI 영상 하나가 생성되면 콘텐츠가 끝난다고 생각하기 쉽습니다. 이번 제작에서 생성은 한 단계일 뿐이었습니다. 기획, 클립 선별, Protoface 화면 확보, 편집, 내레이션, 자막, CTA, 썸네일과 게시 준비가 모두 필요했습니다.",
                        "전체 과정은 기획 → AI 영상 생성 → 여러 클립 선별 → 화면 녹화 → 편집 → 내레이션과 자막 → CTA → 썸네일 → YouTube 업로드 순서였습니다. 각 단계는 시청자가 가진 서로 다른 질문을 해결했습니다."
                    ],
                    steps: [
                        "메시지와 시청자를 정합니다.",
                        "짧은 AI 영상 선택지를 생성합니다.",
                        "사용할 수 있는 순간만 선별합니다.",
                        "필요한 서비스 화면을 녹화합니다.",
                        "영상, 내레이션과 자막을 편집합니다.",
                        "CTA와 커버를 별도로 구성합니다.",
                        "YouTube 업로드 설정을 확인합니다."
                    ]
                },
                {
                    id: "protoface-material",
                    title: "Protoface에서 영상 소재 만들기",
                    paragraphs: [
                        "홍보영상 소재를 준비하면서 Protoface에서 MiniMax H3와 다양한 모델 선택지를 검토했습니다. 목적은 모델 순위를 만드는 것이 아니라 서비스 안에서 서로 다른 창작 가능성을 보여줄 수 있는 클립을 확보하는 것이었습니다.",
                        "AI 생성 영상만 나열하면 서비스 구조를 충분히 설명하기 어려웠습니다. 실제 Protoface Studio 화면과 선별한 결과를 함께 보여주자 선택이 이뤄지는 위치와 편집에 들어간 소재를 동시에 이해시킬 수 있었습니다."
                    ],
                    links: [
                        {
                            text: "다양한 모델 선택지",
                            href: "/ko/insights/protoface-multiple-ai-video-models-workflow"
                        }
                    ]
                },
                {
                    id: "short-ui-cuts",
                    title: "긴 화면 녹화보다 짧은 컷",
                    paragraphs: [
                        "사이트를 길게 스크롤하는 녹화는 중요한 조작부를 알아보기 어렵게 만들었습니다. 화면을 짧게 나누고 각 구간에서 필요한 부분만 확대했습니다.",
                        "Protoface 메인 화면 → 모델 선택 → 생성 설정 → 결과 영상 → 주요 기능 → 가입 혜택 순서로 구성하자 긴 화면을 계속 보지 않아도 서비스 흐름을 이해할 수 있었습니다."
                    ],
                    steps: [
                        "Protoface 메인 화면",
                        "모델 선택 화면",
                        "생성 설정",
                        "결과 영상",
                        "주요 기능",
                        "가입 혜택과 제휴 고지"
                    ]
                },
                {
                    id: "capcut-edit",
                    title: "CapCut에서 최종 영상 만들기",
                    paragraphs: [
                        "CapCut은 AI 생성 클립, Protoface 화면 녹화, 내레이션, 자막과 마지막 CTA를 결합하는 단계였습니다. 아래 강아지와 고양이 영상은 Seedance 2.0으로 실제 제작한 뒤 편집 소재로 사용한 결과물입니다. 생성에 시간이나 크레딧을 썼다는 이유로 긴 클립을 유지하지 않고 설명에 필요한 순간까지만 잘랐습니다.",
                        "좋은 부분은 2~5초만으로도 충분한 경우가 많았습니다. 서비스 화면과 결과를 번갈아 보여주고, 한 번에 하나의 UI만 확대하자 세로 화면이 작은 소프트웨어 데모처럼 보이는 문제를 줄일 수 있었습니다. 이 Seedance 2.0 영상은 다른 모델과의 통제된 비교 결과가 아니라 FourFeetz의 실제 제작 경험을 보여주는 사례입니다."
                    ],
                    bullets: [
                        "필요한 경우 좋은 부분만 2~5초 사용합니다.",
                        "서비스 화면과 생성 결과를 번갈아 보여줍니다.",
                        "중요한 UI는 전체 화면 대신 해당 부분을 확대합니다.",
                        "긴 설명보다 짧은 자막을 사용합니다.",
                        "마지막 CTA는 별도 화면으로 명확하게 구성합니다.",
                        "Shorts라면 처음부터 9:16 구도를 고려합니다."
                    ],
                    images: [
                        {
                            src: "/images/insights/protoface/seedance-2-backyard-reference.png",
                            alt: "Seedance 2.0 강아지·고양이 장면 제작에 사용한 화창한 뒷마당 환경 레퍼런스",
                            caption: "Seedance 2.0 영상을 생성하기 전에 장소, 빛과 따뜻한 분위기를 정하기 위해 사용한 실제 뒷마당 환경 레퍼런스입니다.",
                            presentation: "landscape",
                            fit: "contain"
                        },
                        {
                            src: "/images/insights/protoface/seedance-2-dog-cat-reference-board.png",
                            alt: "강아지 HARU, 고양이 LUNA, 첫 프레임과 뒷마당 환경을 배치한 Seedance 2.0 레퍼런스 보드",
                            caption: "9:16 첫 프레임과 HARU·LUNA 캐릭터, 뒷마당 환경 레퍼런스를 함께 구성해 실제 제작 장면의 기준으로 사용했습니다.",
                            presentation: "portrait",
                            fit: "contain"
                        }
                    ],
                    videos: [
                        {
                            src: capcutWorkflowVideo,
                            poster: promoPoster,
                            title: "Seedance 2.0으로 제작한 강아지·고양이 영상",
                            caption: "이 강아지·고양이 영상은 Seedance 2.0으로 실제 제작했으며 FourFeetz 제작 및 CapCut 편집 과정의 원본 소재로 사용했습니다.",
                            presentation: "portrait"
                        }
                    ]
                },
                {
                    id: "experience-led-promo",
                    title: "홍보영상에서도 실제 경험이 중요했습니다",
                    paragraphs: [
                        "서비스가 좋다고 말하는 것만으로는 FourFeetz의 콘텐츠 방향에 맞지 않았습니다. 직접 사용하고, 결과물을 보여주고, 어떤 방식으로 제작에 넣었는지 설명하는 구조를 선택했습니다.",
                        "이 방식은 한계도 더 분명하게 만들었습니다. 모든 모델을 비교했다고 과장하거나 하나의 편집 결과가 모든 사용자에게 똑같이 재현된다고 말하지 않으면서 실제 제작 흐름은 보여줄 수 있었습니다."
                    ],
                    links: [
                        {
                            text: "FourFeetz의 콘텐츠 방향",
                            href: "/ko/editorial-policy"
                        }
                    ]
                },
                {
                    id: "youtube-publishing",
                    title: "YouTube 게시 단계에서 확인한 항목",
                    paragraphs: [
                        "업로드 과정에서는 AI 생성·수정 콘텐츠와 관련된 YouTube 설정을 확인하고, 제휴 관계를 명확히 표시했으며, 설명란에 제휴 링크와 쿠폰 조건을 넣었습니다. AI Tools 관련 재생목록으로 분류하고 Shorts에 맞는 9:16 커버 이미지도 준비했습니다.",
                        "이는 이번 게시 과정에서 확인한 항목이며 법률 해석이나 영구적인 플랫폼 정책을 의미하지 않습니다. 게시 설정과 고지 기준은 바뀔 수 있으므로 업로드 시점의 YouTube 및 서비스 화면을 다시 확인해야 합니다."
                    ],
                    bullets: [
                        "현재 AI 생성·수정 콘텐츠 설정을 확인합니다.",
                        "제휴 관계를 명확히 고지합니다.",
                        "설명란에 제휴 링크와 조건부 쿠폰 정보를 표시합니다.",
                        "관련 AI Tools 재생목록으로 분류합니다.",
                        "9:16 Shorts 구도에 맞는 커버를 사용합니다."
                    ]
                },
                {
                    id: "final-workflow",
                    title: "FourFeetz의 최종 워크플로우",
                    paragraphs: [
                        "최종 과정은 하나의 생성 명령이 아니라 편집 판단의 연속이었습니다. 각 단계는 다음 단계에 필요한 소재만 넘겼습니다."
                    ],
                    steps: [
                        "아이디어 — 시청자와 메시지 정하기",
                        "PROTOFACE — AI 영상 생성",
                        "좋은 클립 선별 — 필요한 순간만 유지",
                        "CAPCUT — 편집, 내레이션과 자막",
                        "CTA — 행동과 제휴 고지 분명하게 표시",
                        "YOUTUBE — 게시, SEO와 최종 검수"
                    ],
                    note: "AI가 영상을 만들어주는 시대에도 콘텐츠의 완성도를 결정하는 것은 어떤 장면을 선택하고 어떻게 연결하느냐였습니다."
                }
            ],
            faqs: [
                {
                    question: "Protoface 결과를 편집 없이 YouTube에 올렸나요?",
                    answer: "아닙니다. 짧은 구간을 선별하고 서비스 화면과 결합한 뒤 내레이션, 자막, CTA와 게시 정보를 전체 워크플로우에서 추가했습니다."
                },
                {
                    question: "왜 생성 영상과 Protoface 화면을 함께 보여줬나요?",
                    answer: "서비스 화면은 모델 선택과 설정의 맥락을 보여주고, 생성 클립은 실제 편집에 들어간 시각 소재를 보여주기 때문입니다."
                }
            ],
            related: [
                {
                    label: "모델 워크플로우",
                    title: "여러 AI 영상 모델을 활용한 제작 방식",
                    href: "/ko/insights/protoface-multiple-ai-video-models-workflow"
                },
                {
                    label: "실제 제작 경험",
                    title: "Protoface 실제 제작 경험",
                    href: "/ko/insights/protoface-real-production-experience"
                },
                {
                    label: "게시 가이드",
                    title: "처음부터 9:16 AI 쇼츠 만들기",
                    href: "/ko/insights/create-ai-shorts-9-16-from-start"
                },
                {
                    label: "FourFeetz 영상",
                    title: "FourFeetz 영상 보기",
                    href: "/ko/videos"
                }
            ],
            secondaryCta: {
                href: affiliateHref,
                description: "직접 여러 AI 영상 모델을 비교해보고 싶다면 Protoface Studio에서 작업에 맞는 모델을 확인할 수 있습니다.",
                label: "Protoface Studio 직접 확인하기",
                coupon: "FOURFEETZ",
                disclosure: "이 링크는 제휴 링크이며, 이용자에게 추가 비용 없이 FourFeetz에 수수료가 지급될 수 있습니다."
            },
            serviceCta: {
                href: affiliateHref,
                title: "Try Protoface Studio",
                description: "다양한 AI 영상 모델을 하나의 플랫폼에서 직접 확인하고 작업에 맞는 모델을 선택해 보세요. Studio Unlimited 가입 시 FourFeetz 쿠폰을 사용하면 현재 안내된 $10 상당의 추가 무료 크레딧 혜택을 받을 수 있습니다.",
                label: "Protoface Studio 시작하기",
                protofaceAffiliate: true
            }
        }
    }
};
}),
"[project]/lib/publishing.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getContentTimestamp",
    ()=>getContentTimestamp,
    "isPublishedContent",
    ()=>isPublishedContent,
    "sortByFreshness",
    ()=>sortByFreshness
]);
function parseContentDate(value, endOfDay = false) {
    if (!value) return undefined;
    const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    const parsed = dateOnly ? new Date(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3]), endOfDay ? 23 : 0, endOfDay ? 59 : 0, endOfDay ? 59 : 0, endOfDay ? 999 : 0) : new Date(value);
    return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}
function isPublishedContent(item, now = new Date()) {
    if (item.publishStatus === "draft") return false;
    const published = parseContentDate(item.publishedAt);
    return !published || published.getTime() <= now.getTime();
}
function getContentTimestamp(item) {
    return parseContentDate(item.updatedAt ?? item.publishedAt, true)?.getTime() ?? 0;
}
function sortByFreshness(items) {
    return items.map((item, sourceIndex)=>({
            item,
            sourceIndex
        })).sort((left, right)=>getContentTimestamp(right.item) - getContentTimestamp(left.item) || left.sourceIndex - right.sourceIndex).map(({ item })=>item);
}
}),
"[project]/lib/recentProductionExperiences.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "recentProductionExperienceSlugs",
    ()=>recentProductionExperienceSlugs,
    "recentProductionExperiences",
    ()=>recentProductionExperiences
]);
const recentProductionExperienceSlugs = [
    "dog-cat-comedy-short-production-notes",
    "pet-hotel-promo-video-production-notes",
    "protoface-real-production-experience"
];
const dates = {
    published: "2026-09-07",
    updated: "2026-09-07"
};
const recentProductionExperiences = {
    "dog-cat-comedy-short-production-notes": {
        en: {
            ...dates,
            slug: "dog-cat-comedy-short-production-notes",
            eyebrow: "FourFeetz Production Record",
            title: "What We Learned Making a 20-Second Dog-and-Cat Comedy Short",
            shortTitle: "Making a 20-Second Dog-and-Cat Comedy Short",
            description: "A practical production record from FourFeetz’s English dog-and-cat short: reaction timing, simple action, dialogue, captions and the final mobile export.",
            hero: "/images/shorts/dog-and-cat/dog-and-cat-0907-eng-poster.jpg",
            heroAlt: "Golden retriever puppy standing beside a seated tabby cat in the FourFeetz dog-and-cat comedy short",
            heroCaption: "The published opening composition keeps both animals readable in a 9:16 frame before the comic reactions begin.",
            heroPosition: "50% 45%",
            readTime: "7 min read",
            verdict: "The short worked when the joke was carried by contrast: one eager puppy, one unimpressed cat and one clear reaction at a time. Extra action weakened both anatomy and timing.",
            category: "Production Notes",
            tags: [
                "AI Shorts",
                "Animal Comedy",
                "Vertical Video",
                "Editing"
            ],
            keywords: [
                "dog cat AI short",
                "animal comedy video",
                "9:16 short production",
                "FourFeetz production notes"
            ],
            tools: [
                "Google Flow",
                "CapCut"
            ],
            characters: [
                "Dog",
                "Cat"
            ],
            featuredVideo: {
                name: "The Puppy Wants to Play… But the Cat Says No!",
                description: "A 20-second English vertical comedy short about an eager golden retriever puppy and an unimpressed cat.",
                thumbnailUrl: "/images/shorts/dog-and-cat/dog-and-cat-0907-eng-poster.jpg",
                contentUrl: "/videos/shorts/dog-and-cat/dog-and-cat-0907-eng.mp4",
                duration: "PT20S",
                uploadDate: "2026-09-07T07:56:40Z"
            },
            sections: [
                {
                    id: "production-goal",
                    title: "The Production Goal: Make the Relationship Read Immediately",
                    paragraphs: [
                        "This short did not need a complicated plot. The entire idea was the difference between the puppy’s enthusiasm and the cat’s refusal. We therefore treated the first frame as a relationship shot: both animals had to be visible, their size difference had to feel believable and the vertical frame needed enough room for a small approach without cropping ears or paws.",
                        "The 20-second limit helped. Each beat had one purpose—approach, reaction, another attempt and a final comic answer. That structure was easier to understand on a phone than a sequence with several locations or camera angles."
                    ],
                    images: [
                        {
                            src: "/images/shorts/dog-and-cat/dog-and-cat-0907-eng-poster.jpg",
                            alt: "Puppy and cat sharing a clear vertical two-character composition",
                            caption: "The real published poster shows the two-character scale and reaction space used by the finished short.",
                            presentation: "portrait"
                        }
                    ]
                },
                {
                    id: "problems",
                    title: "What Became Difficult: Two Animals Create More Than Two Variables",
                    paragraphs: [
                        "When both animals moved at once, attention became scattered and physical errors were harder to diagnose. The puppy’s approach, the cat’s head movement, eye direction, paws, name tag and camera all competed for the same few seconds. A lively take could still feel wrong if the cat reacted before the puppy entered its space.",
                        "The useful fix was not a longer prompt. We separated the reactions and protected the planted character. While one animal performed the main action, the other was allowed only restrained breathing, blinking or a small look. This preserved the comic cause-and-effect relationship."
                    ],
                    bullets: [
                        "Keep one animal as the primary mover in each beat.",
                        "Check paws, collars and relative body scale through the whole usable range.",
                        "Reject synchronized reactions when the joke needs cause and effect.",
                        "Leave clean frames before and after dialogue for editing."
                    ]
                },
                {
                    id: "dialogue-captions",
                    title: "What Worked: Treat Dialogue and Captions as Timing Tools",
                    paragraphs: [
                        "The English voice and on-screen captions were added as part of the rhythm, not as decoration. The spoken refusal had to arrive after the visual provocation. Placing the line too early explained the joke before the audience could see it; placing it too late made the reaction feel disconnected.",
                        "We reviewed the final export at phone size and kept captions away from faces and platform interface areas. The video was then encoded as a web-ready H.264/AAC file with fast-start metadata so playback could begin without waiting for the entire file."
                    ],
                    table: {
                        title: "The final 20-second review",
                        headers: [
                            "Layer",
                            "Question",
                            "Decision"
                        ],
                        rows: [
                            [
                                "Action",
                                "Is the cause visible before the reaction?",
                                "Reorder or trim the beat"
                            ],
                            [
                                "Anatomy",
                                "Do paws, faces and scale remain stable?",
                                "Replace a structurally failed take"
                            ],
                            [
                                "Dialogue",
                                "Does the line land on the reaction?",
                                "Move audio before adding effects"
                            ],
                            [
                                "Captions",
                                "Are they readable without covering the animals?",
                                "Reposition for mobile safe areas"
                            ]
                        ]
                    }
                },
                {
                    id: "takeaway",
                    title: "Practical Takeaway: Comedy Needs Clearer Motion, Not More Motion",
                    paragraphs: [
                        "For a short animal comedy, clarity is funnier than movement density. Establish who wants what, let one physical action happen and give the second character enough stillness to answer it. The edit should preserve that order instead of trying to rescue a take where every element moves together.",
                        "The finished FourFeetz short is embedded below as the evidence for this record. It does not prove a universal workflow or success rate; it shows the choices that survived this specific production and final export."
                    ],
                    videos: [
                        {
                            src: "/videos/shorts/dog-and-cat/dog-and-cat-0907-eng.mp4",
                            poster: "/images/shorts/dog-and-cat/dog-and-cat-0907-eng-poster.jpg",
                            title: "The Puppy Wants to Play… But the Cat Says No!",
                            caption: "The finished 20-second English short used to verify reaction order, dialogue timing, captions and mobile delivery.",
                            presentation: "portrait"
                        }
                    ]
                }
            ],
            faqs: [
                {
                    question: "Why not make both animals move continuously?",
                    answer: "Because simultaneous action made anatomy and reaction order harder to read. One primary mover per beat produced clearer comedy and easier review."
                },
                {
                    question: "Was the final short designed for mobile first?",
                    answer: "Yes. It was composed at 1080 × 1920, reviewed at phone size and exported in a web-ready vertical format."
                }
            ],
            related: [
                {
                    label: "Watch the Short",
                    title: "The Puppy Wants to Play… But the Cat Says No!",
                    href: "/shorts/puppy-cat-playtime-chaos"
                },
                {
                    label: "Related Guide",
                    title: "Create AI Shorts in 9:16 From the Start",
                    href: "/insights/create-ai-shorts-9-16-from-start"
                }
            ]
        },
        ko: {
            ...dates,
            slug: "dog-cat-comedy-short-production-notes",
            eyebrow: "FourFeetz 실제 제작 기록",
            title: "20초 강아지·고양이 코믹 쇼츠를 만들며 확인한 것",
            shortTitle: "강아지·고양이 코믹 쇼츠 제작 경험",
            description: "FourFeetz 영문 강아지·고양이 쇼츠를 제작하며 확인한 반응 타이밍, 행동 단순화, 음성·자막과 모바일 출력 기준을 정리합니다.",
            hero: "/images/shorts/dog-and-cat/dog-and-cat-0907-eng-poster.jpg",
            heroAlt: "FourFeetz 코믹 쇼츠에서 골든리트리버 강아지가 앉아 있는 고양이 옆에 다가간 장면",
            heroCaption: "웃음이 시작되기 전에 두 동물의 크기와 관계가 한눈에 보이도록 구성한 실제 공개 영상의 첫 장면입니다.",
            heroPosition: "50% 45%",
            readTime: "약 7분",
            verdict: "이 쇼츠는 놀고 싶은 강아지와 시큰둥한 고양이의 대비가 분명할 때 가장 잘 작동했습니다. 한 장면에 행동을 많이 넣으면 신체 안정성과 코미디 타이밍이 함께 약해졌습니다.",
            category: "제작 노트",
            tags: [
                "AI 쇼츠",
                "동물 코미디",
                "세로 영상",
                "편집"
            ],
            keywords: [
                "강아지 고양이 AI 쇼츠",
                "동물 코믹 영상",
                "9:16 쇼츠 제작",
                "FourFeetz 제작 경험"
            ],
            tools: [
                "Google Flow",
                "CapCut"
            ],
            characters: [
                "강아지",
                "고양이"
            ],
            featuredVideo: {
                name: "놀고 싶은 강아지, 단호한 고양이",
                description: "놀고 싶은 골든리트리버 강아지와 시큰둥한 고양이의 20초 영문 세로형 코믹 쇼츠입니다.",
                thumbnailUrl: "/images/shorts/dog-and-cat/dog-and-cat-0907-eng-poster.jpg",
                contentUrl: "/videos/shorts/dog-and-cat/dog-and-cat-0907-eng.mp4",
                duration: "PT20S",
                uploadDate: "2026-09-07T07:56:40Z"
            },
            sections: [
                {
                    id: "production-goal",
                    title: "제작 목표: 두 동물의 관계를 첫 장면에서 이해시키기",
                    paragraphs: [
                        "이 쇼츠에는 복잡한 줄거리가 필요하지 않았습니다. 놀고 싶은 강아지와 거절하는 고양이의 온도 차이가 이야기 전부였기 때문입니다. 첫 화면에서 두 동물이 함께 보이고, 체격 차이가 자연스럽고, 귀와 발을 자르지 않으면서 강아지가 다가갈 공간이 남도록 9:16 구도를 정했습니다.",
                        "20초라는 길이도 도움이 됐습니다. 접근, 반응, 다시 시도, 마지막 대답처럼 각 구간에 한 가지 목적만 두자 여러 장소와 카메라를 사용하는 구성보다 휴대폰에서 훨씬 빠르게 이해됐습니다."
                    ],
                    images: [
                        {
                            src: "/images/shorts/dog-and-cat/dog-and-cat-0907-eng-poster.jpg",
                            alt: "세로 화면 안에서 함께 보이는 강아지와 고양이",
                            caption: "실제 공개 포스터에서 두 동물의 크기와 반응 공간을 확인할 수 있습니다.",
                            presentation: "portrait"
                        }
                    ]
                },
                {
                    id: "problems",
                    title: "어려웠던 점: 동물 두 마리는 변수도 두 배 이상 늘립니다",
                    paragraphs: [
                        "두 동물이 동시에 움직이면 시선이 분산되고 오류 원인을 찾기 어려웠습니다. 강아지의 접근, 고양이의 고개, 시선, 발, 이름표와 카메라가 짧은 시간 안에 경쟁했습니다. 고양이가 강아지의 접근보다 먼저 반응하면 화면은 자연스러워도 웃음의 원인과 결과가 무너졌습니다.",
                        "효과가 있었던 방법은 프롬프트를 길게 쓰는 것이 아니라 반응을 나누는 것이었습니다. 한 동물이 주요 행동을 할 때 다른 동물은 호흡, 눈 깜빡임이나 작은 시선 정도만 허용해 코미디의 원인과 반응을 지켰습니다."
                    ],
                    bullets: [
                        "각 구간에는 한 동물만 주요 행동을 하게 합니다.",
                        "사용할 전체 구간에서 발, 목걸이와 상대적 체격을 확인합니다.",
                        "원인과 결과가 필요한 장면에서는 동시에 반응하는 결과를 제외합니다.",
                        "대사 앞뒤에 편집 가능한 깨끗한 프레임을 남깁니다."
                    ]
                },
                {
                    id: "dialogue-captions",
                    title: "효과가 있었던 점: 음성과 자막을 타이밍 도구로 사용하기",
                    paragraphs: [
                        "영문 음성과 화면 자막은 장식이 아니라 리듬의 일부로 넣었습니다. 거절하는 말은 강아지의 행동을 시청자가 본 다음에 나와야 했습니다. 너무 빠르면 웃음을 미리 설명하고, 너무 늦으면 화면의 반응과 대사가 분리됐습니다.",
                        "최종본은 휴대폰 크기로 확인하면서 자막이 얼굴과 플랫폼 버튼 영역을 가리지 않게 했습니다. 웹에서는 전체 다운로드를 기다리지 않고 재생을 시작할 수 있도록 H.264/AAC와 fast-start 방식으로 최적화했습니다."
                    ],
                    table: {
                        title: "20초 최종 검수 기준",
                        headers: [
                            "항목",
                            "확인 질문",
                            "문제가 있으면"
                        ],
                        rows: [
                            [
                                "행동",
                                "반응보다 원인이 먼저 보이는가?",
                                "구간 순서 변경 또는 자르기"
                            ],
                            [
                                "신체",
                                "발, 얼굴과 체격이 유지되는가?",
                                "구조적으로 실패한 장면 교체"
                            ],
                            [
                                "음성",
                                "대사가 반응 순간에 맞는가?",
                                "효과보다 음성 위치 먼저 조정"
                            ],
                            [
                                "자막",
                                "동물을 가리지 않고 읽히는가?",
                                "모바일 안전 영역으로 이동"
                            ]
                        ]
                    }
                },
                {
                    id: "takeaway",
                    title: "실전 핵심: 코미디에는 많은 움직임보다 분명한 움직임이 필요합니다",
                    paragraphs: [
                        "동물 코믹 쇼츠에서는 움직임의 양보다 관계의 명확성이 더 중요했습니다. 누가 무엇을 원하는지 보여주고, 한 가지 행동을 끝낸 뒤, 상대 캐릭터가 대답할 정적 여백을 남기는 편이 더 재미있었습니다.",
                        "아래 완성 쇼츠는 이 제작 기록의 실제 근거입니다. 모든 프로젝트에 통하는 성공률을 주장하는 것이 아니라 이번 영상에서 최종 편집과 공개를 통과한 선택을 보여줍니다."
                    ],
                    videos: [
                        {
                            src: "/videos/shorts/dog-and-cat/dog-and-cat-0907-eng.mp4",
                            poster: "/images/shorts/dog-and-cat/dog-and-cat-0907-eng-poster.jpg",
                            title: "놀고 싶은 강아지, 단호한 고양이",
                            caption: "반응 순서, 영문 음성, 자막과 모바일 출력까지 확인한 20초 완성본입니다.",
                            presentation: "portrait"
                        }
                    ]
                }
            ],
            faqs: [
                {
                    question: "왜 두 동물을 계속 움직이게 하지 않았나요?",
                    answer: "동시에 움직이면 신체와 반응 순서를 확인하기 어려웠습니다. 한 구간에 한 동물만 주요 행동을 하게 했을 때 코미디와 검수가 모두 분명해졌습니다."
                },
                {
                    question: "처음부터 모바일용으로 만들었나요?",
                    answer: "네. 1080 × 1920 세로 화면으로 구성하고 휴대폰 크기에서 자막과 표정을 확인한 뒤 웹 재생용으로 출력했습니다."
                }
            ],
            related: [
                {
                    label: "완성 쇼츠",
                    title: "놀고 싶은 강아지, 단호한 고양이",
                    href: "/ko/shorts/puppy-cat-playtime-chaos"
                },
                {
                    label: "관련 가이드",
                    title: "처음부터 9:16 AI 쇼츠 만들기",
                    href: "/ko/insights/create-ai-shorts-9-16-from-start"
                }
            ]
        }
    },
    "pet-hotel-promo-video-production-notes": {
        en: {
            ...dates,
            slug: "pet-hotel-promo-video-production-notes",
            eyebrow: "FourFeetz Client-Style Production Record",
            title: "What We Learned Making a Vertical Pet Hotel Promo Video",
            shortTitle: "Making a Pet Hotel Promo Video",
            description: "A real FourFeetz portfolio production record about turning a pet hotel service into a short 9:16 promotional story with a clear customer journey and restrained sales copy.",
            hero: "/images/services/pet-hotel-promo-0907-poster.webp",
            heroAlt: "Golden retriever puppy entering a bright pet hotel lobby in a FourFeetz promotional video",
            heroCaption: "The finished portfolio sample opens with arrival at the hotel so the service is understandable before promotional copy appears.",
            readTime: "8 min read",
            verdict: "The promo became clearer when it followed the customer’s decision path—arrival, care, comfort and trust—instead of listing every facility feature.",
            category: "Production Notes",
            tags: [
                "Pet Business",
                "Promo Video",
                "Vertical Video",
                "Portfolio"
            ],
            keywords: [
                "pet hotel promo video",
                "AI pet business advertising",
                "vertical business video",
                "pet hotel marketing"
            ],
            tools: [
                "Google Flow",
                "CapCut"
            ],
            characters: [
                "Golden Retriever Puppy"
            ],
            featuredVideo: {
                name: "Pet Hotel Promotional Portfolio Sample",
                description: "A vertical FourFeetz portfolio video demonstrating a warm pet hotel customer journey.",
                thumbnailUrl: "/images/services/pet-hotel-promo-0907-poster.webp",
                contentUrl: "/videos/services/pet-hotel-promo-0907.mp4",
                duration: "PT30S",
                uploadDate: "2026-09-07T07:44:03Z"
            },
            sections: [
                {
                    id: "brief",
                    title: "Start With the Customer’s Question, Not the Building",
                    paragraphs: [
                        "A pet hotel owner may want to show the lobby, rooms, staff, play area, feeding and rest. Putting all of them into a short video creates a tour, but not necessarily a reason to trust the service. We reframed the sample around the customer’s real question: will my pet arrive safely, receive attentive care and feel comfortable here?",
                        "That question created a simple sequence—arrival, welcome, care, rest and a final invitation. Each scene had a service meaning, so the video could still communicate with sound off."
                    ],
                    images: [
                        {
                            src: "/images/services/pet-hotel-promo-0907-poster.webp",
                            alt: "Puppy arriving in a pet hotel lobby",
                            caption: "The arrival shot makes the service category and customer journey immediately understandable.",
                            presentation: "portrait"
                        }
                    ]
                },
                {
                    id: "continuity",
                    title: "What Became Difficult: Keeping One Business and One Pet Across Scenes",
                    paragraphs: [
                        "A promotional sequence can look polished scene by scene while feeling like several unrelated hotels. Lobby color, staff clothing, room materials, lighting and the puppy’s apparent age can change. The more facilities we requested, the more likely the model was to redesign the business between shots.",
                        "We reduced the number of visual promises and reused a warm, clean material palette. The puppy remained the viewer’s guide, but each shot asked for one service action only. We treated background consistency as part of brand consistency, not merely set decoration."
                    ],
                    bullets: [
                        "Use one recognizable lobby and room palette.",
                        "Keep the pet’s age, coat and collar stable.",
                        "Assign one customer benefit to each shot.",
                        "Avoid showing facilities the real business cannot offer."
                    ]
                },
                {
                    id: "copy-edit",
                    title: "What Worked: Build a Silent Story Before Adding Sales Copy",
                    paragraphs: [
                        "We first checked whether arrival, care and comfort were understandable from the images alone. Only then did we add concise copy and audio. This prevented text from carrying information that the visuals failed to show and kept the vertical screen from becoming crowded.",
                        "The first clip’s spoken line was preserved because it gave the video a human opening, while later text stayed brief. In a real client project, every statement about supervision, operating hours, rooms or medical care would have to be confirmed by the business before publication."
                    ],
                    table: {
                        title: "A safer pet-hotel promo structure",
                        headers: [
                            "Beat",
                            "Visual job",
                            "Copy job"
                        ],
                        rows: [
                            [
                                "Arrival",
                                "Identify the place and pet",
                                "State the service simply"
                            ],
                            [
                                "Care",
                                "Show one believable interaction",
                                "Name the customer benefit"
                            ],
                            [
                                "Comfort",
                                "Show a calm pet and clean space",
                                "Support trust without exaggeration"
                            ],
                            [
                                "Close",
                                "Return to the brand",
                                "Give one clear next action"
                            ]
                        ]
                    }
                },
                {
                    id: "takeaway",
                    title: "Practical Takeaway: Sell the Experience You Can Actually Deliver",
                    paragraphs: [
                        "A useful pet-business promo is not a collection of attractive AI rooms. It is a short promise about the customer experience. The visuals, narration and captions should all point to benefits the real hotel can confirm.",
                        "This FourFeetz sample is a portfolio demonstration, not an advertisement for an actual named hotel. That distinction matters: it shows the production direction while avoiding unsupported claims about a real operator."
                    ],
                    videos: [
                        {
                            src: "/videos/services/pet-hotel-promo-0907.mp4",
                            poster: "/images/services/pet-hotel-promo-0907-poster.webp",
                            title: "Pet Hotel Promotional Portfolio Sample",
                            caption: "The published portfolio sample used to review arrival, care, comfort and the final call to action.",
                            presentation: "portrait"
                        }
                    ]
                }
            ],
            faqs: [
                {
                    question: "Should a short pet-hotel promo show every facility?",
                    answer: "No. A few verified benefits arranged as a customer journey are usually clearer than a rapid list of every room and feature."
                },
                {
                    question: "Can the same sample be used as a real hotel advertisement?",
                    answer: "The structure can guide a project, but all visuals, services and claims must be matched to and approved by the actual business."
                }
            ],
            related: [
                {
                    label: "Service Portfolio",
                    title: "Pet Grooming & Hotel Video",
                    href: "/ko/services/grooming-hotel"
                },
                {
                    label: "All Videos",
                    title: "FourFeetz Video Library",
                    href: "/videos"
                }
            ]
        },
        ko: {
            ...dates,
            slug: "pet-hotel-promo-video-production-notes",
            eyebrow: "FourFeetz 실제 제작 기록",
            title: "세로형 펫호텔 홍보영상을 만들며 확인한 것",
            shortTitle: "펫호텔 홍보영상 제작 경험",
            description: "펫호텔 서비스를 도착·돌봄·편안함·신뢰의 짧은 고객 여정으로 구성하고 과장되지 않은 문구로 마무리한 실제 포트폴리오 제작 경험입니다.",
            hero: "/images/services/pet-hotel-promo-0907-poster.webp",
            heroAlt: "FourFeetz 펫호텔 홍보영상에서 밝은 로비로 들어오는 골든리트리버 강아지",
            heroCaption: "홍보 문구보다 먼저 서비스와 고객 여정이 이해되도록 호텔 도착 장면으로 시작한 실제 포트폴리오 영상입니다.",
            readTime: "약 8분",
            verdict: "시설을 모두 나열하는 대신 고객이 확인하고 싶은 도착, 돌봄, 편안함과 신뢰의 순서로 구성했을 때 홍보 메시지가 더 분명해졌습니다.",
            category: "제작 노트",
            tags: [
                "반려동물 업체",
                "홍보영상",
                "세로 영상",
                "포트폴리오"
            ],
            keywords: [
                "펫호텔 홍보영상",
                "AI 반려동물 업체 광고",
                "세로형 업체 영상",
                "애견호텔 마케팅"
            ],
            tools: [
                "Google Flow",
                "CapCut"
            ],
            characters: [
                "골든리트리버 강아지"
            ],
            featuredVideo: {
                name: "펫호텔 홍보영상 포트폴리오 샘플",
                description: "따뜻한 펫호텔 고객 경험을 보여주는 FourFeetz 세로형 포트폴리오 영상입니다.",
                thumbnailUrl: "/images/services/pet-hotel-promo-0907-poster.webp",
                contentUrl: "/videos/services/pet-hotel-promo-0907.mp4",
                duration: "PT30S",
                uploadDate: "2026-09-07T07:44:03Z"
            },
            sections: [
                {
                    id: "brief",
                    title: "건물보다 고객의 질문에서 시작하기",
                    paragraphs: [
                        "펫호텔 운영자는 로비, 객실, 직원, 놀이 공간, 급식과 휴식을 모두 보여주고 싶을 수 있습니다. 하지만 짧은 영상에 전부 넣으면 시설 투어는 되더라도 신뢰해야 할 이유가 분명하지 않을 수 있습니다. 이번 샘플은 내 반려동물이 안전하게 도착하고 세심한 돌봄을 받으며 편안히 쉴 수 있는가라는 고객 질문에서 시작했습니다.",
                        "이 질문을 도착, 환영, 돌봄, 휴식과 마지막 안내의 순서로 바꿨습니다. 각 장면에 서비스 의미가 생기면서 소리를 끈 상태에서도 내용이 전달됐습니다."
                    ],
                    images: [
                        {
                            src: "/images/services/pet-hotel-promo-0907-poster.webp",
                            alt: "펫호텔 로비에 도착한 강아지",
                            caption: "도착 장면만으로 업종과 고객 여정을 빠르게 이해할 수 있습니다.",
                            presentation: "portrait"
                        }
                    ]
                },
                {
                    id: "continuity",
                    title: "어려웠던 점: 여러 장면에서 같은 업체와 같은 반려동물 유지하기",
                    paragraphs: [
                        "장면 하나씩은 좋아 보여도 여러 호텔을 이어 붙인 것처럼 보일 수 있었습니다. 로비 색, 직원 복장, 객실 재질, 조명과 강아지의 나이 인상이 바뀌기 때문입니다. 보여줄 시설을 늘릴수록 장면마다 업체가 새로 디자인될 가능성도 커졌습니다.",
                        "보여줄 약속을 줄이고 따뜻하고 깨끗한 재질과 색을 반복했습니다. 강아지는 고객의 시선을 이끄는 역할을 유지하되 한 장면에는 한 가지 서비스 행동만 넣었습니다. 배경의 일관성도 브랜드 일관성의 일부로 검토했습니다."
                    ],
                    bullets: [
                        "반복해서 알아볼 수 있는 로비와 객실 색을 정합니다.",
                        "반려동물의 나이, 털과 목걸이를 유지합니다.",
                        "한 장면에 한 가지 고객 이점만 배정합니다.",
                        "실제 업체가 제공하지 않는 시설은 보여주지 않습니다."
                    ]
                },
                {
                    id: "copy-edit",
                    title: "효과가 있었던 방법: 홍보 문구보다 무음 스토리를 먼저 완성하기",
                    paragraphs: [
                        "이미지만 보고도 도착, 돌봄과 편안함이 이해되는지 먼저 확인했습니다. 그다음 짧은 문구와 오디오를 넣자 화면을 글로 설명하지 않아도 됐고 세로 화면도 복잡해지지 않았습니다.",
                        "첫 장면의 음성은 사람의 안내로 시작하는 느낌을 주기 때문에 살리고, 이후 문구는 짧게 유지했습니다. 실제 고객 영상이라면 상주 관리, 운영시간, 객실과 의료 대응에 관한 모든 표현을 업체가 확인한 뒤 공개해야 합니다."
                    ],
                    table: {
                        title: "안전한 펫호텔 홍보 구성",
                        headers: [
                            "구간",
                            "화면의 역할",
                            "문구의 역할"
                        ],
                        rows: [
                            [
                                "도착",
                                "장소와 반려동물 소개",
                                "서비스를 짧게 알림"
                            ],
                            [
                                "돌봄",
                                "믿을 수 있는 상호작용 한 가지",
                                "고객 이점 설명"
                            ],
                            [
                                "편안함",
                                "차분한 반려동물과 깨끗한 공간",
                                "과장 없이 신뢰 보완"
                            ],
                            [
                                "마무리",
                                "브랜드로 돌아오기",
                                "다음 행동 하나 안내"
                            ]
                        ]
                    }
                },
                {
                    id: "takeaway",
                    title: "실전 핵심: 실제로 제공할 수 있는 경험을 홍보하기",
                    paragraphs: [
                        "좋은 펫호텔 홍보영상은 보기 좋은 AI 객실을 모은 영상이 아니라 고객 경험에 대한 짧은 약속입니다. 화면, 음성, 자막은 실제 호텔이 확인할 수 있는 서비스 이점을 가리켜야 합니다.",
                        "이번 FourFeetz 영상은 특정 실제 호텔의 광고가 아니라 제작 방향을 보여주는 포트폴리오 샘플입니다. 실제 업체에 대한 확인되지 않은 주장을 하지 않으면서 가능한 영상 방향을 보여준다는 점을 글에 분명히 밝혔습니다."
                    ],
                    videos: [
                        {
                            src: "/videos/services/pet-hotel-promo-0907.mp4",
                            poster: "/images/services/pet-hotel-promo-0907-poster.webp",
                            title: "펫호텔 홍보영상 포트폴리오 샘플",
                            caption: "도착, 돌봄, 편안함과 마지막 안내 흐름을 확인한 실제 공개 포트폴리오 영상입니다.",
                            presentation: "portrait"
                        }
                    ]
                }
            ],
            faqs: [
                {
                    question: "짧은 펫호텔 영상에 모든 시설을 보여줘야 하나요?",
                    answer: "아니요. 고객이 확인할 수 있는 몇 가지 이점을 고객 여정 순서로 보여주는 편이 모든 공간을 빠르게 나열하는 것보다 명확합니다."
                },
                {
                    question: "이 샘플을 실제 호텔 광고로 그대로 사용할 수 있나요?",
                    answer: "구성 방식은 참고할 수 있지만 실제 영상의 공간, 서비스와 문구는 해당 업체에 맞추고 승인을 받아야 합니다."
                }
            ],
            related: [
                {
                    label: "서비스 포트폴리오",
                    title: "애견미용실·호텔 영상",
                    href: "/ko/services/grooming-hotel"
                },
                {
                    label: "전체 영상",
                    title: "FourFeetz 영상 라이브러리",
                    href: "/ko/videos"
                }
            ]
        }
    },
    "protoface-real-production-experience": {
        en: {
            ...dates,
            updated: "2026-09-11",
            slug: "protoface-real-production-experience",
            eyebrow: "FourFeetz Tool Experience",
            title: "Using Protoface in a Real AI Pet-Character Production Test",
            shortTitle: "Our Protoface Production Experience",
            description: "An experience-based FourFeetz note on testing Protoface Studio and Seedance 2.0 for a two-animal chase, including First Frame direction, credits, prompt wording and the final CapCut edit.",
            hero: "/images/shorts/haru-luna/haru-luna-teddy-bear-chase-poster.webp",
            heroAlt: "HARU the golden retriever puppy and LUNA the tabby cat during the published teddy-bear chase test",
            heroCaption: "The published 9:16 short is the finished result of this specific First Frame, Seedance 2.0 and CapCut production test.",
            heroPosition: "50% 42%",
            readTime: "9 min read",
            verdict: "In this test, clear visual roles and goal-led actions made a complex two-animal chase easier to direct than character names or a long list of motion restrictions.",
            category: "Studio Analysis",
            tags: [
                "Protoface",
                "Seedance 2.0",
                "Pet Character",
                "Tool Experience"
            ],
            keywords: [
                "Protoface review",
                "Seedance 2.0 pet video",
                "AI animal chase",
                "FourFeetz tool test"
            ],
            tools: [
                "Protoface Studio",
                "Seedance 2.0",
                "CapCut"
            ],
            characters: [
                "HARU",
                "LUNA"
            ],
            featuredVideo: {
                name: "HARU & LUNA: The Teddy Bear Chase",
                description: "The published 28.5-second vertical animal-comedy short produced from the Protoface Studio and Seedance 2.0 test.",
                thumbnailUrl: "/images/shorts/haru-luna/haru-luna-teddy-bear-chase-poster.webp",
                contentUrl: "/videos/shorts/haru-luna/haru-luna-teddy-bear-chase.mp4",
                duration: "PT28.514S",
                uploadDate: "2026-09-11T11:31:51Z"
            },
            sections: [
                {
                    id: "scope",
                    title: "What We Actually Tested",
                    paragraphs: [
                        "FourFeetz used Protoface Studio with Seedance 2.0 to make a First Frame-based chase between a golden retriever puppy and a tabby cat. The test covered fast movement through a backyard, direction changes, two-animal interaction, a leap to recover a teddy bear, slow motion and cinematic camera angles.",
                        "This was a bounded production test, not a benchmark of every feature or output condition. The finished 28.5-second short is now embedded on this page so visitors can inspect the result that survived selection and editing."
                    ],
                    images: [
                        {
                            src: "/images/shorts/haru-luna/haru-luna-teddy-bear-chase-poster.webp",
                            alt: "HARU and LUNA in the published teddy-bear chase short",
                            caption: "The real published frame provides evidence for the two-animal movement and mobile composition discussed here.",
                            presentation: "portrait"
                        }
                    ]
                },
                {
                    id: "chase-test",
                    title: "What the Teddy Bear Chase Test Confirmed",
                    paragraphs: [
                        "We tested at 480p. A 15-second generation used 135 credits in this production, so retries were part of the practical cost. Rather than treating one generation as a finished scene, we compared multiple results, selected the strongest usable motion and assembled the final sequence in CapCut.",
                        "Prompt wording affected whether the chase relationship remained readable. Visual roles such as ‘golden retriever puppy’ and ‘tabby cat’ were clearer than character names alone. Goal-led phrases such as ‘puppy runs away / cat chases after the puppy’ worked better for this test than stacking many separate movement restrictions."
                    ],
                    bullets: [
                        "First Frame-based generation in Protoface Studio with Seedance 2.0",
                        "480p test; one 15-second generation used 135 credits",
                        "Complex chase, direction changes and two-animal interaction",
                        "LUNA's leap and teddy-bear recovery",
                        "Slow-motion action and cinematic camera-angle tests",
                        "Best results selected across multiple generations and finished in CapCut"
                    ],
                    videos: [
                        {
                            src: "/videos/shorts/haru-luna/haru-luna-teddy-bear-chase.mp4",
                            poster: "/images/shorts/haru-luna/haru-luna-teddy-bear-chase-poster.webp",
                            title: "HARU & LUNA: The Teddy Bear Chase",
                            caption: "The final 28.5-second short produced from the specific tests described above.",
                            presentation: "portrait"
                        }
                    ]
                },
                {
                    id: "strengths",
                    title: "Where Protoface Helped",
                    paragraphs: [
                        "The service reduced the time required to see whether the basic performance idea was worth continuing. That is valuable at concept stage: a creator can test tone, framing and whether an animal character feels convincing in a dialogue-led format before spending more time on surrounding scenes.",
                        "The affiliate program also made the initial test accessible through provided credits. We treated those credits as test capacity, not as proof that future production would remain free or that every account would receive the same offer. Credit policies and referral rewards can change and must be checked in the live service."
                    ],
                    bullets: [
                        "Fast concept validation for a face-led character performance",
                        "Useful for testing tone before building the full edit",
                        "Trial credits lowered the first test cost",
                        "Simple output still required external continuity and delivery review"
                    ]
                },
                {
                    id: "limits",
                    title: "What Required Caution: Identity, Watermark and Commercial Delivery",
                    paragraphs: [
                        "A recognizable face in one frame is not enough. We checked whether HARU’s muzzle, ears, apparent age and expression remained believable through speech and movement. When the performance became too human or the mouth movement dominated the face, the character could feel less like HARU even if the output was technically smooth.",
                        "Watermark and export conditions were also part of the production decision. A sample can demonstrate a tool, but client delivery or a clean FourFeetz portfolio requires confirmed usage rights and an acceptable export. We contacted the provider about credits, watermark handling and longer-term support rather than assuming the trial state represented the commercial plan."
                    ],
                    table: {
                        title: "Protoface test decision points",
                        headers: [
                            "Question",
                            "Why it matters",
                            "FourFeetz response"
                        ],
                        rows: [
                            [
                                "Does identity survive speech?",
                                "Facial motion can overpower the pet character",
                                "Compare the full usable range with approved HARU references"
                            ],
                            [
                                "Is a watermark present?",
                                "It affects portfolio and client delivery",
                                "Confirm the export tier before production"
                            ],
                            [
                                "How are credits charged?",
                                "A test cost may not predict a series cost",
                                "Price the complete sequence, including retries"
                            ],
                            [
                                "Can it finish the whole story?",
                                "A face-led shot is only one layer",
                                "Use other tools and editing for surrounding scenes"
                            ]
                        ]
                    }
                },
                {
                    id: "workflow",
                    title: "How We Would Use It Again",
                    paragraphs: [
                        "We would use Protoface first for a short proof of concept with a locked reference and one concise performance. Only after identity and export conditions pass would we build matching establishing shots, reaction shots or transitions in Google Flow or Seedance and assemble the final sequence in CapCut.",
                        "The strongest role is therefore specific rather than universal: test and produce a face-led performance when that performance serves the story. It should not automatically replace image-to-video direction, continuity review or editing. The tool remains useful only when the resulting character still belongs to the wider FourFeetz visual world."
                    ],
                    steps: [
                        "Confirm current credits, watermark and commercial-use conditions.",
                        "Use one approved identity reference and a short performance test.",
                        "Review face, ears, muzzle and emotional character through the whole clip.",
                        "Approve the export before producing surrounding scenes.",
                        "Finish continuity, sound and delivery in the wider editing workflow."
                    ]
                }
            ],
            faqs: [
                {
                    question: "Does FourFeetz recommend Protoface for every pet video?",
                    answer: "No. It is most relevant when a face-led or dialogue-led performance is necessary. Many pet stories are better served by ordinary image-to-video motion and editing."
                },
                {
                    question: "Did trial credits guarantee free long-term production?",
                    answer: "No. The credits supported an initial test only. Current credit, referral, watermark and commercial terms must be checked directly in the live service."
                }
            ],
            related: [
                {
                    label: "Watch the Short",
                    title: "HARU & LUNA: The Teddy Bear Chase",
                    href: "/shorts/haru-luna-teddy-bear-chase"
                },
                {
                    label: "Related Test",
                    title: "MagicLight and Seedance Real Production Test",
                    href: "/insights/magiclight-seedance-2-real-production-test"
                },
                {
                    label: "Production Policy",
                    title: "What We Keep Private in Character Production",
                    href: "/insights/what-we-keep-private-character-production"
                }
            ]
        },
        ko: {
            ...dates,
            updated: "2026-09-11",
            slug: "protoface-real-production-experience",
            eyebrow: "FourFeetz 도구 사용 경험",
            title: "실제 반려동물 캐릭터 제작에서 Protoface를 사용해 본 경험",
            shortTitle: "Protoface 실제 사용 경험",
            description: "Protoface Studio와 Seedance 2.0으로 두 동물의 추격 장면을 만들며 확인한 First Frame 연출, 크레딧, 프롬프트 표현과 CapCut 최종 편집 경험을 정리합니다.",
            hero: "/images/shorts/haru-luna/haru-luna-teddy-bear-chase-poster.webp",
            heroAlt: "공개된 곰인형 추격 쇼츠에서 골든리트리버 강아지 HARU와 고양이 LUNA가 달리는 장면",
            heroCaption: "공개된 9:16 쇼츠는 이번 First Frame, Seedance 2.0, CapCut 제작 테스트의 실제 완성 결과입니다.",
            heroPosition: "50% 42%",
            readTime: "약 9분",
            verdict: "이번 테스트에서는 캐릭터 이름이나 긴 동작 제한보다 시각적 역할과 행동 목적을 분명히 설명했을 때 복잡한 두 동물 추격 관계를 더 쉽게 표현할 수 있었습니다.",
            category: "스튜디오 분석",
            tags: [
                "Protoface",
                "Seedance 2.0",
                "반려동물 캐릭터",
                "도구 사용 경험"
            ],
            keywords: [
                "Protoface 후기",
                "Seedance 2.0 반려동물 영상",
                "AI 동물 추격",
                "FourFeetz 도구 테스트"
            ],
            tools: [
                "Protoface Studio",
                "Seedance 2.0",
                "CapCut"
            ],
            characters: [
                "HARU",
                "LUNA"
            ],
            featuredVideo: {
                name: "곰인형을 훔친 하루, 루나의 역습",
                description: "Protoface Studio와 Seedance 2.0 테스트에서 완성한 28.5초 세로형 동물 코미디 쇼츠입니다.",
                thumbnailUrl: "/images/shorts/haru-luna/haru-luna-teddy-bear-chase-poster.webp",
                contentUrl: "/videos/shorts/haru-luna/haru-luna-teddy-bear-chase.mp4",
                duration: "PT28.514S",
                uploadDate: "2026-09-11T11:31:51Z"
            },
            sections: [
                {
                    id: "scope",
                    title: "실제로 테스트한 범위",
                    paragraphs: [
                        "FourFeetz는 Protoface Studio의 Seedance 2.0에서 First Frame 이미지를 기준으로 골든리트리버 강아지와 태비 고양이의 추격 장면을 만들었습니다. 마당의 빠른 이동, 방향 전환, 두 동물의 상호작용, 곰인형을 되찾는 도약, 슬로모션과 영화적인 카메라 앵글을 테스트했습니다.",
                        "이번 작업은 모든 기능이나 출력 조건을 평가한 벤치마크가 아니라 제한된 실제 제작 테스트입니다. 방문자가 최종 선택과 편집을 통과한 결과를 직접 확인할 수 있도록 완성한 28.5초 쇼츠를 이 페이지에 공개했습니다."
                    ],
                    images: [
                        {
                            src: "/images/shorts/haru-luna/haru-luna-teddy-bear-chase-poster.webp",
                            alt: "공개된 곰인형 추격 쇼츠 속 HARU와 LUNA",
                            caption: "실제 공개 프레임에서 이 글이 설명하는 두 동물의 움직임과 모바일 구도를 확인할 수 있습니다.",
                            presentation: "portrait"
                        }
                    ]
                },
                {
                    id: "chase-test",
                    title: "곰인형 추격 테스트에서 확인한 점",
                    paragraphs: [
                        "480p로 테스트했으며 이번 제작에서 15초 생성 1회에 135 credits가 사용됐습니다. 한 번의 생성을 완성 장면으로 보지 않고 여러 결과를 비교해 사용할 움직임을 고른 뒤 CapCut에서 최종 순서를 완성했습니다.",
                        "프롬프트 표현에 따라 추격 관계의 명확성이 달라졌습니다. 캐릭터 이름만 쓰는 것보다 ‘golden retriever puppy’, ‘tabby cat’처럼 시각적 역할을 지정하는 편이 분명했습니다. 또한 동작 제한을 여러 개 쌓기보다 ‘puppy runs away / cat chases after the puppy’처럼 행동 목적을 설명하는 방식이 이번 테스트에서 효과적이었습니다."
                    ],
                    bullets: [
                        "Protoface Studio와 Seedance 2.0의 First Frame 기반 생성",
                        "480p 테스트, 15초 생성 1회에 135 credits 사용",
                        "복잡한 추격, 방향 전환과 두 동물의 상호작용",
                        "LUNA의 도약과 곰인형 탈환",
                        "슬로모션 액션과 영화적인 카메라 앵글 테스트",
                        "여러 결과 중 좋은 장면을 선택해 CapCut에서 완성"
                    ],
                    videos: [
                        {
                            src: "/videos/shorts/haru-luna/haru-luna-teddy-bear-chase.mp4",
                            poster: "/images/shorts/haru-luna/haru-luna-teddy-bear-chase-poster.webp",
                            title: "곰인형을 훔친 하루, 루나의 역습",
                            caption: "위에서 설명한 실제 테스트를 거쳐 완성한 28.5초 쇼츠입니다.",
                            presentation: "portrait"
                        }
                    ]
                },
                {
                    id: "strengths",
                    title: "Protoface가 도움이 된 범위",
                    paragraphs: [
                        "말하거나 표정을 짓는 기본 콘셉트를 계속 진행할 가치가 있는지 빠르게 볼 수 있었습니다. 완성 영상 주변 장면에 많은 시간을 쓰기 전에 말 중심 형식에서 캐릭터가 설득력 있는지, 화면 거리와 분위기가 맞는지 확인할 수 있다는 점이 유용했습니다.",
                        "어필리에이트 프로그램에서 제공된 크레딧으로 초기 테스트 비용도 낮출 수 있었습니다. 다만 이 크레딧은 테스트 기회일 뿐 장기 제작이 무료라는 뜻이나 모든 계정에 같은 혜택이 제공된다는 근거로 보지 않았습니다. 크레딧과 추천 보상은 바뀔 수 있어 실제 서비스에서 다시 확인해야 합니다."
                    ],
                    bullets: [
                        "얼굴 중심 캐릭터 연기의 빠른 콘셉트 확인",
                        "전체 편집 전에 말투와 분위기 테스트",
                        "제공된 크레딧으로 초기 테스트 비용 절감",
                        "간단한 결과도 외부 연속성과 출력 검수 필요"
                    ]
                },
                {
                    id: "limits",
                    title: "주의가 필요했던 점: 정체성, 워터마크와 상업용 출력",
                    paragraphs: [
                        "한 프레임에서 얼굴을 알아볼 수 있다는 것만으로 충분하지 않았습니다. 말하고 움직이는 동안 HARU의 주둥이, 귀, 나이 인상과 표정이 유지되는지 확인했습니다. 입 움직임이 얼굴보다 강하거나 연기가 지나치게 사람처럼 보이면 기술적으로 부드러워도 HARU답지 않게 느껴질 수 있었습니다.",
                        "워터마크와 출력 조건도 제작 판단에 포함했습니다. 도구 테스트용 샘플과 고객 전달 또는 깨끗한 FourFeetz 포트폴리오는 요구 조건이 다릅니다. 시험 사용 상태를 상업 요금제로 가정하지 않고 크레딧, 워터마크 제거와 장기 지원 가능 여부를 업체에 문의했습니다."
                    ],
                    table: {
                        title: "Protoface 테스트 판단 기준",
                        headers: [
                            "확인 질문",
                            "중요한 이유",
                            "FourFeetz 대응"
                        ],
                        rows: [
                            [
                                "말하는 동안 정체성이 유지되는가?",
                                "얼굴 움직임이 캐릭터를 바꿀 수 있음",
                                "전체 사용 구간을 승인된 HARU 레퍼런스와 비교"
                            ],
                            [
                                "워터마크가 있는가?",
                                "포트폴리오와 고객 납품에 영향",
                                "제작 전 출력 등급 확인"
                            ],
                            [
                                "크레딧은 어떻게 차감되는가?",
                                "테스트 비용과 시리즈 비용이 다름",
                                "재시도까지 포함해 전체 장면 계산"
                            ],
                            [
                                "이 도구만으로 이야기를 완성할 수 있는가?",
                                "얼굴 장면은 전체 영상의 일부",
                                "주변 장면은 다른 도구와 편집으로 제작"
                            ]
                        ]
                    }
                },
                {
                    id: "workflow",
                    title: "다시 사용한다면 이렇게 진행합니다",
                    paragraphs: [
                        "승인된 기준 이미지 하나와 짧은 연기로 먼저 테스트하겠습니다. 정체성과 출력 조건을 통과한 다음 Google Flow나 Seedance에서 도입, 반응 또는 전환 장면을 만들고 CapCut에서 전체 순서와 사운드를 완성하는 방식이 적합합니다.",
                        "Protoface의 가장 적합한 역할은 모든 영상 제작을 대신하는 것이 아니라 이야기에 필요한 얼굴 중심 연기를 빠르게 확인하고 만드는 것입니다. 완성 결과가 FourFeetz의 전체 시각 세계 안에 남아 있을 때만 사용할 가치가 있습니다."
                    ],
                    steps: [
                        "현재 크레딧, 워터마크와 상업적 사용 조건을 확인합니다.",
                        "승인된 기준 이미지 하나와 짧은 연기로 테스트합니다.",
                        "전체 영상에서 얼굴, 귀, 주둥이와 감정적 성격을 검토합니다.",
                        "주변 장면을 만들기 전에 사용할 출력본을 승인합니다.",
                        "전체 편집에서 연속성, 사운드와 전달 형식을 마무리합니다."
                    ]
                }
            ],
            faqs: [
                {
                    question: "모든 반려동물 영상에 Protoface를 추천하나요?",
                    answer: "아니요. 얼굴 중심 또는 대사 중심 연기가 필요한 경우에 적합합니다. 많은 반려동물 이야기는 일반적인 이미지 투 비디오 움직임과 편집이 더 자연스럽습니다."
                },
                {
                    question: "테스트 크레딧으로 장기간 무료 제작이 가능한가요?",
                    answer: "아니요. 받은 크레딧은 초기 테스트를 위한 것이었습니다. 현재 크레딧, 추천 보상, 워터마크와 상업 이용 조건은 실제 서비스에서 확인해야 합니다."
                }
            ],
            related: [
                {
                    label: "완성 쇼츠",
                    title: "곰인형을 훔친 하루, 루나의 역습",
                    href: "/ko/shorts/haru-luna-teddy-bear-chase"
                },
                {
                    label: "관련 영문 테스트",
                    title: "MagicLight와 Seedance 실제 제작 테스트",
                    href: "/insights/magiclight-seedance-2-real-production-test"
                },
                {
                    label: "제작 공개 원칙",
                    title: "캐릭터 제작에서 비공개로 관리하는 것",
                    href: "/ko/insights/what-we-keep-private-character-production"
                }
            ]
        }
    }
};
}),
"[project]/lib/resourceDetails.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createResourceMetadata",
    ()=>createResourceMetadata,
    "getResource",
    ()=>getResource,
    "resourceDetails",
    ()=>resourceDetails
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$localization$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/localization.ts [app-rsc] (ecmascript)");
;
const resourceDetails = [
    {
        slug: "character-consistency-prompt-pack",
        title: "Character Consistency Planning Framework",
        category: "Public Framework",
        description: "A public planning outline for reviewing identity, wardrobe, proportions, and visual continuity across generated scenes.",
        image: "/images/resources/character-consistency-prompt-pack.svg",
        overview: "This web guide separates stable visual traits from scene-specific direction so creators can review continuity without copying FourFeetz character prompts or internal bibles.",
        preview: [
            "Observable identity fields",
            "Reference-view planning",
            "Expression and wardrobe checks",
            "Common identity-drift review points"
        ],
        howTo: [
            "Define only the visible traits needed for your own original character.",
            "Build one approved reference image for the intended shot scale.",
            "Keep stable visual traits separate from scene action and camera direction.",
            "Change one scene variable at a time while testing.",
            "Review face, proportions, colors, and accessories before approving a frame."
        ],
        bestPractices: [
            "Use observable visual language instead of personality adjectives.",
            "Keep accessory names and colors identical.",
            "Reuse approved references when the tool supports them.",
            "Archive approved frames as future review evidence."
        ],
        faq: [
            {
                question: "Does this work across different models?",
                answer: "The review structure is model-neutral, although reference-image controls vary by platform."
            },
            {
                question: "Does this include FourFeetz character prompts?",
                answer: "No. FourFeetz master prompts, internal character bibles, weighting logic, and current core settings remain private."
            }
        ]
    },
    {
        slug: "image-to-video-prompt-framework",
        title: "Image-to-Video Prompt Framework",
        category: "AI Video Guide",
        description: "A practical structure for directing subject motion, camera movement, environment, lighting, and continuity.",
        image: "/images/resources/image-to-video-prompt-framework.svg",
        overview: "Image-to-video prompts work best as motion direction, not as a second image description. This framework tells the model what changes, what stays fixed, and how the camera observes the action.",
        preview: [
            "Subject motion field",
            "Camera direction field",
            "Environmental motion field",
            "Continuity and negative-motion checks"
        ],
        howTo: [
            "Start from a clean, approved reference frame.",
            "Choose one subject action and one camera move.",
            "Describe timing with words such as slow, steady, or gradual.",
            "Add only environmental motion that supports the shot.",
            "State which face, outfit, and background details must remain stable."
        ],
        bestPractices: [
            "Keep clips short while testing motion.",
            "Avoid conflicting camera directions.",
            "Write physical actions in chronological order.",
            "Use the last approved frame to continue a sequence."
        ],
        faq: [
            {
                question: "Should I repeat the image description?",
                answer: "Only repeat identity details that must not change. Spend most of the prompt on motion and timing."
            },
            {
                question: "Can I request several actions?",
                answer: "One primary action per shot is more reliable and easier to edit."
            }
        ]
    },
    {
        slug: "ai-short-film-workflow",
        title: "AI Short Film Workflow",
        category: "Workflow",
        description: "A repeatable production pipeline from story and reference development to animation, sound, editing, and publishing.",
        image: "/images/resources/ai-short-film-workflow.svg",
        overview: "The workflow turns an idea into a sequence of reviewable production gates. Each stage creates an approved asset for the next, reducing expensive regeneration late in the edit.",
        preview: [
            "Story brief and emotional arc",
            "Shot list and reference board",
            "Image and motion approval gates",
            "Sound, edit, and delivery checklist"
        ],
        howTo: [
            "Write a one-sentence story promise.",
            "Break the story into six to twelve essential shots.",
            "Approve character and environment references.",
            "Generate stills before committing to motion.",
            "Edit a silent animatic, then add voice, music, and effects.",
            "Export a master before creating platform variants."
        ],
        bestPractices: [
            "Name every asset by scene and version.",
            "Review continuity between adjacent shots.",
            "Lock music after the story edit is stable.",
            "Keep a production log of prompts and model settings."
        ],
        faq: [
            {
                question: "How long should a first AI short be?",
                answer: "Thirty to ninety seconds is enough to test a complete workflow without creating an unmanageable shot count."
            },
            {
                question: "When should music be generated?",
                answer: "Sketch mood early, but finalize music after picture timing is close to locked."
            }
        ]
    },
    {
        slug: "storyboard-planning-template",
        title: "Storyboard Planning Template",
        category: "Template",
        description: "An editorial planning sheet for framing, action, camera direction, sound, transitions, and continuity.",
        image: "/images/resources/storyboard-planning-template.svg",
        overview: "The template makes every shot answer a story question before generation begins. It connects visual composition to duration, motion, audio, and the next edit point.",
        preview: [
            "Four-frame storyboard rows",
            "Shot size and lens fields",
            "Character and camera direction",
            "Sound, duration, and transition notes"
        ],
        howTo: [
            "Write the scene objective at the top.",
            "Sketch one readable action in each frame.",
            "Mark shot size and camera movement.",
            "Record continuity details that carry into the next frame.",
            "Estimate duration and identify required sound."
        ],
        bestPractices: [
            "Storyboard the edit, not every imagined moment.",
            "Alternate wide, medium, and close framing intentionally.",
            "Keep screen direction consistent.",
            "Flag difficult shots for early testing."
        ],
        faq: [
            {
                question: "Do the drawings need to look polished?",
                answer: "No. Clear staging and camera intent matter more than illustration quality."
            },
            {
                question: "Can this be used for vertical video?",
                answer: "Yes. Set the frame field to 9:16 and mark title and caption safe zones."
            }
        ]
    },
    {
        slug: "character-production-checklist",
        title: "Character Production Checklist",
        category: "Checklist",
        description: "A practical quality-control list for identity, motion, voice, music, continuity, and final delivery.",
        image: "/images/resources/character-production-checklist.svg",
        overview: "The checklist catches subtle character drift before it reaches animation or editing. It is designed for scene reviews, handoffs, and final delivery checks.",
        preview: [
            "Identity and proportion review",
            "Wardrobe and accessory continuity",
            "Motion and expression checks",
            "Voice, sound, and export review"
        ],
        howTo: [
            "Create a copy for each scene.",
            "Review the still image before animation.",
            "Repeat the review on the first and final video frames.",
            "Record failures and the corrective prompt.",
            "Complete delivery checks for every aspect ratio."
        ],
        bestPractices: [
            "Assign one person as continuity owner.",
            "Compare against the master reference at full size.",
            "Check silhouettes as well as facial details.",
            "Do not approve a shot with unresolved identity drift."
        ],
        faq: [
            {
                question: "When should the checklist be used?",
                answer: "At still approval, motion approval, edit lock, and final export."
            },
            {
                question: "Is it useful for one-person teams?",
                answer: "Yes. It provides a consistent review routine when you switch between creative and quality-control roles."
            }
        ]
    },
    {
        slug: "ai-music-prompt-starter-pack",
        title: "AI Music Direction Guide",
        category: "Public Planning Guide",
        description: "A public framework for defining scene function, emotional restraint, structure, ambience space, and rights review before testing AI-assisted music.",
        image: "/images/resources/ai-music-prompt-starter-pack.svg",
        overview: "This web guide turns a scene purpose into reviewable music direction through tempo, instrumentation, structure, dynamics, exclusions, and licensing checks. It is not a downloadable prompt pack and does not include private FourFeetz music-production assets.",
        preview: [
            "Scene function and emotional restraint",
            "Tempo and instrumentation fields",
            "Structure and ambience-space notes",
            "Rights and delivery review"
        ],
        howTo: [
            "Define what the music should do for the scene in one sentence.",
            "Choose a tempo range and a small instrument family.",
            "Describe the structural lift, resolution, and intended duration.",
            "Reserve space for dialogue, ambience, and sound effects.",
            "Review rights and export records before using a selected result."
        ],
        bestPractices: [
            "Describe scene function before genre.",
            "Keep arrangements restrained when picture and ambience carry the emotion.",
            "Test clean endings or loop points inside the edit.",
            "Keep licensing records for every exported track."
        ],
        faq: [
            {
                question: "Can generated music be used commercially?",
                answer: "Usage rights depend on the tool and subscription. Verify the current license for each exported track."
            },
            {
                question: "Does this page include FourFeetz music prompts?",
                answer: "No. It shares general direction and review fields, while private prompts, project files, and current studio settings remain protected."
            }
        ]
    },
    {
        slug: "vertical-video-reframing-guide",
        title: "16:9 to 9:16 Reframing Guide",
        category: "Social Video",
        description: "A production guide for adapting cinematic masters to Shorts, Reels, TikTok, and Naver Clip without losing the subject.",
        image: "/images/resources/vertical-video-reframing-guide.svg",
        overview: "Vertical delivery is a new composition, not a center crop. This guide combines AI reframing, scene expansion, manual keyframes, and subtitle-safe review.",
        preview: [
            "Platform export specifications",
            "Subject-safe framing overlays",
            "AI reframe and manual-edit workflow",
            "Subtitle and interface safe zones"
        ],
        howTo: [
            "Duplicate the 16:9 master timeline.",
            "Create a 1080 by 1920 sequence.",
            "Track the subject and set a deliberate vertical composition.",
            "Expand backgrounds when a crop removes story context.",
            "Review every frame with captions and platform overlays."
        ],
        bestPractices: [
            "Protect faces and eyelines.",
            "Preserve movement direction.",
            "Reposition captions shot by shot.",
            "Export from the master-quality source."
        ],
        faq: [
            {
                question: "Is automatic reframing enough?",
                answer: "It is a useful first pass, but character shots and fast movement still require manual review."
            },
            {
                question: "Should I shoot vertical separately?",
                answer: "For critical social-first scenes, a dedicated vertical composition often produces the best result."
            }
        ]
    },
    {
        slug: "production-notes-template",
        title: "FourFeetz Production Notes Worksheet",
        category: "Public Worksheet",
        description: "A browser-readable outline for recording scene goals, references, visible problems, review decisions, and final outcomes.",
        image: "/images/resources/production-notes-template.svg",
        overview: "Production notes make review decisions traceable. This public worksheet focuses on transferable documentation fields and does not contain FourFeetz prompts, internal paths, character bibles, or current core settings.",
        preview: [
            "Scene objective and public reference links",
            "Tool and model context",
            "Camera, sound, and continuity notes",
            "Visible issue, decision, and next-action fields"
        ],
        howTo: [
            "Create one record per approved shot or representative experiment.",
            "Keep private prompts and internal asset paths in your own protected system.",
            "Link only references and exported versions that are safe to share.",
            "Document what failed as clearly as what worked.",
            "Close each record with a practical review decision."
        ],
        bestPractices: [
            "Use consistent scene and version names.",
            "Record relevant model context and generation dates.",
            "Separate observations from decisions.",
            "Keep private settings with the protected production asset, not the public worksheet."
        ],
        faq: [
            {
                question: "How much detail is enough?",
                answer: "Capture enough visible context to explain the result and the review decision without exposing proprietary assets."
            },
            {
                question: "Should failed generations be logged?",
                answer: "Log representative failures when they reveal a repeatable limitation or useful correction."
            }
        ]
    }
];
function getResource(slug) {
    return resourceDetails.find((item)=>item.slug === slug);
}
function createResourceMetadata(resource) {
    const path = `/resources/${resource.slug}`;
    const title = `${resource.title} | FourFeetz Studios`;
    return {
        title: {
            absolute: title
        },
        description: resource.description,
        alternates: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$localization$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["englishLanguageAlternates"])(path, `/ko/resources/${resource.slug}`),
        openGraph: {
            type: "website",
            title,
            description: resource.description,
            url: path,
            images: [
                {
                    url: resource.image,
                    alt: `${resource.title} resource preview`
                }
            ]
        },
        twitter: {
            card: "summary_large_image",
            title,
            description: resource.description,
            images: [
                resource.image
            ]
        }
    };
}
}),
"[project]/lib/resourceExamples.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "resourceExamples",
    ()=>resourceExamples
]);
const resourceExamples = {
    "character-consistency-prompt-pack": {
        sourceSlug: "haru-pori-two-character-scene",
        worksheetSlug: "ai-video-continuity-checklist",
        en: {
            title: "Separate HARU and PORI before describing motion",
            context: "A Golden Evening Together is an 18-second vertical short. Its published production record identifies HARU by upright ears and a brown scarf, and the smaller PORI by curls and a green neckerchief. Use those observable differences to build a continuity sheet.",
            rows: [
                [
                    "Identity",
                    "HARU: cream-white Jindo puppy, upright ears, brown scarf. PORI: smaller apricot poodle, curls, green neckerchief."
                ],
                [
                    "Relationship",
                    "Keep the relative body scale and a readable gap between the silhouettes."
                ],
                [
                    "Motion review",
                    "Check that the active character does not cover the other character's face or accessory."
                ],
                [
                    "Review points",
                    "Compare both characters at the opening, during movement and in the resting finish."
                ]
            ],
            decision: "If a scarf changes character or the silhouettes merge, revise the reference or simplify the action before adjusting the color grade. Identity errors change who the viewer thinks is on screen; finishing cannot resolve that ambiguity."
        },
        ko: {
            title: "움직임을 쓰기 전에 HARU와 PORI를 구분하기",
            context: "공개된 18초 세로 쇼츠 A Golden Evening Together의 제작 기록은 HARU의 선 귀와 갈색 스카프, 더 작은 PORI의 곱슬털과 초록색 목수건을 구분합니다. 눈으로 확인할 수 있는 차이를 연속성 표의 기준으로 삼아 보세요.",
            rows: [
                [
                    "외형 기준",
                    "HARU: 크림빛 흰 진돗개, 선 귀, 갈색 스카프. PORI: 더 작은 살구색 푸들, 곱슬털, 초록색 목수건."
                ],
                [
                    "상대적인 관계",
                    "몸 크기의 차이와 두 실루엣 사이의 구분되는 여백을 유지합니다."
                ],
                [
                    "움직임 검토",
                    "행동하는 캐릭터가 다른 캐릭터의 얼굴이나 소품을 가리지 않는지 확인합니다."
                ],
                [
                    "확인 지점",
                    "시작, 움직이는 중간, 나란히 쉬는 마지막에서 두 캐릭터를 비교합니다."
                ]
            ],
            decision: "스카프가 다른 캐릭터로 옮겨가거나 실루엣이 겹쳐 구분되지 않으면 색보정보다 기준 이미지 수정이나 행동 단순화가 먼저입니다. 외형 오류는 관객이 누구를 보고 있는지 바꾸므로 마무리 편집으로 해결하기 어렵습니다."
        }
    },
    "image-to-video-prompt-framework": {
        sourceSlug: "from-first-image-to-final-short",
        worksheetSlug: "ai-video-prompt-simplification-worksheet",
        en: {
            title: "Turn a rainy-window scene into one reviewable action",
            context: "The HARU and LUNA rainy-window record describes a quiet shared moment with rain outside and room for the music. Translate that purpose into separate motion and continuity fields instead of repeating every visual detail in the reference image.",
            rows: [
                [
                    "Purpose",
                    "Keep the shared moment calm and readable at phone size."
                ],
                [
                    "Primary action",
                    "Choose a small glance or posture change; do not stack walking, turning and jumping in the same shot."
                ],
                [
                    "Camera and environment",
                    "Use a stable viewpoint and keep the rain outside the window."
                ],
                [
                    "Protected details",
                    "Preserve the two faces, relative scale, window boundary and contact between paws and floor."
                ]
            ],
            decision: "When the window changes shape or a paw loses contact, remove competing motion requests and review a new generation. Trimming can improve timing, but it cannot repair inconsistent anatomy or room geometry."
        },
        ko: {
            title: "비 오는 창가 장면을 검토 가능한 한 가지 행동으로 바꾸기",
            context: "HARU와 LUNA의 비 오는 창가 제작 기록은 창밖의 비와 음악의 여백을 살린 조용한 순간을 설명합니다. 기준 이미지의 모든 외형을 다시 나열하기보다 움직임과 유지 조건을 나누어 작성해 보세요.",
            rows: [
                [
                    "장면 목적",
                    "휴대폰 화면에서도 함께 보내는 조용한 순간이 읽히게 합니다."
                ],
                [
                    "주요 행동",
                    "작은 시선 이동이나 자세 변화 하나를 고릅니다. 걷기·회전·점프를 한 샷에 함께 넣지 않습니다."
                ],
                [
                    "카메라와 환경",
                    "시점을 안정적으로 유지하고 비는 창밖에만 남깁니다."
                ],
                [
                    "유지할 요소",
                    "두 얼굴, 상대적 크기, 창문 경계와 발이 바닥에 닿는 관계를 확인합니다."
                ]
            ],
            decision: "창문 모양이 바뀌거나 발이 바닥에서 뜨면 서로 경쟁하는 움직임 지시를 줄여 새 결과를 검토합니다. 자르기는 타이밍을 개선하지만 동물의 형태나 공간 구조 오류를 고치지는 못합니다."
        }
    },
    "ai-short-film-workflow": {
        sourceSlug: "from-first-image-to-final-short",
        worksheetSlug: "ai-video-shot-list-template",
        en: {
            title: "Use approval gates for the rainy-window short",
            context: "The published scene-planning record connects an approved reference to one-action motion tests and the final vertical edit. The useful handoff is an approved asset plus a reason to keep it, not just another generated file.",
            rows: [
                [
                    "Reference gate",
                    "Check that both characters fit the vertical frame with space for ears and paws."
                ],
                [
                    "Motion gate",
                    "Compare the opening, middle and ending with the approved reference."
                ],
                [
                    "Edit gate",
                    "Place usable ranges between neighboring shots; inspect screen direction and timing."
                ],
                [
                    "Finishing gate",
                    "Balance the music only after selecting structurally sound clips and locking the scene order."
                ]
            ],
            decision: "Return a changed face to the reference/motion stage. Return an awkward pause to the edit stage. This distinction avoids spending finishing effort on a clip that needs regeneration."
        },
        ko: {
            title: "비 오는 창가 쇼츠를 단계별 승인 기준으로 정리하기",
            context: "공개 장면 기획 기록은 승인된 기준 이미지, 한 가지 행동의 움직임 검토, 완성 세로 편집을 연결합니다. 다음 단계로 넘기는 것은 생성 파일 자체가 아니라 사용할 이유를 확인한 결과물입니다.",
            rows: [
                [
                    "기준 이미지 승인",
                    "두 캐릭터가 세로 화면에 들어오고 귀와 발 주변 여백이 있는지 확인합니다."
                ],
                [
                    "움직임 승인",
                    "시작·중간·끝을 승인된 기준 이미지와 비교합니다."
                ],
                [
                    "편집 승인",
                    "사용 가능한 구간을 앞뒤 샷 사이에 배치해 화면 방향과 타이밍을 확인합니다."
                ],
                [
                    "마무리 승인",
                    "구조적 문제가 없는 클립과 장면 순서를 확정한 뒤 음악 균형을 조정합니다."
                ]
            ],
            decision: "얼굴이 바뀌면 기준 이미지·움직임 단계로, 어색한 쉼은 편집 단계로 돌려보냅니다. 문제를 되돌릴 단계를 구분해야 재생성이 필요한 클립의 마무리에 시간을 쓰지 않습니다."
        }
    },
    "storyboard-planning-template": {
        sourceSlug: "pet-hotel-promo-video-production-notes",
        worksheetSlug: "ai-video-shot-list-template",
        en: {
            title: "Plan a pet-hotel portfolio around a customer's journey",
            context: "The FourFeetz pet-hotel portfolio record organizes its message around arrival, care, comfort and a final invitation. This is a portfolio sample, not evidence of a real hotel's facilities or services. Use the sequence below as a planning exercise.",
            rows: [
                [
                    "Arrival",
                    "Introduce the place and pet. Leave the service introduction brief so the image remains readable."
                ],
                [
                    "Care",
                    "Show one understandable interaction and connect it to one customer benefit."
                ],
                [
                    "Comfort",
                    "Use a calm pet and a coherent space; avoid introducing an unrelated room design."
                ],
                [
                    "Closing",
                    "Return to the brand and give the viewer one next step."
                ]
            ],
            decision: "Review the sequence without sound before adding copy. If the customer journey is unclear, revise the shots rather than covering the problem with captions. A real client must verify facility, staffing and care claims before publication."
        },
        ko: {
            title: "펫호텔 포트폴리오를 고객 여정으로 구성하기",
            context: "FourFeetz 펫호텔 포트폴리오 제작 기록은 도착·돌봄·편안함·마지막 안내의 흐름으로 메시지를 구성합니다. 실제 호텔의 시설이나 서비스를 입증하는 광고가 아닌 포트폴리오 샘플입니다. 아래 순서를 장면 기획 연습에 적용해 보세요.",
            rows: [
                [
                    "도착",
                    "장소와 반려동물을 소개합니다. 화면이 읽히도록 서비스 소개 문구는 짧게 둡니다."
                ],
                [
                    "돌봄",
                    "이해할 수 있는 상호작용 하나를 보여주고 고객 이점 하나에 연결합니다."
                ],
                [
                    "편안함",
                    "차분한 반려동물과 일관된 공간을 보여줍니다. 관계없는 새 객실 디자인은 피합니다."
                ],
                [
                    "마무리",
                    "브랜드로 돌아와 관객의 다음 행동 하나를 안내합니다."
                ]
            ],
            decision: "문구를 넣기 전에 무음으로 순서를 확인합니다. 고객 여정이 이해되지 않으면 자막으로 덮기보다 샷 구성을 바꿉니다. 실제 고객용 영상에서는 시설·상주 관리·돌봄에 관한 표현을 업체가 확인한 뒤 공개해야 합니다."
        }
    },
    "production-notes-template": {
        sourceSlug: "haru-pori-two-character-scene",
        worksheetSlug: "ai-video-error-review-sheet",
        en: {
            title: "Separate visible evidence from an unrecorded failure",
            context: "The HARU/PORI production record explicitly says that rejected clips and a generation log are unavailable. A useful note can still document the published work, as long as it does not turn a possible risk into a claimed failed take.",
            rows: [
                [
                    "Evidence",
                    "An 18-second 9:16 published short with a meeting, garden movement and a resting finish."
                ],
                [
                    "Observation",
                    "Upright ears and a brown scarf distinguish HARU from the smaller curly PORI with a green neckerchief."
                ],
                [
                    "Review question",
                    "Can a viewer distinguish both characters while they move? Record the frame or moment that supports the answer."
                ],
                [
                    "Unknown",
                    "Do not fill in generation count, cost, rejected takes or exact private prompts without records."
                ]
            ],
            decision: "Write 'check for silhouette overlap' as a review instruction unless you have a frame showing overlap. Reserve 'this take failed' for a saved result that actually demonstrates the failure. This makes the note useful without overstating what was tested."
        },
        ko: {
            title: "눈에 보이는 근거와 기록되지 않은 실패를 구분하기",
            context: "HARU/PORI 제작 기록은 탈락 클립과 생성 로그가 남아 있지 않다고 명시합니다. 공개된 작품만으로도 유용한 기록을 만들 수 있지만 가능한 위험을 실제 실패 경험으로 바꾸어 쓰면 안 됩니다.",
            rows: [
                [
                    "확인 가능한 근거",
                    "만남, 정원의 움직임, 나란히 쉬는 마무리가 있는 18초·9:16 공개 쇼츠."
                ],
                [
                    "관찰",
                    "선 귀와 갈색 스카프의 HARU, 더 작고 곱슬털과 초록색 목수건을 가진 PORI가 구분됩니다."
                ],
                [
                    "검토 질문",
                    "움직이는 동안에도 두 캐릭터가 구분되는가? 답을 뒷받침하는 프레임이나 장면을 기록합니다."
                ],
                [
                    "확인되지 않은 항목",
                    "생성 횟수, 비용, 탈락 결과와 정확한 비공개 프롬프트는 기록 없이 채우지 않습니다."
                ]
            ],
            decision: "겹침을 보여주는 프레임이 없다면 ‘실루엣 겹침을 확인한다’는 검토 지침으로 씁니다. ‘이 결과는 실패했다’는 표현은 저장된 결과가 실제 문제를 보여줄 때 사용합니다. 검증 범위를 과장하지 않아야 기록을 다시 활용할 수 있습니다."
        }
    }
};
}),
"[project]/lib/searchFocusedInsights.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createSearchFocusedInsightMetadata",
    ()=>createSearchFocusedInsightMetadata,
    "getSearchFocusedInsight",
    ()=>getSearchFocusedInsight,
    "isSearchFocusedInsightSlug",
    ()=>isSearchFocusedInsightSlug,
    "searchFocusedInsightSlugs",
    ()=>searchFocusedInsightSlugs,
    "searchFocusedInsights",
    ()=>searchFocusedInsights
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$localization$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/localization.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$aiVideoFailureInsight$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/aiVideoFailureInsight.ts [app-rsc] (ecmascript)");
;
;
const searchFocusedInsightSlugs = [
    "ai-pet-video-from-one-photo",
    "pet-grooming-salon-promo-video-guide",
    "ai-pet-video-production-cost-guide",
    "why-ai-video-production-fails"
];
const dates = {
    published: "2026-09-14",
    updated: "2026-09-14"
};
const searchFocusedInsights = {
    "why-ai-video-production-fails": __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$aiVideoFailureInsight$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["aiVideoFailureInsight"],
    "ai-pet-video-from-one-photo": {
        en: {
            ...dates,
            slug: "ai-pet-video-from-one-photo",
            eyebrow: "FourFeetz Practical Guide",
            title: "How to Make an AI Pet Video From One Photo",
            shortTitle: "AI Pet Video From One Photo",
            description: "A practical beginner guide to turning one pet photo into a short AI video while protecting identity, anatomy, framing and editability.",
            hero: "/images/insights-hero-v2.png",
            heroAlt: "FourFeetz AI video production workspace for a pet character project",
            readTime: "7 min read",
            verdict: "One strong reference photo can be enough for a short test, but the result improves when the first shot is simple, the pet stays readable and each generation asks for one clear action.",
            category: "Production Guide",
            tags: [
                "AI Pet Video",
                "Image to Video",
                "Beginner Guide",
                "Pet Content"
            ],
            keywords: [
                "AI pet video from photo",
                "make pet video with AI",
                "image to video pet",
                "AI dog video"
            ],
            tools: [
                "AI Image-to-Video",
                "CapCut"
            ],
            characters: [
                "Pet"
            ],
            sections: [
                {
                    id: "photo",
                    title: "Start With a Photo That Gives the Model Enough Information",
                    paragraphs: [
                        "A single photo works best when the face, ears, body outline and paws are easy to read. Strong backlight, heavy blur, cropped limbs or accessories covering the face make the next frame harder to predict.",
                        "For a first test, use a neutral pose and a camera distance that leaves some space around the animal. The goal is not to reveal every possible angle in one image; it is to give the video model a stable visual starting point."
                    ],
                    bullets: [
                        "Choose a sharp image with a readable face.",
                        "Avoid cropping paws or ears when possible.",
                        "Keep the background simpler than the subject.",
                        "Use a pose that can naturally lead into a small movement."
                    ]
                },
                {
                    id: "motion",
                    title: "Ask for One Action, Not a Full Story",
                    paragraphs: [
                        "Short AI clips become less stable when the pet must walk, turn, jump, look back and interact with an object in the same generation. A better first test is one visible action such as taking two steps, looking toward the camera or lying down.",
                        "Small secondary motion such as breathing and blinking can make the shot feel alive without competing with the main action. This also gives the final frame a cleaner shape for editing or continuation."
                    ],
                    bullets: [
                        "One primary action per generation.",
                        "Keep camera movement restrained during identity-sensitive shots.",
                        "Review the full body, not only the face."
                    ]
                },
                {
                    id: "review",
                    title: "Review Identity Before Adding Music and Captions",
                    paragraphs: [
                        "A clip can feel impressive at normal speed while the muzzle, ear shape or paws change for several frames. Review the opening, middle and ending separately. If the pet becomes a different age or body type, replace the failing shot instead of hiding it with text or effects.",
                        "Once the visual pass is stable, trim the usable range and add sound, captions or transitions in the editor. This order prevents finishing work from being wasted on a structurally broken clip."
                    ],
                    table: {
                        title: "Simple review order",
                        headers: [
                            "Check",
                            "Question",
                            "If it fails"
                        ],
                        rows: [
                            [
                                "Face",
                                "Does the pet still look like the same animal?",
                                "Regenerate the shot"
                            ],
                            [
                                "Body",
                                "Are paws and proportions believable?",
                                "Shorten or replace"
                            ],
                            [
                                "Action",
                                "Is one clear action readable?",
                                "Simplify the next generation"
                            ],
                            [
                                "Edit",
                                "Is there a clean start and end?",
                                "Trim before adding effects"
                            ]
                        ]
                    }
                },
                {
                    id: "takeaway",
                    title: "Practical Takeaway",
                    paragraphs: [
                        "For a first AI pet video, a simple believable five-to-eight-second shot is more useful than a complicated scene that breaks identity. Build confidence with one stable action, then add a second shot only when the first one is clean.",
                        "FourFeetz keeps its private character prompts and internal production system confidential, so this guide focuses on general production decisions that can be applied without exposing proprietary character assets."
                    ]
                }
            ],
            faqs: [
                {
                    question: "Can one pet photo really be enough?",
                    answer: "Yes for a short test, especially when the image clearly shows the pet. More reference coverage can help with complex angles and longer sequences."
                },
                {
                    question: "Should I start with a long prompt?",
                    answer: "Not necessarily. A short, clear action and stable composition are usually more useful than a long list of instructions for a first generation."
                }
            ],
            related: [
                {
                    label: "Related Guide",
                    title: "Create AI Shorts in 9:16 From the Start",
                    href: "/insights/create-ai-shorts-9-16-from-start"
                },
                {
                    label: "Service",
                    title: "FourFeetz Video Services",
                    href: "/services"
                }
            ]
        },
        ko: {
            ...dates,
            slug: "ai-pet-video-from-one-photo",
            eyebrow: "FourFeetz 실전 가이드",
            title: "반려동물 사진 한 장으로 AI 영상 만드는 방법",
            shortTitle: "사진 한 장으로 AI 반려동물 영상 만들기",
            description: "반려동물 사진 한 장을 짧은 AI 영상으로 만들 때 얼굴, 신체, 구도와 편집 가능성을 안정적으로 유지하는 실전 입문 가이드입니다.",
            hero: "/images/insights-hero-v2.png",
            heroAlt: "반려동물 캐릭터 영상을 제작하는 FourFeetz AI 영상 작업 화면",
            readTime: "약 7분",
            verdict: "선명한 기준 사진 한 장으로도 짧은 테스트는 가능합니다. 다만 첫 장면을 단순하게 구성하고 반려동물의 특징이 잘 보이게 유지하며 한 번의 생성에는 하나의 행동만 맡기는 것이 중요합니다.",
            category: "제작 가이드",
            tags: [
                "AI 반려동물 영상",
                "이미지 투 비디오",
                "초보 가이드",
                "반려동물 콘텐츠"
            ],
            keywords: [
                "반려동물 사진 AI 영상",
                "강아지 사진 영상 만들기",
                "AI 반려동물 영상 만들기",
                "사진 한 장 영상"
            ],
            tools: [
                "AI 이미지 투 비디오",
                "CapCut"
            ],
            characters: [
                "반려동물"
            ],
            sections: [
                {
                    id: "photo",
                    title: "모델이 읽기 쉬운 사진에서 시작합니다",
                    paragraphs: [
                        "얼굴, 귀, 몸의 윤곽과 발이 잘 보이는 사진이 좋습니다. 역광이 강하거나 흔들렸거나 팔다리가 많이 잘린 사진, 얼굴을 가리는 장식이 많은 사진은 다음 프레임을 안정적으로 만드는 데 불리합니다.",
                        "첫 테스트는 반려동물 주변에 약간의 여백이 있고 자세가 자연스러운 사진이 좋습니다. 한 장에서 모든 각도를 보여주는 것이 목적이 아니라 영상이 시작할 수 있는 안정적인 기준을 만드는 것이 목적입니다."
                    ],
                    bullets: [
                        "얼굴이 선명한 사진을 선택합니다.",
                        "가능하면 귀와 발이 잘리지 않게 합니다.",
                        "배경은 주인공보다 단순하게 유지합니다.",
                        "작은 움직임으로 이어지기 쉬운 자세를 선택합니다."
                    ]
                },
                {
                    id: "motion",
                    title: "한 장면에는 하나의 행동만 요청합니다",
                    paragraphs: [
                        "걷기, 뒤돌기, 점프, 소품 잡기와 카메라 이동을 한 번에 넣으면 짧은 영상에서 신체와 얼굴이 불안정해지기 쉽습니다. 첫 테스트는 두세 걸음 걷기, 카메라 바라보기, 편하게 눕기처럼 눈으로 확인할 수 있는 행동 하나가 좋습니다.",
                        "호흡이나 눈 깜빡임 같은 작은 움직임은 주된 행동을 방해하지 않으면서 자연스러움을 더할 수 있습니다. 마지막 프레임도 정리되어 다음 장면이나 편집으로 이어가기 쉬워집니다."
                    ],
                    bullets: [
                        "생성 한 번에 주요 행동 하나만 넣습니다.",
                        "정체성이 중요한 장면에서는 카메라 움직임을 과하게 하지 않습니다.",
                        "얼굴뿐 아니라 몸 전체를 확인합니다."
                    ]
                },
                {
                    id: "review",
                    title: "음악과 자막보다 먼저 얼굴과 신체를 검수합니다",
                    paragraphs: [
                        "정상 속도로 볼 때는 좋아 보여도 몇 프레임 동안 주둥이, 귀나 발 모양이 달라질 수 있습니다. 시작, 중간과 끝을 따로 확인하고 다른 나이 또는 다른 체형으로 보이면 자막이나 효과로 가리지 말고 해당 장면을 다시 만드는 편이 낫습니다.",
                        "영상 자체가 안정된 뒤 사용할 구간을 잘라내고 음악, 자막과 전환을 추가합니다. 이렇게 하면 구조적으로 실패한 장면에 후반 작업 시간을 낭비하지 않습니다."
                    ],
                    table: {
                        title: "간단한 검수 순서",
                        headers: [
                            "항목",
                            "확인 질문",
                            "문제가 있으면"
                        ],
                        rows: [
                            [
                                "얼굴",
                                "같은 반려동물로 보이는가?",
                                "장면 재생성"
                            ],
                            [
                                "신체",
                                "발과 체형이 자연스러운가?",
                                "구간 축소 또는 교체"
                            ],
                            [
                                "행동",
                                "하나의 행동이 분명한가?",
                                "다음 생성에서 단순화"
                            ],
                            [
                                "편집",
                                "시작과 끝이 깨끗한가?",
                                "효과 전에 먼저 자르기"
                            ]
                        ]
                    }
                },
                {
                    id: "takeaway",
                    title: "실전 핵심 정리",
                    paragraphs: [
                        "첫 AI 반려동물 영상에서는 복잡하지만 불안정한 장면보다 5~8초의 단순하고 자연스러운 장면이 더 가치 있습니다. 한 장면이 안정된 뒤 두 번째 장면을 추가하는 방식이 효율적입니다.",
                        "FourFeetz의 캐릭터 마스터 프롬프트와 내부 제작 방식은 공개하지 않기 때문에 이 글은 독점 자산을 노출하지 않고 적용할 수 있는 일반적인 제작 판단 기준만 설명합니다."
                    ]
                }
            ],
            faqs: [
                {
                    question: "반려동물 사진 한 장만 있어도 가능한가요?",
                    answer: "짧은 테스트라면 가능합니다. 얼굴과 몸이 잘 보이는 사진일수록 유리하며 복잡한 각도와 긴 영상에서는 추가 기준 이미지가 도움이 됩니다."
                },
                {
                    question: "처음부터 긴 프롬프트를 써야 하나요?",
                    answer: "그럴 필요는 없습니다. 첫 생성에서는 긴 설명보다 행동 하나와 안정적인 구도를 분명히 정하는 편이 더 유용합니다."
                }
            ],
            related: [
                {
                    label: "관련 가이드",
                    title: "처음부터 9:16 AI 쇼츠 만들기",
                    href: "/ko/insights/create-ai-shorts-9-16-from-start"
                },
                {
                    label: "제작 서비스",
                    title: "FourFeetz 영상 제작 서비스",
                    href: "/ko/services"
                }
            ]
        }
    },
    "pet-grooming-salon-promo-video-guide": {
        en: {
            ...dates,
            slug: "pet-grooming-salon-promo-video-guide",
            eyebrow: "FourFeetz Business Guide",
            title: "How to Plan a Pet Grooming Salon Promo Video",
            shortTitle: "Pet Grooming Salon Promo Video",
            description: "A practical structure for a short pet grooming salon promo: first impression, care, transformation, trust and one clear call to action.",
            hero: "/images/studio-hero-v2.png",
            heroAlt: "FourFeetz studio visual used for pet business promotional video planning",
            readTime: "7 min read",
            verdict: "A short grooming promo works better when it shows the customer journey and trust signals instead of trying to display every service at once.",
            category: "Business Guide",
            tags: [
                "Pet Grooming",
                "Promo Video",
                "Shorts",
                "Marketing"
            ],
            keywords: [
                "pet grooming promo video",
                "dog grooming marketing video",
                "pet salon reels",
                "AI pet business video"
            ],
            tools: [
                "AI Video",
                "CapCut"
            ],
            characters: [
                "Pet Customer"
            ],
            sections: [
                {
                    id: "goal",
                    title: "Start With the Customer Decision",
                    paragraphs: [
                        "A grooming customer wants to know whether the salon feels clean, careful and trustworthy. A useful short therefore needs to communicate more than a beautiful interior. It should show arrival, gentle handling, one recognizable grooming moment and a calm finished result.",
                        "This gives the video a beginning and an end. It also makes the service understandable with sound off, which matters on Shorts and Reels."
                    ],
                    bullets: [
                        "Open with the pet or salon identity quickly.",
                        "Show one believable care interaction.",
                        "Use the finished look as the visual payoff.",
                        "End with one booking or inquiry action."
                    ]
                },
                {
                    id: "claims",
                    title: "Use Only Claims the Real Business Can Confirm",
                    paragraphs: [
                        "AI visuals can accidentally imply facilities, staff numbers or services that do not exist. Before publishing, every visible feature and written claim should be matched to the real salon. A portfolio sample should be labelled as a sample rather than presented as evidence about an actual operator.",
                        "Trust is stronger when the video is specific and accurate. Avoid phrases such as best, safest or 24-hour care unless the business can substantiate them."
                    ]
                },
                {
                    id: "structure",
                    title: "A Simple 20-to-30-Second Structure",
                    paragraphs: [
                        "A short vertical promo does not need many scenes. Four clear beats are usually enough: arrival, care, result and action. Keep each shot focused so the viewer can understand the service before the next cut."
                    ],
                    table: {
                        title: "Suggested short-form structure",
                        headers: [
                            "Beat",
                            "Visual",
                            "Purpose"
                        ],
                        rows: [
                            [
                                "0–5s",
                                "Pet arrives / salon identity",
                                "Category recognition"
                            ],
                            [
                                "5–15s",
                                "Gentle grooming interaction",
                                "Care and trust"
                            ],
                            [
                                "15–23s",
                                "Finished pet",
                                "Transformation payoff"
                            ],
                            [
                                "23–30s",
                                "Brand and CTA",
                                "Booking or inquiry"
                            ]
                        ]
                    }
                },
                {
                    id: "takeaway",
                    title: "Practical Takeaway",
                    paragraphs: [
                        "The video should answer one question: why would a pet owner feel comfortable contacting this salon? A clear customer journey, restrained copy and believable care moments usually do more work than a long service list."
                    ]
                }
            ],
            faqs: [
                {
                    question: "How long should a grooming salon promo be?",
                    answer: "For Shorts or Reels, 20 to 30 seconds is enough for a focused first version. Longer videos can be used when the business needs staff introductions, facility details or testimonials."
                },
                {
                    question: "Should every service be shown?",
                    answer: "No. A first promo is usually clearer when it highlights a few strong, verifiable benefits and points viewers to the booking page for the full menu."
                }
            ],
            related: [
                {
                    label: "Service",
                    title: "Pet Grooming & Hotel Video",
                    href: "/ko/services/grooming-hotel"
                },
                {
                    label: "Production Notes",
                    title: "What We Learned Making a Pet Hotel Promo",
                    href: "/insights/pet-hotel-promo-video-production-notes"
                }
            ]
        },
        ko: {
            ...dates,
            slug: "pet-grooming-salon-promo-video-guide",
            eyebrow: "FourFeetz 업체 가이드",
            title: "애견미용실 홍보영상 만드는 방법",
            shortTitle: "애견미용실 홍보영상 제작 가이드",
            description: "첫인상, 돌봄, 전후 변화, 신뢰와 하나의 문의 행동으로 구성하는 짧은 애견미용실 홍보영상 실전 가이드입니다.",
            hero: "/images/studio-hero-v2.png",
            heroAlt: "반려동물 업체 홍보영상 기획에 사용하는 FourFeetz 스튜디오 이미지",
            readTime: "약 7분",
            verdict: "짧은 애견미용실 홍보영상은 모든 서비스를 한꺼번에 보여주는 것보다 고객이 느끼는 도착, 돌봄, 변화와 신뢰의 흐름을 보여줄 때 더 명확합니다.",
            category: "업체 가이드",
            tags: [
                "애견미용실",
                "홍보영상",
                "쇼츠",
                "마케팅"
            ],
            keywords: [
                "애견미용실 홍보영상",
                "애견미용실 릴스",
                "반려동물 업체 영상",
                "애견미용 마케팅"
            ],
            tools: [
                "AI 영상",
                "CapCut"
            ],
            characters: [
                "반려동물 고객"
            ],
            sections: [
                {
                    id: "goal",
                    title: "고객의 선택 기준에서 시작합니다",
                    paragraphs: [
                        "애견미용실을 찾는 고객은 공간이 깨끗한지, 반려동물을 세심하게 다루는지, 믿고 맡길 수 있는지를 보고 싶어 합니다. 그래서 짧은 홍보영상은 예쁜 인테리어만 보여주는 것보다 도착, 부드러운 돌봄, 한 가지 미용 장면과 편안한 완성 모습을 연결하는 편이 좋습니다.",
                        "이렇게 하면 영상에 시작과 끝이 생기고 소리를 끈 상태에서도 서비스 내용을 이해하기 쉽습니다."
                    ],
                    bullets: [
                        "초반에 반려동물 또는 업체 정체성을 빠르게 보여줍니다.",
                        "믿을 수 있는 돌봄 장면 하나를 보여줍니다.",
                        "완성된 모습을 시각적 보상으로 사용합니다.",
                        "마지막에는 예약 또는 문의 행동 하나만 안내합니다."
                    ]
                },
                {
                    id: "claims",
                    title: "실제 업체가 확인할 수 있는 내용만 사용합니다",
                    paragraphs: [
                        "AI 영상은 실제로 없는 시설, 직원 수나 서비스를 있는 것처럼 보이게 만들 수 있습니다. 공개 전에는 화면에 보이는 공간과 문구를 실제 매장과 맞춰야 합니다. 포트폴리오 샘플이라면 실제 업체의 증거처럼 보이지 않도록 샘플임을 분명히 적는 것이 안전합니다.",
                        "최고, 가장 안전한, 24시간 관리 같은 표현은 실제로 확인할 근거가 있을 때만 사용해야 합니다. 정확한 정보가 오히려 신뢰에 더 도움이 됩니다."
                    ]
                },
                {
                    id: "structure",
                    title: "20~30초 홍보영상의 간단한 구성",
                    paragraphs: [
                        "세로형 홍보영상에 많은 장면이 필요하지는 않습니다. 도착, 돌봄, 결과와 행동 유도의 네 구간만으로도 첫 버전을 만들 수 있습니다. 한 장면의 목적을 하나로 제한해야 다음 컷으로 넘어가기 전에 서비스가 이해됩니다."
                    ],
                    table: {
                        title: "추천 쇼츠 구성",
                        headers: [
                            "구간",
                            "화면",
                            "목적"
                        ],
                        rows: [
                            [
                                "0~5초",
                                "반려동물 도착 / 업체 소개",
                                "업종 인식"
                            ],
                            [
                                "5~15초",
                                "부드러운 미용 상호작용",
                                "돌봄과 신뢰"
                            ],
                            [
                                "15~23초",
                                "완성된 모습",
                                "변화의 보상"
                            ],
                            [
                                "23~30초",
                                "브랜드와 CTA",
                                "예약 또는 문의"
                            ]
                        ]
                    }
                },
                {
                    id: "takeaway",
                    title: "실전 핵심 정리",
                    paragraphs: [
                        "영상은 한 가지 질문에 답해야 합니다. 고객이 왜 이 미용실에 문의해도 괜찮다고 느낄까요? 분명한 고객 여정, 짧은 문구와 믿을 수 있는 돌봄 장면이 긴 서비스 목록보다 더 효과적일 수 있습니다."
                    ]
                }
            ],
            faqs: [
                {
                    question: "애견미용실 홍보영상은 몇 초가 좋은가요?",
                    answer: "쇼츠나 릴스용 첫 버전은 20~30초면 충분합니다. 직원 소개, 시설과 후기까지 보여줘야 한다면 더 긴 영상을 별도로 만들 수 있습니다."
                },
                {
                    question: "모든 서비스를 영상에 넣어야 하나요?",
                    answer: "아닙니다. 첫 홍보영상은 확인 가능한 강점 몇 가지에 집중하고 전체 서비스는 예약 페이지나 상세 안내로 연결하는 편이 더 명확합니다."
                }
            ],
            related: [
                {
                    label: "제작 서비스",
                    title: "애견미용실·호텔 영상",
                    href: "/ko/services/grooming-hotel"
                },
                {
                    label: "제작 기록",
                    title: "펫호텔 홍보영상 제작 경험",
                    href: "/ko/insights/pet-hotel-promo-video-production-notes"
                }
            ]
        }
    },
    "ai-pet-video-production-cost-guide": {
        en: {
            ...dates,
            slug: "ai-pet-video-production-cost-guide",
            eyebrow: "FourFeetz Pricing Guide",
            title: "How Much Does an AI Pet Video Cost?",
            shortTitle: "AI Pet Video Production Cost",
            description: "A practical guide to what affects AI pet video production cost: length, scene count, character consistency, retries, captions, audio and delivery format.",
            hero: "/images/studio-hero-v2.png",
            heroAlt: "FourFeetz production studio visual for AI pet video pricing",
            readTime: "7 min read",
            verdict: "AI does not make production cost equal to generation cost. The real budget depends on how many shots must survive review, how much continuity is required and what the final delivery includes.",
            category: "Pricing Guide",
            tags: [
                "AI Video Cost",
                "Pet Video",
                "Production",
                "Pricing"
            ],
            keywords: [
                "AI pet video cost",
                "AI video production price",
                "pet video price",
                "AI short video cost"
            ],
            tools: [
                "AI Video",
                "Editing"
            ],
            characters: [
                "Pet"
            ],
            sections: [
                {
                    id: "cost",
                    title: "Generation Cost Is Only One Part of the Budget",
                    paragraphs: [
                        "A usable AI video is normally selected from several generations. The production cost therefore includes planning, reference preparation, retries, selection, editing, captions, audio and final export—not only the price of pressing generate once.",
                        "A five-second clip with one pet and a locked camera can be inexpensive to test. A 30-second branded short with several locations, multiple animals and strict identity continuity requires more attempts and review."
                    ]
                },
                {
                    id: "drivers",
                    title: "The Main Cost Drivers",
                    paragraphs: [
                        "The biggest variables are usually scene count, number of characters, movement complexity and how strict the continuity requirement is. Dialogue, lip movement, product interaction, custom sound and multiple aspect ratios can add more production work."
                    ],
                    bullets: [
                        "Number and length of scenes",
                        "One pet versus multiple characters",
                        "Simple motion versus complex interaction",
                        "Strict character and background continuity",
                        "Voice, music, captions and sound design",
                        "9:16, 16:9 or multiple delivery formats",
                        "Number of revisions and alternate cuts"
                    ]
                },
                {
                    id: "estimate",
                    title: "Ask for a Scope Before Asking for a Price",
                    paragraphs: [
                        "A useful quote should define the final duration, number of scenes, reference material, delivery format and revision range. Without those details, a low headline price may exclude the work needed to reach a publishable result.",
                        "For business use, also confirm whether the quote includes commercial delivery, clean exports, source files and changes after the first draft."
                    ],
                    table: {
                        title: "Questions to define the quote",
                        headers: [
                            "Question",
                            "Why it matters"
                        ],
                        rows: [
                            [
                                "How long is the final video?",
                                "Sets the amount of usable footage needed"
                            ],
                            [
                                "How many scenes?",
                                "More scenes usually mean more generation and continuity checks"
                            ],
                            [
                                "How many characters?",
                                "Two-character interaction is harder than one-character motion"
                            ],
                            [
                                "What deliverables?",
                                "Aspect ratios, captions and source files affect editing"
                            ],
                            [
                                "How many revisions?",
                                "Defines the expected rework range"
                            ]
                        ]
                    }
                },
                {
                    id: "takeaway",
                    title: "Practical Takeaway",
                    paragraphs: [
                        "Compare quotes by scope, not only by seconds. A realistic quote explains what must be produced and reviewed to deliver the final result. This is especially important for pet and character videos where identity drift can make apparently successful generations unusable."
                    ]
                }
            ],
            faqs: [
                {
                    question: "Is AI video always cheaper than traditional video?",
                    answer: "Not always. It can reduce some production requirements, but complex continuity, repeated generations and editing can still require substantial work."
                },
                {
                    question: "Why can two 30-second AI videos have very different prices?",
                    answer: "One may use a single simple scene while the other requires many locations, characters, revisions, dialogue and strict identity consistency."
                }
            ],
            related: [
                {
                    label: "Service",
                    title: "FourFeetz Video Services",
                    href: "/services"
                },
                {
                    label: "Related Guide",
                    title: "Common AI Video Generation Failures",
                    href: "/insights/common-ai-video-generation-failures"
                }
            ]
        },
        ko: {
            ...dates,
            slug: "ai-pet-video-production-cost-guide",
            eyebrow: "FourFeetz 비용 가이드",
            title: "AI 반려동물 영상 제작 비용은 어떻게 결정될까?",
            shortTitle: "AI 반려동물 영상 제작 비용",
            description: "영상 길이, 장면 수, 캐릭터 일관성, 재생성, 자막, 오디오와 납품 형식에 따라 AI 반려동물 영상 제작 비용이 달라지는 이유를 설명합니다.",
            hero: "/images/studio-hero-v2.png",
            heroAlt: "AI 반려동물 영상 제작 비용을 설명하는 FourFeetz 스튜디오 이미지",
            readTime: "약 7분",
            verdict: "AI 영상 제작 비용은 생성 버튼 한 번의 비용과 같지 않습니다. 실제 예산은 최종 검수를 통과해야 하는 장면 수, 연속성 난이도와 납품 범위에 따라 달라집니다.",
            category: "비용 가이드",
            tags: [
                "AI 영상 제작비",
                "반려동물 영상",
                "영상 제작",
                "가격"
            ],
            keywords: [
                "AI 반려동물 영상 제작 비용",
                "AI 영상 제작 가격",
                "반려동물 영상 비용",
                "쇼츠 제작 비용"
            ],
            tools: [
                "AI 영상",
                "편집"
            ],
            characters: [
                "반려동물"
            ],
            sections: [
                {
                    id: "cost",
                    title: "생성 비용은 전체 제작비의 일부입니다",
                    paragraphs: [
                        "실제로 사용할 AI 영상은 여러 번의 생성 결과 중에서 선택되는 경우가 많습니다. 그래서 제작비에는 기획, 기준 이미지 준비, 재생성, 결과 선택, 편집, 자막, 오디오와 최종 출력까지 포함됩니다. 생성 버튼 한 번의 비용만으로 완성 영상을 계산하기 어렵습니다.",
                        "반려동물 한 마리가 고정된 카메라에서 5초 정도 움직이는 테스트는 비교적 단순합니다. 여러 장소와 두 마리 이상의 동물, 브랜드 일관성을 요구하는 30초 영상은 시도와 검수가 더 많이 필요합니다."
                    ]
                },
                {
                    id: "drivers",
                    title: "제작비를 크게 바꾸는 요소",
                    paragraphs: [
                        "주요 변수는 장면 수, 캐릭터 수, 움직임의 복잡성, 그리고 얼마나 엄격하게 연속성을 유지해야 하는지입니다. 대사, 입 모양, 제품과의 상호작용, 맞춤 사운드와 여러 화면 비율 납품도 작업량을 늘릴 수 있습니다."
                    ],
                    bullets: [
                        "장면 수와 각 장면의 길이",
                        "한 마리 또는 여러 캐릭터",
                        "단순 움직임 또는 복잡한 상호작용",
                        "캐릭터와 배경 일관성 수준",
                        "음성, 음악, 자막과 사운드 디자인",
                        "9:16, 16:9 또는 복수 형식 납품",
                        "수정 횟수와 대체 버전 수"
                    ]
                },
                {
                    id: "estimate",
                    title: "가격보다 먼저 작업 범위를 정합니다",
                    paragraphs: [
                        "견적을 비교하려면 최종 길이, 장면 수, 기준 자료, 납품 형식과 수정 범위를 먼저 정해야 합니다. 이런 내용 없이 제시된 낮은 가격은 공개 가능한 완성본을 만들기 위한 작업이 빠져 있을 수 있습니다.",
                        "업체용 영상이라면 상업적 사용 납품, 워터마크 없는 출력, 원본 파일과 1차 시안 이후 수정이 포함되는지도 확인하는 편이 좋습니다."
                    ],
                    table: {
                        title: "견적 전에 확인할 질문",
                        headers: [
                            "질문",
                            "중요한 이유"
                        ],
                        rows: [
                            [
                                "최종 영상은 몇 초인가?",
                                "필요한 사용 가능 영상량을 결정"
                            ],
                            [
                                "장면은 몇 개인가?",
                                "장면이 많을수록 생성과 연속성 검수가 증가"
                            ],
                            [
                                "캐릭터는 몇 개인가?",
                                "두 캐릭터 상호작용은 한 캐릭터보다 어려움"
                            ],
                            [
                                "납품 형식은 무엇인가?",
                                "화면 비율, 자막과 원본 파일이 편집량에 영향"
                            ],
                            [
                                "수정은 몇 회인가?",
                                "예상되는 재작업 범위를 정의"
                            ]
                        ]
                    }
                },
                {
                    id: "takeaway",
                    title: "실전 핵심 정리",
                    paragraphs: [
                        "견적은 초당 가격만으로 비교하기보다 작업 범위로 비교해야 합니다. 좋은 견적은 최종 결과를 만들기 위해 무엇을 제작하고 검수하는지 설명합니다. 특히 반려동물·캐릭터 영상은 얼굴이나 체형이 달라지면 보기 좋은 생성 결과도 사용할 수 없기 때문에 검수 비용이 중요합니다."
                    ]
                }
            ],
            faqs: [
                {
                    question: "AI 영상은 항상 일반 촬영보다 저렴한가요?",
                    answer: "항상 그렇지는 않습니다. 촬영에 필요한 일부 요소를 줄일 수 있지만 복잡한 연속성, 반복 생성과 편집이 필요하면 작업량이 커질 수 있습니다."
                },
                {
                    question: "같은 30초 AI 영상인데 가격 차이가 큰 이유는 무엇인가요?",
                    answer: "한 영상은 단순한 한 장면일 수 있고 다른 영상은 여러 장소, 캐릭터, 수정, 대사와 엄격한 정체성 유지가 필요할 수 있기 때문입니다."
                }
            ],
            related: [
                {
                    label: "제작 서비스",
                    title: "FourFeetz 영상 제작 서비스",
                    href: "/ko/services"
                },
                {
                    label: "관련 가이드",
                    title: "AI 영상 생성 실패 사례",
                    href: "/ko/insights/common-ai-video-generation-failures"
                }
            ]
        }
    }
};
function isSearchFocusedInsightSlug(slug) {
    return searchFocusedInsightSlugs.includes(slug);
}
function getSearchFocusedInsight(slug, language) {
    return searchFocusedInsights[slug][language];
}
function createSearchFocusedInsightMetadata(slug, language) {
    const article = searchFocusedInsights[slug][language];
    const englishPath = `/insights/${slug}`;
    const koreanPath = `/ko/insights/${slug}`;
    const path = language === "ko" ? koreanPath : englishPath;
    const title = `${article.seoTitle ?? article.title} | FourFeetz`;
    return {
        title: {
            absolute: title
        },
        description: article.description,
        keywords: article.keywords,
        alternates: language === "ko" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$localization$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["languageAlternates"])(englishPath, koreanPath) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$localization$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["englishLanguageAlternates"])(englishPath, koreanPath),
        openGraph: {
            type: "article",
            siteName: "FourFeetz Studios",
            title,
            description: article.description,
            url: path,
            locale: language === "ko" ? "ko_KR" : "en_US",
            alternateLocale: [
                language === "ko" ? "en_US" : "ko_KR"
            ],
            images: [
                {
                    url: article.hero,
                    alt: article.heroAlt
                }
            ]
        },
        twitter: {
            card: "summary_large_image",
            title,
            description: article.description,
            images: [
                article.hero
            ]
        }
    };
}
}),
"[project]/lib/studioWorkflowInsights.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "studioWorkflowInsightSlugs",
    ()=>studioWorkflowInsightSlugs,
    "studioWorkflowInsights",
    ()=>studioWorkflowInsights
]);
const studioWorkflowInsightSlugs = [
    "from-first-image-to-final-short",
    "animal-character-short-publishing-checklist",
    "why-we-keep-animal-motions-simple",
    "turning-short-scene-into-relaxing-video",
    "what-we-keep-private-character-production"
];
const shared = {
    published: "2026-08-15",
    updated: "2026-08-15",
    category: "Production Notes"
};
const koreanShared = {
    published: "2026-08-15",
    updated: "2026-08-15",
    category: "제작 노트"
};
const studioWorkflowInsights = {
    "from-first-image-to-final-short": {
        en: {
            ...shared,
            slug: "from-first-image-to-final-short",
            eyebrow: "FourFeetz Scene Planning",
            title: "From First Image to Final Short: How FourFeetz Plans a Character Scene",
            shortTitle: "From First Image to Final Short",
            description: "A real FourFeetz scene-planning walkthrough: choosing a reference image, defining one action, protecting composition, and assembling the approved result into a finished short.",
            hero: "/images/insights/studio-workflow/first-image-to-final-short-board.png",
            heroAlt: "Three-stage FourFeetz production board connecting a rainy-window First Shot, scene plan and finished short",
            heroCaption: "An editorial production board showing the public workflow from approved First Shot to one-action scene plan and finished vertical short; no private prompt or setting is shown.",
            heroPosition: "50% 50%",
            readTime: "8 min read",
            verdict: "FourFeetz plans a short backward from its scene purpose. An approved reference establishes identity and composition, one action keeps motion reviewable, and the edit decides whether the generated clip actually belongs in the finished story.",
            tags: [
                "Scene Planning",
                "First Shot",
                "AI Shorts",
                "Character Consistency"
            ],
            keywords: [
                "animal character scene planning",
                "First Shot workflow",
                "FourFeetz Shorts",
                "AI character continuity"
            ],
            tools: [
                "Google Flow",
                "CapCut"
            ],
            characters: [
                "HARU",
                "LUNA"
            ],
            sections: [
                {
                    id: "what-we-tested",
                    title: "What We Tested: Starting With Purpose, Not Motion",
                    paragraphs: [
                        "The published HARU and LUNA rainy-window short began with a quiet shared pause, not with a request for impressive movement. The scene needed to introduce both characters, keep the rain outside the window and leave enough visual calm for the original music. That purpose determined the reference frame, camera distance and vertical composition before video generation began.",
                        "We use an approved character image or an actual frame from the sequence as visible evidence. For this short, HARU and LUNA had to remain readable together at phone size. We checked their relative scale, face direction, window placement and the open space around their ears and paws. This is the public decision process; the finished character prompts and internal reference system remain private."
                    ],
                    images: [
                        {
                            src: "/images/insights/haru-luna-rainy-window-01-opening.webp",
                            alt: "Opening frame of HARU and LUNA resting beside a rainy window",
                            caption: "The real opening frame establishes both characters, the window boundary and the quiet emotional purpose of the scene.",
                            aspect: "video"
                        }
                    ]
                },
                {
                    id: "what-went-wrong",
                    title: "What Went Wrong: Letting One Shot Carry the Whole Story",
                    paragraphs: [
                        "When a short shot is asked to introduce the room, move two animals, change their expressions and move the camera, every layer can drift at once. Different reaction timing can become synchronized, a paw can lose contact with the floor, or the rainy window can be reconstructed as a different background. A visually polished result is still rejected when those changes weaken the scene connection.",
                        "We also avoid choosing a reference only because it is the prettiest image. A close portrait may protect the face but provide no room for the planned action; a wide frame may show the environment but make a name tag or expression unreadable. The correct First Shot is the one that supports the intended edit."
                    ],
                    bullets: [
                        "One scene purpose",
                        "One primary action",
                        "A camera position that can remain stable",
                        "Enough room for ears, paws and the vertical safe area"
                    ]
                },
                {
                    id: "what-worked",
                    title: "What Worked: Reference, One Action, Then Edit",
                    paragraphs: [
                        "Our stable order is reference approval, scene purpose, one observable action, motion review and final edit. In the rainy-window short, restrained glances and small posture changes gave each character separate timing without turning the moment into a performance. The generated material was judged beside the preceding and following shots, not as an isolated clip.",
                        "CapCut was used for selecting usable ranges, trimming starts and endings, arranging the scene order and balancing the original music. Editing can improve rhythm and make a valid transition feel intentional. It cannot restore a changed face, missing paw or broken window geometry, so clips with structural failures do not advance to finishing."
                    ],
                    steps: [
                        "Choose a verified character or sequence reference.",
                        "Write the emotional purpose of the scene in one sentence.",
                        "Select one primary action and a clear end state.",
                        "Compare opening, middle and final frames with the reference.",
                        "Place only approved material in the real vertical edit."
                    ],
                    videos: [
                        {
                            src: "/videos/shorts/haru-luna/haru-luna-rainy-evening-vertical-v2.mp4",
                            poster: "/images/shorts/haru-luna/haru-luna-rainy-evening-vertical-v2-poster.webp",
                            title: "A Quiet Rainy Evening with HARU and LUNA",
                            caption: "The finished FourFeetz short used to validate the scene order, restrained character timing and final vertical composition.",
                            presentation: "portrait"
                        }
                    ]
                },
                {
                    id: "practical-takeaway",
                    title: "Practical Takeaway: Approve What the Edit Needs",
                    paragraphs: [
                        "A First Shot is not complete because it looks cinematic. It is complete when it protects the character, makes the planned action physically possible and can connect to the neighboring material. Reviewing at phone size catches different problems from reviewing a full-resolution frame, so FourFeetz uses both views before accepting a scene.",
                        "Creators can apply the same method without a private prompt system: define the scene purpose, mark identity details that must remain visible, limit the action and test the result inside the final aspect ratio. The finished short, character pages and production notes provide honest reference points for what survived the process."
                    ],
                    table: {
                        title: "FourFeetz scene approval order",
                        headers: [
                            "Stage",
                            "Question",
                            "If it fails"
                        ],
                        rows: [
                            [
                                "Reference",
                                "Are character identity and scale readable?",
                                "Replace or reframe the First Shot"
                            ],
                            [
                                "Action",
                                "Can one movement finish cleanly?",
                                "Simplify the action"
                            ],
                            [
                                "Continuity",
                                "Do background and screen direction connect?",
                                "Revise the shot or use a clear cut"
                            ],
                            [
                                "Edit",
                                "Does the clip serve the scene purpose?",
                                "Do not publish it"
                            ]
                        ]
                    }
                }
            ],
            faqs: [
                {
                    question: "Does FourFeetz publish its First Shot prompts?",
                    answer: "No. We share the review method and finished evidence, but character-specific master prompts and internal reference systems remain private."
                },
                {
                    question: "Why choose only one action?",
                    answer: "One action makes anatomy, identity and continuity easier to inspect and leaves a cleaner end frame for the edit."
                }
            ],
            related: [
                {
                    label: "Watch the Short",
                    title: "A Quiet Rainy Evening with HARU & LUNA",
                    href: "/shorts/haru-luna-quiet-rainy-evening"
                },
                {
                    label: "Related Characters",
                    title: "Meet HARU",
                    href: "/characters/haru"
                },
                {
                    label: "Related Production Story",
                    title: "HARU & LUNA Rainy Window Video",
                    href: "/insights/haru-luna-rainy-window-ai-pet-video"
                }
            ]
        },
        ko: {
            ...koreanShared,
            slug: "from-first-image-to-final-short",
            eyebrow: "FourFeetz 장면 기획",
            title: "첫 이미지에서 완성 쇼츠까지: FourFeetz가 캐릭터 장면을 기획하는 방법",
            shortTitle: "첫 이미지에서 완성 쇼츠까지",
            description: "기준 이미지 선택, 장면 목적과 한 가지 행동 정의, 구도 보호, 승인된 결과를 완성 쇼츠로 편집하는 실제 FourFeetz 장면 기획 과정을 소개합니다.",
            hero: "/images/insights/studio-workflow/first-image-to-final-short-board.png",
            heroAlt: "비 오는 창가 First Shot, 장면 계획과 완성 쇼츠를 연결한 FourFeetz 3단계 제작 보드",
            heroCaption: "승인된 First Shot에서 한 가지 행동의 장면 계획, 완성 세로 쇼츠로 이어지는 공개 제작 흐름을 표현한 편집형 보드이며 비공개 프롬프트나 설정은 표시하지 않았습니다.",
            heroPosition: "50% 50%",
            readTime: "약 8분",
            verdict: "FourFeetz는 장면 목적에서 거꾸로 쇼츠를 기획합니다. 승인된 기준 이미지로 외형과 구도를 정하고, 한 가지 행동으로 움직임을 검토한 뒤, 실제 편집 안에서 사용할 가치가 있는지 판단합니다.",
            tags: [
                "장면 기획",
                "First Shot",
                "AI 쇼츠",
                "캐릭터 일관성"
            ],
            keywords: [
                "동물 캐릭터 장면 기획",
                "First Shot 제작 과정",
                "FourFeetz 쇼츠",
                "AI 캐릭터 연속성"
            ],
            tools: [
                "Google Flow",
                "CapCut"
            ],
            characters: [
                "HARU",
                "LUNA"
            ],
            sections: [
                {
                    id: "what-we-tested",
                    title: "실제로 테스트한 것: 움직임보다 장면 목적 먼저 정하기",
                    paragraphs: [
                        "공개된 HARU와 LUNA의 비 오는 창가 쇼츠는 화려한 움직임이 아니라 두 캐릭터가 함께 보내는 조용한 순간에서 시작했습니다. 두 캐릭터를 소개하고, 비는 창밖에만 유지하며, 오리지널 음악이 들어갈 여백을 남겨야 했습니다. 이 목적이 영상 생성 전에 기준 프레임, 카메라 거리와 세로 구도를 결정했습니다.",
                        "승인된 캐릭터 이미지나 실제 시퀀스 프레임을 눈으로 확인할 수 있는 근거로 사용합니다. 이 쇼츠에서는 휴대폰 크기에서도 HARU와 LUNA가 함께 읽혀야 했습니다. 두 캐릭터의 상대적 크기, 얼굴 방향, 창문의 위치, 귀와 발 주변 여백을 확인했습니다. 완성 프롬프트와 내부 레퍼런스 체계는 공개하지 않지만 판단 과정은 공유합니다."
                    ],
                    images: [
                        {
                            src: "/images/insights/haru-luna-rainy-window-01-opening.webp",
                            alt: "비 오는 창가에서 쉬는 HARU와 LUNA의 오프닝 프레임",
                            caption: "실제 오프닝 프레임이 두 캐릭터, 창문의 경계와 장면의 조용한 목적을 정합니다.",
                            aspect: "video"
                        }
                    ]
                },
                {
                    id: "what-went-wrong",
                    title: "문제가 생긴 방식: 한 샷에 전체 이야기를 맡기기",
                    paragraphs: [
                        "짧은 샷 하나에 공간 소개, 두 동물의 움직임, 표정 변화와 카메라 이동까지 함께 요구하면 여러 요소가 동시에 흔들릴 수 있습니다. 서로 달라야 할 반응이 기계적으로 맞춰지고, 발이 바닥에서 뜨거나, 비 오는 창이 다른 배경으로 재구성될 수 있습니다. 보기 좋은 결과라도 장면 연결을 약하게 만들면 사용하지 않습니다.",
                        "기준 이미지를 단지 가장 예쁘다는 이유로 고르지 않습니다. 클로즈업은 얼굴을 지킬 수 있지만 행동 공간이 없고, 와이드 숏은 환경을 보여주지만 이름표나 표정이 보이지 않을 수 있습니다. 올바른 First Shot은 최종 편집을 지지하는 이미지입니다."
                    ],
                    bullets: [
                        "한 가지 장면 목적",
                        "한 가지 주요 행동",
                        "유지할 수 있는 카메라 위치",
                        "귀와 발, 세로 안전 영역을 위한 여백"
                    ]
                },
                {
                    id: "what-worked",
                    title: "효과가 있었던 방법: 기준 이미지, 한 가지 행동, 편집 순서",
                    paragraphs: [
                        "FourFeetz는 기준 이미지 승인, 장면 목적, 관찰 가능한 한 가지 행동, 움직임 검토, 최종 편집 순서로 작업합니다. 비 오는 창가 쇼츠에서는 절제된 시선과 작은 자세 변화로 두 캐릭터의 반응 시간을 다르게 만들었습니다. 생성된 클립은 따로 보지 않고 앞뒤 장면 사이에서 판단했습니다.",
                        "CapCut에서는 사용할 구간 선택, 시작과 끝 자르기, 장면 배열과 오리지널 음악 균형을 조정했습니다. 편집은 리듬과 유효한 전환을 다듬을 수 있지만 달라진 얼굴, 사라진 발이나 깨진 창문 구조를 복구할 수는 없습니다. 구조적인 문제가 있는 클립은 마무리 단계로 보내지 않습니다."
                    ],
                    steps: [
                        "검증된 캐릭터 또는 시퀀스 기준 이미지를 고릅니다.",
                        "장면의 감정적 목적을 한 문장으로 씁니다.",
                        "한 가지 주요 행동과 분명한 끝 자세를 정합니다.",
                        "시작·중간·마지막 프레임을 기준 이미지와 비교합니다.",
                        "승인된 결과만 실제 세로 편집에 배치합니다."
                    ],
                    videos: [
                        {
                            src: "/videos/shorts/haru-luna/haru-luna-rainy-evening-vertical-v2.mp4",
                            poster: "/images/shorts/haru-luna/haru-luna-rainy-evening-vertical-v2-poster.webp",
                            title: "HARU와 LUNA의 조용한 비 오는 저녁",
                            caption: "장면 순서, 절제된 반응 시간과 최종 세로 구도를 확인한 FourFeetz 완성 쇼츠입니다.",
                            presentation: "portrait"
                        }
                    ]
                },
                {
                    id: "practical-takeaway",
                    title: "실전 핵심 정리: 편집에 필요한 장면을 승인하기",
                    paragraphs: [
                        "First Shot은 시네마틱하게 보인다고 완성되는 것이 아닙니다. 캐릭터를 보호하고, 계획한 행동이 물리적으로 가능하며, 이웃 장면과 연결될 때 제작 기준을 통과합니다. 전체 해상도와 휴대폰 크기에서 서로 다른 문제가 보이므로 두 크기로 모두 확인합니다.",
                        "장면 목적을 정하고, 반드시 보여야 할 외형 요소를 표시하고, 행동을 제한한 뒤, 최종 화면 비율 안에서 결과를 시험해 보세요. 완성 쇼츠와 캐릭터 페이지, 제작 노트는 실제로 제작 과정을 통과한 결과를 확인할 수 있는 근거입니다."
                    ],
                    table: {
                        title: "FourFeetz 장면 승인 순서",
                        headers: [
                            "단계",
                            "검토 질문",
                            "실패할 때"
                        ],
                        rows: [
                            [
                                "기준 이미지",
                                "캐릭터 외형과 크기가 읽히는가?",
                                "First Shot 교체 또는 재구성"
                            ],
                            [
                                "행동",
                                "한 가지 움직임이 깔끔하게 끝나는가?",
                                "행동 단순화"
                            ],
                            [
                                "연속성",
                                "배경과 화면 방향이 이어지는가?",
                                "샷 수정 또는 명확한 컷"
                            ],
                            [
                                "편집",
                                "클립이 장면 목적에 기여하는가?",
                                "공개하지 않음"
                            ]
                        ]
                    }
                }
            ],
            faqs: [
                {
                    question: "FourFeetz는 First Shot 프롬프트를 공개하나요?",
                    answer: "아니요. 검토 방법과 완성 결과는 공유하지만 캐릭터별 마스터 프롬프트와 내부 레퍼런스 체계는 비공개로 관리합니다."
                },
                {
                    question: "왜 한 가지 행동만 선택하나요?",
                    answer: "한 가지 행동은 해부학, 정체성과 장면 연결을 확인하기 쉽고 편집에 필요한 깨끗한 마지막 프레임을 남깁니다."
                }
            ],
            related: [
                {
                    label: "완성 쇼츠",
                    title: "HARU와 LUNA의 조용한 비 오는 저녁",
                    href: "/ko/shorts/haru-luna-quiet-rainy-evening"
                },
                {
                    label: "관련 캐릭터",
                    title: "HARU 만나기",
                    href: "/ko/characters/haru"
                },
                {
                    label: "관련 제작기",
                    title: "HARU와 LUNA 비 오는 창가 영상 제작기",
                    href: "/ko/insights/haru-luna-rainy-window-ai-pet-video"
                }
            ]
        }
    },
    "animal-character-short-publishing-checklist": {
        en: {
            ...shared,
            slug: "animal-character-short-publishing-checklist",
            eyebrow: "FourFeetz Quality Review",
            title: "What We Check Before Publishing an Animal Character Short",
            shortTitle: "Our Animal Character Short Publishing Check",
            description: "The practical face, limb, accessory, background, camera and edit-continuity checks FourFeetz uses before an animal character short is published.",
            hero: "/images/insights/studio-workflow/publishing-checklist-review-sheet.png",
            heroAlt: "Editorial animal-short review sheet with frame tiles and callouts for faces, paws, name tags, backgrounds, cameras and edit joins",
            heroCaption: "A public-facing review sheet visualizing the checks applied to animal-character frames before publication, without exposing prompts, settings or a private character bible.",
            readTime: "9 min read",
            verdict: "A clip is publishable only when character identity, animal anatomy, environment and edit continuity survive normal playback and frame review. A polished effect never overrides a broken face, limb or scene connection.",
            tags: [
                "Quality Review",
                "Publishing",
                "Animal Animation",
                "AI Shorts"
            ],
            keywords: [
                "AI short publishing checklist",
                "animal character quality review",
                "AI video anatomy check",
                "FourFeetz production review"
            ],
            tools: [
                "CapCut"
            ],
            characters: [
                "OLI",
                "HARU",
                "RURU"
            ],
            sections: [
                {
                    id: "what-we-tested",
                    title: "What We Tested: Review at Three Speeds",
                    paragraphs: [
                        "FourFeetz reviews a candidate at normal speed for story and rhythm, without sound for visual continuity, and frame by frame around difficult movement or joins. The OLI swimming short made this especially useful because water can hide a leg for a moment while also creating believable reflections and contact. Watching only at normal speed can miss a changing paw; studying only still frames can reject motion that reads naturally in playback.",
                        "We compare the clip with the approved character page or First Shot. The checklist covers face and apparent age, ears, visible legs and paws, tail, collar or name tag, body-to-ground or body-to-water contact, background geometry, light direction, camera speed and the physical connection to adjacent scenes."
                    ],
                    images: [
                        {
                            src: "/images/insights/production/oli-backstroke-test.png",
                            alt: "OLI backstroke production frame used to inspect body shape, legs and water contact",
                            caption: "A real OLI production frame makes limb placement and water contact reviewable rather than abstract.",
                            aspect: "video"
                        }
                    ]
                },
                {
                    id: "what-went-wrong",
                    title: "What Went Wrong: Accepting a Strong Moment With a Hidden Failure",
                    paragraphs: [
                        "An expressive face or attractive camera move can pull attention away from a missing paw, duplicated leg or accessory that changes position. The error often becomes more visible after a loop, a crop or a neighboring shot is added. FourFeetz therefore does not approve a clip from its best frame; the complete usable range has to pass.",
                        "Backgrounds are checked as physical spaces. Window frames, creek banks, furniture edges and horizon lines should not bend or jump without a story reason. A moving camera also has to remain motivated. Fast motion that merely hides identity drift is a rejection reason, not a finishing technique."
                    ],
                    bullets: [
                        "Face, muzzle, eye spacing and apparent age",
                        "All visible legs, paws, ears and tail",
                        "Collar, scarf or name-tag position",
                        "Ground or water contact",
                        "Background lines, light and camera direction",
                        "Start and end frames at every edit join"
                    ]
                },
                {
                    id: "what-worked",
                    title: "What Worked: Fix the Smallest Failing Layer",
                    paragraphs: [
                        "When the problem is in a short removable range, the usable portion can be trimmed. When two valid scenes need a gentle passage, a short dissolve may support the transition. When the face, anatomy or background is structurally wrong through the shot, FourFeetz replaces the source clip or leaves it unpublished. Editing is not used to disguise a failed character.",
                        "The decision is written in physical language: left rear paw disappears during the turn, name tag moves to the wrong side, creek edge jumps at the cut. A specific note points to a specific repair and prevents a vague request for more quality."
                    ],
                    table: {
                        title: "Use, revise or reject",
                        headers: [
                            "Finding",
                            "Decision",
                            "Reason"
                        ],
                        rows: [
                            [
                                "Minor unusable frames at an edge",
                                "Trim",
                                "The valid action remains complete"
                            ],
                            [
                                "Two valid calm scenes with a time shift",
                                "Edit or short dissolve",
                                "The transition is intentional"
                            ],
                            [
                                "Face or limb changes through the action",
                                "Replace",
                                "Identity or anatomy is structurally unstable"
                            ],
                            [
                                "No clean range or story purpose",
                                "Do not publish",
                                "Finishing cannot create missing value"
                            ]
                        ]
                    }
                },
                {
                    id: "practical-takeaway",
                    title: "Practical Takeaway: Check the Viewer’s Experience, Then the Evidence",
                    paragraphs: [
                        "Start at normal speed because the finished story is the product. Then remove sound and inspect difficult frames because music can make a weak transition feel smoother than it is. Finally, view the exported file at phone size to confirm that expressions, tags and important action remain readable after platform framing.",
                        "The checklist is intentionally public and reusable. It explains what FourFeetz inspects without revealing a character bible, private weighting or generation settings. The OLI, HARU and RURU pages let visitors compare the published character identity with finished shorts."
                    ],
                    videos: [
                        {
                            src: "/videos/shorts/oli/oli-peaceful-swim.mp4",
                            poster: "/images/shorts/oli/oli-peaceful-swim-poster.png",
                            title: "OLI’s Peaceful Swim",
                            caption: "The published vertical short used as the finished evidence for the checks described in this article.",
                            presentation: "portrait"
                        }
                    ]
                }
            ],
            faqs: [
                {
                    question: "Can editing fix a wrong face or missing limb?",
                    answer: "No. Trimming can remove a brief bad edge, but a structural identity or anatomy problem requires a replacement clip or a decision not to publish."
                },
                {
                    question: "Why review without sound?",
                    answer: "Music and ambience can make a visual join feel smoother, so silent review exposes camera, background and character discontinuities."
                }
            ],
            related: [
                {
                    label: "Watch the Short",
                    title: "OLI’s Peaceful Swim",
                    href: "/shorts/oli-peaceful-swim"
                },
                {
                    label: "Character Library",
                    title: "Explore FourFeetz Characters",
                    href: "/characters"
                },
                {
                    label: "Related Guide",
                    title: "What We Learned From OLI’s Swimming Scene",
                    href: "/insights/oli-swimming-scene-lessons"
                }
            ]
        },
        ko: {
            ...koreanShared,
            slug: "animal-character-short-publishing-checklist",
            eyebrow: "FourFeetz 품질 검수",
            title: "동물 캐릭터 쇼츠를 공개하기 전에 확인하는 것",
            shortTitle: "동물 캐릭터 쇼츠 공개 전 검수",
            description: "동물 캐릭터 쇼츠를 공개하기 전에 FourFeetz가 얼굴, 다리, 발, 장식, 배경, 카메라와 장면 연결을 확인하는 실제 검수 기준입니다.",
            hero: "/images/insights/studio-workflow/publishing-checklist-review-sheet.png",
            heroAlt: "얼굴, 발, 이름표, 배경, 카메라와 편집 연결을 작은 프레임과 표시로 점검하는 동물 쇼츠 검수 시트",
            heroCaption: "프롬프트, 설정이나 비공개 캐릭터 바이블을 노출하지 않고 공개 전 동물 캐릭터 프레임의 검수 항목을 표현한 편집형 시트입니다.",
            readTime: "약 9분",
            verdict: "캐릭터 정체성, 동물의 신체, 환경과 장면 연결이 일반 재생과 프레임 검토를 모두 통과해야 공개할 수 있습니다. 화려한 효과가 깨진 얼굴, 다리나 장면 연결보다 우선하지 않습니다.",
            tags: [
                "품질 검수",
                "공개",
                "동물 애니메이션",
                "AI 쇼츠"
            ],
            keywords: [
                "AI 쇼츠 공개 체크리스트",
                "동물 캐릭터 품질 검수",
                "AI 영상 신체 검토",
                "FourFeetz 제작 검수"
            ],
            tools: [
                "CapCut"
            ],
            characters: [
                "OLI",
                "HARU",
                "RURU"
            ],
            sections: [
                {
                    id: "what-we-tested",
                    title: "실제로 테스트한 것: 세 가지 속도로 검토하기",
                    paragraphs: [
                        "FourFeetz는 후보 영상을 정상 속도에서 이야기와 리듬으로 보고, 소리 없이 시각적 연결을 확인하며, 어려운 움직임이나 접합부를 프레임 단위로 봅니다. OLI 수영 쇼츠에서는 물이 다리를 잠시 가리는 동시에 반사와 접촉을 만들기 때문에 이 방식이 특히 유용했습니다. 정상 속도만 보면 변하는 발을 놓칠 수 있고, 정지 프레임만 보면 자연스럽게 읽히는 움직임을 잘못 거절할 수 있습니다.",
                        "승인된 캐릭터 페이지 또는 First Shot과 비교합니다. 얼굴과 나이 인상, 귀, 보이는 다리와 발, 꼬리, 목걸이나 이름표, 바닥 또는 물과 몸의 접촉, 배경 구조, 빛 방향, 카메라 속도와 앞뒤 장면의 물리적 연결을 확인합니다."
                    ],
                    images: [
                        {
                            src: "/images/insights/production/oli-backstroke-test.png",
                            alt: "몸 형태, 다리와 물 접촉을 확인한 OLI 배영 제작 프레임",
                            caption: "실제 OLI 제작 프레임은 다리 위치와 물 접촉을 구체적으로 검토하게 해 줍니다.",
                            aspect: "video"
                        }
                    ]
                },
                {
                    id: "what-went-wrong",
                    title: "문제가 생긴 방식: 좋은 순간 때문에 숨은 오류를 승인하기",
                    paragraphs: [
                        "표정이 좋거나 카메라 움직임이 매력적이면 사라진 발, 중복된 다리나 위치가 바뀐 이름표를 놓칠 수 있습니다. 이 오류는 반복, 크롭 또는 이웃 장면을 붙인 뒤 더 잘 보입니다. 가장 좋은 한 프레임만 보고 승인하지 않고 실제 사용할 전체 구간을 확인합니다.",
                        "배경도 물리적 공간으로 봅니다. 창틀, 개울 둑, 가구 모서리와 수평선이 이유 없이 휘거나 뛰지 않아야 합니다. 빠른 카메라가 정체성 흔들림을 숨길 뿐이라면 마무리 기법이 아니라 거절 사유입니다."
                    ],
                    bullets: [
                        "얼굴, 주둥이, 눈 간격과 나이 인상",
                        "보이는 모든 다리, 발, 귀와 꼬리",
                        "목걸이, 스카프 또는 이름표 위치",
                        "바닥 또는 물과의 접촉",
                        "배경선, 빛과 카메라 방향",
                        "모든 편집 접합부의 시작과 끝 프레임"
                    ]
                },
                {
                    id: "what-worked",
                    title: "효과가 있었던 방법: 가장 작은 실패 층을 고치기",
                    paragraphs: [
                        "문제가 짧은 가장자리 구간에만 있으면 사용할 수 있는 부분을 자릅니다. 유효한 두 장면 사이에 부드러운 시간 경과가 필요하면 짧은 디졸브를 사용할 수 있습니다. 얼굴, 신체 또는 배경이 샷 전체에서 구조적으로 잘못되면 원본 클립을 교체하거나 공개하지 않습니다. 편집으로 실패한 캐릭터를 감추지 않습니다.",
                        "수정 메모는 왼쪽 뒷발이 회전 중 사라짐, 이름표가 반대편으로 이동, 컷에서 개울 가장자리가 뜀처럼 물리적인 언어로 씁니다. 구체적인 메모가 구체적인 수정으로 이어집니다."
                    ],
                    table: {
                        title: "사용·수정·제외 기준",
                        headers: [
                            "발견",
                            "판단",
                            "이유"
                        ],
                        rows: [
                            [
                                "가장자리의 짧은 불량 프레임",
                                "자르기",
                                "유효한 행동이 완결됨"
                            ],
                            [
                                "시간이 바뀌는 유효한 두 장면",
                                "편집 또는 짧은 디졸브",
                                "의도된 전환"
                            ],
                            [
                                "행동 중 얼굴이나 다리 변화",
                                "교체",
                                "정체성 또는 신체가 불안정"
                            ],
                            [
                                "깨끗한 구간이나 장면 목적 없음",
                                "공개하지 않음",
                                "마무리로 가치를 만들 수 없음"
                            ]
                        ]
                    }
                },
                {
                    id: "practical-takeaway",
                    title: "실전 핵심 정리: 시청 경험을 보고 근거를 확인하기",
                    paragraphs: [
                        "완성된 이야기가 제품이므로 정상 속도에서 시작합니다. 음악이 약한 전환을 부드럽게 느끼게 할 수 있으므로 소리를 제거하고 어려운 프레임을 확인합니다. 마지막으로 내보낸 파일을 휴대폰 크기로 보며 플랫폼 화면에서도 표정, 이름표와 주요 행동이 읽히는지 확인합니다.",
                        "이 체크리스트는 재사용할 수 있는 공개 원칙입니다. 캐릭터 바이블이나 내부 가중치, 생성 설정을 공개하지 않으면서 무엇을 검토하는지 설명합니다. OLI, HARU와 RURU 페이지에서 공개된 정체성과 완성 쇼츠를 비교할 수 있습니다."
                    ],
                    videos: [
                        {
                            src: "/videos/shorts/oli/oli-peaceful-swim.mp4",
                            poster: "/images/shorts/oli/oli-peaceful-swim-poster.png",
                            title: "OLI의 평화로운 수영",
                            caption: "이 글의 검수 기준을 통과한 완성 근거인 공개 세로 쇼츠입니다.",
                            presentation: "portrait"
                        }
                    ]
                }
            ],
            faqs: [
                {
                    question: "편집으로 잘못된 얼굴이나 사라진 다리를 고칠 수 있나요?",
                    answer: "아니요. 가장자리의 짧은 오류는 잘라낼 수 있지만 구조적인 정체성이나 신체 문제는 클립을 교체하거나 공개하지 않아야 합니다."
                },
                {
                    question: "왜 소리 없이 검토하나요?",
                    answer: "음악과 앰비언스가 시각적 연결을 더 부드럽게 느끼게 할 수 있어 무음 검토로 카메라, 배경과 캐릭터의 불연속을 찾습니다."
                }
            ],
            related: [
                {
                    label: "완성 쇼츠",
                    title: "OLI의 평화로운 수영",
                    href: "/ko/shorts/oli-peaceful-swim"
                },
                {
                    label: "캐릭터 라이브러리",
                    title: "FourFeetz 캐릭터 보기",
                    href: "/ko/characters"
                },
                {
                    label: "관련 가이드",
                    title: "OLI 수영 장면에서 배운 것",
                    href: "/ko/insights/oli-swimming-scene-lessons"
                }
            ]
        }
    },
    "why-we-keep-animal-motions-simple": {
        en: {
            ...shared,
            slug: "why-we-keep-animal-motions-simple",
            eyebrow: "FourFeetz Motion Direction",
            title: "Why We Keep Some Animal Motions Simple",
            shortTitle: "Why We Keep Animal Motions Simple",
            description: "What HARU, OLI and MILO production tests taught FourFeetz about fast running, complex full-body action, camera movement and choosing stable animal performance.",
            hero: "/images/insights/studio-workflow/simple-motion-fixed-camera-oli.png",
            heroAlt: "OLI holding a stable seated pose inside fixed-camera frame marks with faint echoes of one small head turn",
            heroCaption: "A fixed-camera editorial scene uses OLI’s planted paws and a restrained head turn to show why one reviewable motion can be stronger than complex full-body action.",
            readTime: "8 min read",
            verdict: "Simple motion is a directing choice, not a lack of ambition. It keeps paws, ground contact, silhouette and character temperament reviewable, especially when a short scene must connect cleanly to the next one.",
            tags: [
                "Animal Motion",
                "Character Animation",
                "AI Video",
                "Motion Direction"
            ],
            keywords: [
                "simple animal motion AI video",
                "animal character animation problems",
                "AI running motion",
                "FourFeetz motion direction"
            ],
            tools: [
                "Google Flow",
                "Runway",
                "Kling AI"
            ],
            characters: [
                "HARU",
                "OLI",
                "MILO"
            ],
            sections: [
                {
                    id: "what-we-tested",
                    title: "What We Tested: Full-Body Action Across Different Animals",
                    paragraphs: [
                        "FourFeetz has published quiet walking, resting, swimming and playful character moments across different body types. HARU’s compact puppy proportions, OLI’s long flexible body and MILO’s energetic silhouette do not create the same motion problem. We tested action by asking what has to remain readable: paws and ground contact for a puppy, legs and water contact for an otter, or body scale and foot placement for a larger upbeat character.",
                        "Fast running and complicated turns ask a short generation to solve limb cycles, weight transfer, facial identity, background travel and often camera tracking at the same time. An individual frame can look convincing while the body changes between frames. The problem becomes clearer when the result is slowed, looped or placed next to an approved First Shot."
                    ],
                    images: [
                        {
                            src: "/images/insights/production/oli-creek-first-shot.png",
                            alt: "OLI standing beside a creek before a simple swimming action",
                            caption: "A stable real production frame gives OLI room for one readable action and keeps the creek geometry visible.",
                            aspect: "video"
                        },
                        {
                            src: "/images/characters/milo/portrait.png",
                            alt: "Approved MILO portrait showing the character silhouette and proportions",
                            caption: "MILO’s approved portrait provides the silhouette and scale evidence that motion still has to preserve.",
                            fit: "contain"
                        }
                    ]
                },
                {
                    id: "what-went-wrong",
                    title: "What Went Wrong: Speed Hid Anatomy Until the Edit",
                    paragraphs: [
                        "In complex full-body tests, legs can cross, merge or change length while the torso stretches to complete the action. Water may hide part of OLI and make the first viewing feel plausible, but the body shape or paw placement can still fail at the surface. For a running animal, camera tracking can also change the apparent size and make a cut to the next scene difficult.",
                        "Adding more movement instructions did not make the action more controlled. It created more destinations. A character can run, turn, look at camera and jump only if every transition is solved; a short generation may instead blend those actions. FourFeetz rejects a take when anatomy, temperament or the planned edit becomes unclear."
                    ],
                    bullets: [
                        "Merged or changing legs during a fast cycle",
                        "Paws sliding instead of carrying weight",
                        "Body length or scale changing through a turn",
                        "Camera speed hiding identity drift",
                        "An end pose that cannot connect to the next shot"
                    ]
                },
                {
                    id: "what-worked",
                    title: "What Worked: One Observable Action in a Stable Frame",
                    paragraphs: [
                        "HARU’s quiet scenes use breathing, a glance, a careful step or one yawn because those actions fit his gentle temperament and leave the face readable. OLI’s calmer swim works when the body direction and water contact stay clear. For MILO, an upbeat pose can be communicated through posture and a small weight shift before asking for a complex run.",
                        "We choose the lowest motion complexity that communicates the story beat. The camera is kept static or given one restrained move, and the action receives a clear end state. This makes comparison honest: if a paw or silhouette changes, the error cannot be excused as intentional speed."
                    ],
                    table: {
                        title: "Motion choice by production risk",
                        headers: [
                            "Story need",
                            "Stable starting choice",
                            "Review focus"
                        ],
                        rows: [
                            [
                                "Quiet HARU beat",
                                "Breathing, glance or one step",
                                "Face, scarf/collar and paw contact"
                            ],
                            [
                                "OLI in water",
                                "One swim direction or float",
                                "Body length, legs and surface contact"
                            ],
                            [
                                "Energetic MILO beat",
                                "Pose change or short weight shift",
                                "Scale, silhouette and feet"
                            ],
                            [
                                "Fast travel",
                                "Separate shorter shots",
                                "End pose and screen direction"
                            ]
                        ]
                    }
                },
                {
                    id: "practical-takeaway",
                    title: "Practical Takeaway: Complexity Must Earn Its Place",
                    paragraphs: [
                        "Simple motion should not mean lifeless motion. Small breathing, blinking, fur response, water movement and environmental motion can keep a frame alive while the primary action remains readable. The goal is to give the audience one clear behavior, not to display every movement the tool can attempt.",
                        "Increase complexity only after the character, camera and environment survive the simpler version. If fast travel is essential, divide it into shorter purposeful shots with usable beginning and end poses. The finished OLI short and HARU relaxing films show what this restraint looks like after editing."
                    ],
                    videos: [
                        {
                            src: "/videos/shorts/oli/oli-peaceful-swim.mp4",
                            poster: "/images/shorts/oli/oli-peaceful-swim-poster.png",
                            title: "OLI’s Peaceful Swim",
                            caption: "A finished example of one calm animal action carrying the scene without an unnecessary camera performance.",
                            presentation: "portrait"
                        }
                    ]
                }
            ],
            faqs: [
                {
                    question: "Does simple motion mean a static image?",
                    answer: "No. Supporting motion such as breathing, blinking, water or fire can remain active while one primary character action stays clear."
                },
                {
                    question: "When should a fast action be used?",
                    answer: "When it is necessary to the story and the character, anatomy, camera and edit points remain stable in controlled tests."
                }
            ],
            related: [
                {
                    label: "Watch the Short",
                    title: "OLI’s Peaceful Swim",
                    href: "/shorts/oli-peaceful-swim"
                },
                {
                    label: "Related Characters",
                    title: "Meet MILO",
                    href: "/characters/milo"
                },
                {
                    label: "Related Guide",
                    title: "Character Consistency Across HARU, RURU and MILO",
                    href: "/insights/character-consistency-haru-ruru-milo"
                }
            ]
        },
        ko: {
            ...koreanShared,
            slug: "why-we-keep-animal-motions-simple",
            eyebrow: "FourFeetz 움직임 연출",
            title: "일부 동물 캐릭터의 움직임을 단순하게 유지하는 이유",
            shortTitle: "동물 캐릭터 움직임을 단순하게 만드는 이유",
            description: "HARU, OLI와 MILO 제작에서 빠른 달리기, 복잡한 전신 행동과 카메라 움직임을 테스트하며 안정적인 동작을 선택한 이유입니다.",
            hero: "/images/insights/studio-workflow/simple-motion-fixed-camera-oli.png",
            heroAlt: "고정 카메라 프레임 안에서 발을 안정적으로 두고 작은 머리 움직임만 보여주는 OLI",
            heroCaption: "OLI의 접지된 발과 절제된 머리 움직임을 통해 복잡한 전신 행동보다 검토 가능한 한 가지 동작을 선택하는 의미를 표현했습니다.",
            readTime: "약 8분",
            verdict: "단순한 움직임은 야심이 부족해서가 아니라 연출 선택입니다. 특히 짧은 장면을 다음 장면과 연결해야 할 때 발, 접지, 실루엣과 캐릭터의 성격을 검토할 수 있게 합니다.",
            tags: [
                "동물 움직임",
                "캐릭터 애니메이션",
                "AI 영상",
                "움직임 연출"
            ],
            keywords: [
                "단순한 동물 움직임 AI 영상",
                "동물 캐릭터 애니메이션 문제",
                "AI 달리기 움직임",
                "FourFeetz 움직임 연출"
            ],
            tools: [
                "Google Flow",
                "Runway",
                "Kling AI"
            ],
            characters: [
                "HARU",
                "OLI",
                "MILO"
            ],
            sections: [
                {
                    id: "what-we-tested",
                    title: "실제로 테스트한 것: 서로 다른 동물의 전신 행동",
                    paragraphs: [
                        "FourFeetz는 서로 다른 체형으로 조용한 걷기, 휴식, 수영과 장난스러운 순간을 공개했습니다. HARU의 작은 강아지 비율, OLI의 길고 유연한 몸, MILO의 활기찬 실루엣은 같은 움직임 문제를 만들지 않습니다. 강아지는 발과 접지, 수달은 다리와 물 접촉, 더 크고 밝은 캐릭터는 몸의 크기와 발 위치처럼 반드시 읽혀야 할 요소를 먼저 정합니다.",
                        "빠른 달리기와 복잡한 회전은 짧은 생성 안에서 다리 주기, 체중 이동, 얼굴 정체성, 배경 이동과 카메라 추적을 동시에 해결하도록 요구합니다. 한 프레임은 그럴듯해도 프레임 사이에서 몸이 바뀔 수 있습니다. 느리게 보거나 반복하고 승인된 First Shot 옆에 두면 문제가 더 분명해집니다."
                    ],
                    images: [
                        {
                            src: "/images/insights/production/oli-creek-first-shot.png",
                            alt: "단순한 수영 행동 전에 개울가에 서 있는 OLI",
                            caption: "안정된 실제 제작 프레임이 OLI에게 한 가지 행동 공간을 주고 개울 구조를 확인하게 합니다.",
                            aspect: "video"
                        },
                        {
                            src: "/images/characters/milo/portrait.png",
                            alt: "MILO의 실루엣과 비율을 보여주는 승인된 캐릭터 초상",
                            caption: "MILO의 승인된 초상은 움직임에서도 지켜야 할 실루엣과 크기 근거입니다.",
                            fit: "contain"
                        }
                    ]
                },
                {
                    id: "what-went-wrong",
                    title: "문제가 생긴 방식: 편집 전까지 속도가 신체 오류를 숨기기",
                    paragraphs: [
                        "복잡한 전신 테스트에서는 다리가 교차·합쳐지거나 길이가 바뀌고, 몸통이 행동을 완성하려고 늘어날 수 있습니다. 물이 OLI의 일부를 가리면 첫 시청은 그럴듯하지만 수면에서 몸 형태나 발 위치가 실패할 수 있습니다. 달리는 동물을 추적하는 카메라는 크기 인상을 바꾸고 다음 장면과의 컷을 어렵게 만들기도 합니다.",
                        "움직임 지시를 더 많이 추가해도 행동이 통제되지는 않았습니다. 도착점만 늘어났습니다. 달리기, 회전, 카메라 보기와 점프의 모든 전환이 해결되지 않으면 행동이 섞입니다. 신체, 성격이나 편집 계획이 불분명한 결과는 사용하지 않습니다."
                    ],
                    bullets: [
                        "빠른 주기에서 합쳐지거나 변하는 다리",
                        "체중을 싣지 못하고 미끄러지는 발",
                        "회전 중 달라지는 몸 길이와 크기",
                        "정체성 흔들림을 숨기는 카메라 속도",
                        "다음 샷과 연결할 수 없는 끝 자세"
                    ]
                },
                {
                    id: "what-worked",
                    title: "효과가 있었던 방법: 안정된 프레임 안의 한 가지 행동",
                    paragraphs: [
                        "HARU의 조용한 장면은 호흡, 시선, 조심스러운 한 걸음이나 한 번의 하품을 사용합니다. 부드러운 성격에 맞고 얼굴을 볼 수 있기 때문입니다. OLI는 몸 방향과 물 접촉이 분명할 때 차분한 수영이 안정됩니다. MILO는 복잡한 달리기 전에 자세와 작은 체중 이동만으로 활기찬 느낌을 전달할 수 있습니다.",
                        "이야기 장면을 전달하는 가장 낮은 움직임 복잡도를 고릅니다. 카메라는 고정하거나 한 가지 절제된 움직임만 주고, 행동에는 분명한 끝 자세를 둡니다. 발이나 실루엣이 변하면 속도 때문이라고 넘기지 않고 오류를 확인할 수 있습니다."
                    ],
                    table: {
                        title: "제작 위험에 따른 움직임 선택",
                        headers: [
                            "이야기 필요",
                            "안정적인 시작 선택",
                            "검토 초점"
                        ],
                        rows: [
                            [
                                "조용한 HARU 장면",
                                "호흡, 시선 또는 한 걸음",
                                "얼굴, 스카프/목걸이와 발 접촉"
                            ],
                            [
                                "물속 OLI",
                                "한 방향 수영 또는 떠 있기",
                                "몸 길이, 다리와 수면 접촉"
                            ],
                            [
                                "활기찬 MILO 장면",
                                "자세 변화 또는 짧은 체중 이동",
                                "크기, 실루엣과 발"
                            ],
                            [
                                "빠른 이동",
                                "더 짧은 별도 샷",
                                "끝 자세와 화면 방향"
                            ]
                        ]
                    }
                },
                {
                    id: "practical-takeaway",
                    title: "실전 핵심 정리: 복잡함에는 이유가 있어야 합니다",
                    paragraphs: [
                        "단순한 움직임은 정지 이미지를 뜻하지 않습니다. 작은 호흡, 눈 깜빡임, 털 반응, 물과 환경 움직임으로 프레임을 살아 있게 하면서 주요 행동은 읽히게 할 수 있습니다. 도구가 시도할 수 있는 모든 움직임을 보여주는 것이 아니라 관객에게 한 가지 분명한 행동을 전달하는 것이 목적입니다.",
                        "더 단순한 버전에서 캐릭터, 카메라와 환경이 유지된 뒤에만 복잡도를 높이세요. 빠른 이동이 꼭 필요하면 사용할 수 있는 시작과 끝 자세를 가진 짧은 샷으로 나누세요. 완성된 OLI 쇼츠와 HARU 릴렉스 필름에서 이 절제를 확인할 수 있습니다."
                    ],
                    videos: [
                        {
                            src: "/videos/shorts/oli/oli-peaceful-swim.mp4",
                            poster: "/images/shorts/oli/oli-peaceful-swim-poster.png",
                            title: "OLI의 평화로운 수영",
                            caption: "불필요한 카메라 연기 없이 한 가지 차분한 동물 행동으로 장면을 완성한 사례입니다.",
                            presentation: "portrait"
                        }
                    ]
                }
            ],
            faqs: [
                {
                    question: "단순한 움직임은 정지 이미지를 뜻하나요?",
                    answer: "아니요. 한 가지 주요 행동을 분명하게 유지하면서 호흡, 눈 깜빡임, 물이나 불 같은 보조 움직임을 사용할 수 있습니다."
                },
                {
                    question: "빠른 행동은 언제 사용하나요?",
                    answer: "이야기에 꼭 필요하고 통제된 테스트에서 캐릭터, 신체, 카메라와 편집 지점이 안정될 때 사용합니다."
                }
            ],
            related: [
                {
                    label: "완성 쇼츠",
                    title: "OLI의 평화로운 수영",
                    href: "/ko/shorts/oli-peaceful-swim"
                },
                {
                    label: "관련 캐릭터",
                    title: "MILO 만나기",
                    href: "/ko/characters/milo"
                },
                {
                    label: "관련 가이드",
                    title: "HARU·RURU·MILO 캐릭터 일관성",
                    href: "/ko/insights/character-consistency-haru-ruru-milo"
                }
            ]
        }
    },
    "turning-short-scene-into-relaxing-video": {
        en: {
            ...shared,
            slug: "turning-short-scene-into-relaxing-video",
            eyebrow: "FourFeetz Relax Moments",
            title: "Turning a Short Scene Into a Relaxing Video",
            shortTitle: "Turning a Short Scene Into a Relaxing Video",
            description: "How FourFeetz shaped a short HARU fireplace scene into a four-minute relaxing video using restrained motion, clean loop points, CapCut edits and original sound.",
            hero: "/images/insights/studio-workflow/relaxing-video-loop-board.png",
            heroAlt: "Curved strip of calm puppy scene frames connected by a loop arrow, soft dissolve overlays and an ambience waveform",
            heroCaption: "A handcrafted scene strip visualizes compatible resting frames, a short dissolve, a returning loop and continuous ambience without imitating an editing program interface.",
            readTime: "9 min read",
            verdict: "A relaxing video is not made by repeating any attractive clip. The source needs a stable pose and environment, the loop needs a physically plausible handoff, and sound must support the join without pretending to fix a visual failure.",
            tags: [
                "Relaxing Video",
                "Loop Editing",
                "CapCut",
                "HARU"
            ],
            keywords: [
                "make relaxing AI video",
                "CapCut seamless loop",
                "HARU relaxing video",
                "short scene to long video"
            ],
            tools: [
                "Google Flow",
                "CapCut",
                "Suno"
            ],
            characters: [
                "HARU"
            ],
            sections: [
                {
                    id: "what-we-tested",
                    title: "What We Tested: Separate the Opening Action From the Resting Loop",
                    paragraphs: [
                        "HARU — Snowy Hearth Nap is a published 4 minute 04 second FourFeetz Relax Moments film. Its production record separates one sleepy yawn and head-lowering action from the later resting loop. That division mattered: the yawn creates a small story beat, while restrained breathing can repeat without making HARU perform the same obvious event every few seconds.",
                        "The approved First Shot fixed HARU’s visible age, collar, teddy bear, stone fireplace, closed winter window and warm light. The camera remained static. Snow was kept outside the closed window and fireplace motion stayed environmental, so the viewer could read the room as stable while HARU settled."
                    ],
                    images: [
                        {
                            src: "/images/works/haru-relax-moments-ep03/first-shot.webp",
                            alt: "Approved First Shot of HARU awake beside a teddy bear and fireplace",
                            caption: "The approved First Shot establishes every element that the opening action and later loop must preserve.",
                            aspect: "video"
                        },
                        {
                            src: "/images/works/haru-relax-moments-ep03/final-sleeping-shot.webp",
                            alt: "HARU sleeping beside the teddy bear in the final resting position",
                            caption: "The final sleeping position is calmer and more repeatable than the visible yawn that leads into it.",
                            aspect: "video"
                        }
                    ]
                },
                {
                    id: "what-went-wrong",
                    title: "What Went Wrong: Repeating an Event Instead of a State",
                    paragraphs: [
                        "A visible action such as a yawn, standing up or moving an object has a beginning and an end. Repeating it makes time reset in a way the viewer notices. Larger pose changes also risk a different face, shifted collar, moving teddy bear or altered fireplace geometry at every join.",
                        "A dissolve can soften small differences between compatible resting frames, but a long crossfade produces double eyes, doubled paws or a ghosted teddy bear. Audio can create a similar problem: a fireplace pop or strong musical accent at the loop boundary announces the restart even when the image is gentle."
                    ],
                    bullets: [
                        "Do not loop a story event as if it were a resting state.",
                        "Do not use a dissolve to hide a changed face or object.",
                        "Avoid distinctive sound events at the repeated boundary.",
                        "Check the closed window mask so snow never appears inside the room."
                    ]
                },
                {
                    id: "what-worked",
                    title: "What Worked: Trim, Short Dissolve and Sound Support in CapCut",
                    paragraphs: [
                        "CapCut was used for loop assembly, trimming to compatible breathing phases, testing short dissolves, keeping snowfall confined to the window area, mixing the original music beneath fireplace ambience and exporting the final film. We chose the shortest overlap that softened a valid join without creating visible duplication.",
                        "The edit could control timing, ordering, audio balance and the window composite. It could not repair a different HARU face, a collar jump or a changed teddy bear. A source clip with those failures was not promoted simply because a dissolve made the cut less obvious."
                    ],
                    table: {
                        title: "CapCut’s role and limit",
                        headers: [
                            "Task",
                            "Useful for",
                            "Not a fix for"
                        ],
                        rows: [
                            [
                                "Trim",
                                "Finding compatible breathing phases",
                                "Identity drift through the whole clip"
                            ],
                            [
                                "Short dissolve",
                                "Softening a small valid pose difference",
                                "Double eyes, paws or changed objects"
                            ],
                            [
                                "Sound mix",
                                "Supporting calm and masking audio clicks",
                                "A visible discontinuity"
                            ],
                            [
                                "Window mask",
                                "Keeping snow outside",
                                "Reconstructed room geometry"
                            ]
                        ]
                    }
                },
                {
                    id: "practical-takeaway",
                    title: "Practical Takeaway: Build a Calm State That Can Continue",
                    paragraphs: [
                        "Plan an opening beat and a separate repeatable state. The loop state should contain controlled cyclical motion such as breathing, firelight or distant snowfall and should avoid moving props to new positions. Compare the first and last seconds at normal speed and frame by frame, then listen for clicks or musical accents at the join.",
                        "The complete film is embedded below and linked from the FourFeetz video library. It is the result used to support these production notes; no viewing statistics or unverified performance claims are needed."
                    ],
                    videos: [
                        {
                            src: "/videos/films/haru-relax-moments-ep03/snowy-fireplace-nap.mp4",
                            poster: "/images/works/haru-relax-moments-ep03/first-shot.webp",
                            title: "HARU — Snowy Hearth Nap",
                            caption: "The published 4:04 FourFeetz Relax Moments film assembled from an opening action, restrained resting loop, original music, ambience and winter window composite."
                        }
                    ]
                }
            ],
            faqs: [
                {
                    question: "Can any short clip become a relaxing loop?",
                    answer: "No. The clip needs a stable environment, compatible start and end states, and motion that can repeat without resetting a visible event."
                },
                {
                    question: "What did CapCut do in this production?",
                    answer: "It handled trimming, loop assembly, short dissolve tests, window masking, sound mix and final delivery; it did not replace failed character or scene generation."
                }
            ],
            related: [
                {
                    label: "Watch the Film",
                    title: "HARU — Snowy Hearth Nap",
                    href: "/works/haru-snowy-hearth-nap"
                },
                {
                    label: "All Videos",
                    title: "FourFeetz Video Library",
                    href: "/videos"
                },
                {
                    label: "Related Guide",
                    title: "How We Keep HARU Relaxing Videos Calm",
                    href: "/insights/haru-relaxing-videos-calm-natural"
                }
            ]
        },
        ko: {
            ...koreanShared,
            slug: "turning-short-scene-into-relaxing-video",
            eyebrow: "FourFeetz Relax Moments",
            title: "짧은 장면을 릴렉스 영상으로 만드는 방법",
            shortTitle: "짧은 장면을 릴렉스 영상으로 만들기",
            description: "절제된 움직임, 깨끗한 반복 지점, CapCut 편집과 오리지널 사운드로 짧은 HARU 벽난로 장면을 4분대 릴렉스 영상으로 만든 과정입니다.",
            hero: "/images/insights/studio-workflow/relaxing-video-loop-board.png",
            heroAlt: "차분한 강아지 장면 스트립을 루프 화살표, 부드러운 디졸브 겹침과 앰비언스 파형으로 연결한 편집형 이미지",
            heroCaption: "실제 편집 프로그램 화면을 흉내 내지 않고 호환되는 휴식 프레임, 짧은 디졸브, 되돌아오는 루프와 이어지는 앰비언스를 장면 스트립으로 표현했습니다.",
            readTime: "약 9분",
            verdict: "보기 좋은 클립을 반복한다고 릴렉스 영상이 되지는 않습니다. 원본에 안정된 자세와 환경이 필요하고, 반복 지점은 물리적으로 이어져야 하며, 사운드는 시각적 실패를 감추지 않고 연결을 지지해야 합니다.",
            tags: [
                "릴렉스 영상",
                "루프 편집",
                "CapCut",
                "HARU"
            ],
            keywords: [
                "AI 릴렉스 영상 만들기",
                "CapCut 자연스러운 루프",
                "HARU 릴렉스 영상",
                "짧은 장면 롱폼 영상"
            ],
            tools: [
                "Google Flow",
                "CapCut",
                "Suno"
            ],
            characters: [
                "HARU"
            ],
            sections: [
                {
                    id: "what-we-tested",
                    title: "실제로 테스트한 것: 오프닝 행동과 휴식 루프 분리하기",
                    paragraphs: [
                        "HARU — Snowy Hearth Nap은 공개된 4분 04초 길이의 FourFeetz Relax Moments 영상입니다. 제작 기록에서는 졸린 하품과 머리를 내리는 한 가지 행동을 이후의 휴식 루프와 분리했습니다. 하품은 작은 이야기 장면을 만들지만 절제된 호흡은 몇 초마다 같은 사건을 다시 연기하지 않고 반복할 수 있습니다.",
                        "승인된 First Shot에서 HARU의 나이 인상, 목걸이, 곰인형, 돌 벽난로, 닫힌 겨울 창문과 따뜻한 빛을 정했습니다. 카메라는 고정했습니다. 눈은 닫힌 창문 밖에만 두고 불꽃 움직임은 환경 요소로 유지해 HARU가 잠드는 동안 방이 안정된 공간으로 보이게 했습니다."
                    ],
                    images: [
                        {
                            src: "/images/works/haru-relax-moments-ep03/first-shot.webp",
                            alt: "곰인형과 벽난로 옆에서 깨어 있는 HARU의 승인된 First Shot",
                            caption: "승인된 First Shot이 오프닝 행동과 이후 반복에서 유지할 모든 요소를 정합니다.",
                            aspect: "video"
                        },
                        {
                            src: "/images/works/haru-relax-moments-ep03/final-sleeping-shot.webp",
                            alt: "마지막 휴식 자세로 곰인형 옆에서 잠든 HARU",
                            caption: "마지막 수면 자세는 앞의 하품보다 차분하고 반복하기 쉽습니다.",
                            aspect: "video"
                        }
                    ]
                },
                {
                    id: "what-went-wrong",
                    title: "문제가 생긴 방식: 상태가 아니라 사건을 반복하기",
                    paragraphs: [
                        "하품, 일어서기 또는 물건 옮기기 같은 눈에 띄는 행동에는 시작과 끝이 있습니다. 반복하면 시간이 초기화되는 것이 보입니다. 큰 자세 변화는 접합부마다 얼굴, 목걸이, 곰인형 또는 벽난로 구조가 달라질 위험도 높입니다.",
                        "디졸브는 호환되는 휴식 프레임의 작은 차이를 부드럽게 할 수 있지만 길게 겹치면 눈, 발이나 곰인형이 이중으로 보입니다. 벽난로의 강한 팝이나 반복 경계의 음악 악센트도 이미지가 부드러워도 재시작을 알려 줍니다."
                    ],
                    bullets: [
                        "이야기 사건을 휴식 상태처럼 반복하지 않습니다.",
                        "달라진 얼굴이나 물체를 디졸브로 숨기지 않습니다.",
                        "반복 경계에 뚜렷한 소리 사건을 피합니다.",
                        "닫힌 창문 마스크를 확인해 실내에 눈이 나타나지 않게 합니다."
                    ]
                },
                {
                    id: "what-worked",
                    title: "효과가 있었던 방법: CapCut의 자르기·짧은 디졸브·사운드 보완",
                    paragraphs: [
                        "CapCut에서는 호환되는 호흡 단계에 맞춘 자르기, 루프 조립, 짧은 디졸브 테스트, 창문 영역에만 눈을 두는 마스킹, 벽난로 앰비언스 아래 오리지널 음악 믹스와 최종 내보내기를 진행했습니다. 눈에 띄는 중복 없이 유효한 연결을 부드럽게 하는 가장 짧은 겹침을 선택했습니다.",
                        "편집은 타이밍, 순서, 오디오 균형과 창문 합성을 통제할 수 있습니다. 달라진 HARU 얼굴, 목걸이 점프나 바뀐 곰인형은 고칠 수 없습니다. 이런 문제가 있는 원본을 디졸브로 덜 보이게 했다는 이유로 사용하지 않았습니다."
                    ],
                    table: {
                        title: "CapCut의 역할과 한계",
                        headers: [
                            "작업",
                            "도움이 되는 범위",
                            "고칠 수 없는 것"
                        ],
                        rows: [
                            [
                                "자르기",
                                "호환되는 호흡 단계 찾기",
                                "클립 전체의 정체성 흔들림"
                            ],
                            [
                                "짧은 디졸브",
                                "유효한 작은 자세 차이 완화",
                                "이중 눈·발 또는 바뀐 물체"
                            ],
                            [
                                "사운드 믹스",
                                "차분함과 오디오 클릭 보완",
                                "눈에 보이는 불연속"
                            ],
                            [
                                "창문 마스크",
                                "눈을 실외에 유지",
                                "재구성된 방 구조"
                            ]
                        ]
                    }
                },
                {
                    id: "practical-takeaway",
                    title: "실전 핵심 정리: 계속될 수 있는 차분한 상태 만들기",
                    paragraphs: [
                        "오프닝 장면과 별도의 반복 가능한 상태를 기획하세요. 루프 상태에는 호흡, 불빛이나 먼 눈처럼 통제된 순환 움직임을 두고 소품이 새 위치로 이동하지 않게 합니다. 처음과 마지막 몇 초를 정상 속도와 프레임 단위로 비교한 뒤 접합부의 클릭이나 음악 악센트를 들어봅니다.",
                        "아래에 전체 영상을 직접 넣고 FourFeetz 영상 라이브러리와 연결했습니다. 이 제작 노트의 근거는 실제 완성 결과이며 조회 수나 확인할 수 없는 성과 주장은 사용하지 않습니다."
                    ],
                    videos: [
                        {
                            src: "/videos/films/haru-relax-moments-ep03/snowy-fireplace-nap.mp4",
                            poster: "/images/works/haru-relax-moments-ep03/first-shot.webp",
                            title: "HARU — Snowy Hearth Nap",
                            caption: "오프닝 행동, 절제된 휴식 루프, 오리지널 음악, 앰비언스와 겨울 창문 합성으로 완성한 4분 04초 FourFeetz Relax Moments 영상입니다."
                        }
                    ]
                }
            ],
            faqs: [
                {
                    question: "모든 짧은 클립을 릴렉스 루프로 만들 수 있나요?",
                    answer: "아니요. 안정된 환경, 호환되는 시작과 끝 상태, 눈에 띄는 사건을 초기화하지 않고 반복할 수 있는 움직임이 필요합니다."
                },
                {
                    question: "이 제작에서 CapCut은 무엇을 했나요?",
                    answer: "자르기, 루프 조립, 짧은 디졸브 테스트, 창문 마스킹, 사운드 믹스와 최종 전달을 담당했으며 실패한 캐릭터나 장면 생성을 대신하지 않았습니다."
                }
            ],
            related: [
                {
                    label: "완성 영상",
                    title: "HARU — Snowy Hearth Nap",
                    href: "/ko/films/haru-snowy-hearth-nap"
                },
                {
                    label: "전체 영상",
                    title: "FourFeetz 영상 라이브러리",
                    href: "/ko/videos"
                },
                {
                    label: "관련 가이드",
                    title: "HARU 릴렉스 영상을 차분하게 만드는 방법",
                    href: "/ko/insights/haru-relaxing-videos-calm-natural"
                }
            ]
        }
    },
    "what-we-keep-private-character-production": {
        en: {
            ...shared,
            slug: "what-we-keep-private-character-production",
            eyebrow: "FourFeetz Studio Policy",
            title: "What We Keep Private in Our Character Production Process",
            shortTitle: "What We Keep Private in Character Production",
            description: "Why FourFeetz keeps character master prompts and internal production assets private while sharing useful review principles, production evidence and finished results.",
            hero: "/images/insights/studio-workflow/private-character-studio-archive.png",
            heroAlt: "Walnut studio archive divided between public finished artwork and closed burgundy and green production folios",
            heroCaption: "Public presentation pieces remain visible while closed, blank archival folios represent protected studio materials; no prompt, setting or private document content appears.",
            readTime: "7 min read",
            verdict: "FourFeetz separates teachable production principles from proprietary character assets. Visitors can learn how to define a scene, review identity and judge a finished result without receiving the master prompts or internal systems that maintain the studio’s character IP.",
            tags: [
                "Character IP",
                "Production Policy",
                "Character Consistency",
                "Studio Practice"
            ],
            keywords: [
                "private AI character prompts",
                "character IP production",
                "FourFeetz character assets",
                "responsible production sharing"
            ],
            tools: [],
            characters: [
                "HARU",
                "OLI",
                "MILO"
            ],
            sections: [
                {
                    id: "what-we-tested",
                    title: "What We Tested: What Actually Helps Another Creator",
                    paragraphs: [
                        "A complete character prompt may look like the most direct educational material, but it answers how to reproduce one protected design rather than how to make better production decisions. FourFeetz instead publishes real First Shots, finished videos, selected production frames, checklists and specific failure descriptions. These materials let a visitor see what the scene had to preserve and what survived the edit.",
                        "The public HARU face and character images are used as visible examples of silhouette, age, coat, ears and expression. They do not include the complete internal character bible, master prompt, weighting logic, generation history or latest settings. The distinction lets the site remain useful without turning original character identity into a downloadable recipe."
                    ],
                    images: [
                        {
                            src: "/images/insights/haru-official-face-pack.png",
                            alt: "Public HARU face reference showing consistent ears, eyes, muzzle and puppy proportions",
                            caption: "A public-facing HARU reference can teach what to inspect while the complete internal production system remains private.",
                            fit: "contain",
                            aspect: "landscape"
                        }
                    ]
                },
                {
                    id: "what-went-wrong",
                    title: "What Went Wrong: Confusing Transparency With Full Asset Release",
                    paragraphs: [
                        "Listing every setting can create false certainty because tools, models and interfaces change. It can also expose the exact combination used to maintain an original character. More detail is not automatically more honest when the detail is volatile, private or disconnected from a finished result.",
                        "The opposite extreme is also weak: saying only that a tool was used gives the visitor no practical knowledge. FourFeetz avoids both ends by naming the production question, showing an actual frame or film where possible, describing the visible failure and explaining the acceptance or rejection decision."
                    ],
                    bullets: [
                        "Private: character master prompts and complete prompt chains",
                        "Private: internal character bibles, weights and latest core settings",
                        "Private: unreleased story and production assets",
                        "Public: general planning, motion and review principles",
                        "Public: selected real frames, finished films and honest limitations"
                    ]
                },
                {
                    id: "what-worked",
                    title: "What Worked: Share Decisions and Evidence",
                    paragraphs: [
                        "A visitor can learn to separate identity facts from shot facts, choose one action, protect the vertical safe area, inspect paws and accessories, compare edit joins and reject a structurally failed clip. None of those lessons requires the HARU master prompt. They are portable production principles that can be applied to an original character of the visitor’s own.",
                        "FourFeetz supports an experience claim with a site asset: a published video, a character page, a production frame or a documented tool role. When a number, result or behind-the-scenes record is not available, we do not invent it. This keeps the studio record useful for viewers and defensible as the catalog grows."
                    ],
                    table: {
                        title: "The public/private boundary",
                        headers: [
                            "Material",
                            "Status",
                            "What visitors receive instead"
                        ],
                        rows: [
                            [
                                "Character master prompt",
                                "Private",
                                "Identity review criteria"
                            ],
                            [
                                "Internal character bible",
                                "Private",
                                "Public character page and selected references"
                            ],
                            [
                                "Latest core settings",
                                "Private and changeable",
                                "Tool role, limitation and visible result"
                            ],
                            [
                                "Finished films and shorts",
                                "Public",
                                "Direct playback and project records"
                            ],
                            [
                                "Production lessons",
                                "Public",
                                "Test, failure, working choice and takeaway"
                            ]
                        ]
                    }
                },
                {
                    id: "practical-takeaway",
                    title: "Practical Takeaway: Protect the Recipe, Explain the Judgment",
                    paragraphs: [
                        "Creators can document their own work with the same boundary. Show the brief, approved public reference, failure category, revision decision and finished output. Keep any asset that would directly reproduce a protected character, unreleased story or current competitive workflow in the private production archive.",
                        "For FourFeetz, this boundary helps manage original character IP and quality across HARU, OLI, MILO and the wider cast. Character pages establish the public identity, Videos show the released result, and Insights explain the transferable layer of the experience."
                    ],
                    images: [
                        {
                            src: "/images/characters/haru/portrait.png",
                            alt: "Public portrait of HARU, the first original FourFeetz character",
                            caption: "The public character page establishes HARU’s visible identity without exposing the studio’s complete character production package.",
                            fit: "contain"
                        },
                        {
                            src: "/images/characters/oli/portrait.png",
                            alt: "Public portrait of OLI, an original FourFeetz otter character",
                            caption: "Different body types need different review priorities, while the internal character package remains protected.",
                            fit: "contain"
                        }
                    ]
                }
            ],
            faqs: [
                {
                    question: "Does FourFeetz share complete character prompts?",
                    answer: "No. Character-specific master prompts, complete internal bibles and current core settings are proprietary production assets."
                },
                {
                    question: "What can visitors learn instead?",
                    answer: "The site shares planning methods, visible review criteria, real production problems, selected frames, finished videos and practical acceptance decisions."
                }
            ],
            related: [
                {
                    label: "About the Studio",
                    title: "About FourFeetz Studios",
                    href: "/about"
                },
                {
                    label: "Character Identity",
                    title: "Meet HARU",
                    href: "/characters/haru"
                },
                {
                    label: "Related Guide",
                    title: "How HARU Was Created",
                    href: "/insights/how-haru-was-created"
                },
                {
                    label: "Finished Work",
                    title: "Watch FourFeetz Videos",
                    href: "/videos"
                }
            ]
        },
        ko: {
            ...koreanShared,
            slug: "what-we-keep-private-character-production",
            eyebrow: "FourFeetz 스튜디오 정책",
            title: "캐릭터 제작 과정에서 비공개로 관리하는 것",
            shortTitle: "캐릭터 제작에서 비공개로 관리하는 것",
            description: "FourFeetz가 캐릭터 마스터 프롬프트와 내부 제작 자산은 보호하면서 유용한 검토 원칙, 제작 근거와 완성 결과를 공개하는 이유입니다.",
            hero: "/images/insights/studio-workflow/private-character-studio-archive.png",
            heroAlt: "공개된 완성 작품과 닫힌 버건디·녹색 제작 폴더 영역을 나눈 월넛 스튜디오 아카이브",
            heroCaption: "공개 가능한 완성 결과는 보이게 두고 보호하는 제작 자산은 내용이 없는 닫힌 보관 폴더로 표현했으며 프롬프트, 설정이나 비공개 문서는 노출하지 않았습니다.",
            readTime: "약 7분",
            verdict: "FourFeetz는 배울 수 있는 제작 원칙과 독점적인 캐릭터 자산을 구분합니다. 방문자는 스튜디오의 캐릭터 IP를 유지하는 마스터 프롬프트나 내부 시스템 없이도 장면 정의, 정체성 검토와 완성 결과 판단을 배울 수 있습니다.",
            tags: [
                "캐릭터 IP",
                "제작 정책",
                "캐릭터 일관성",
                "스튜디오 운영"
            ],
            keywords: [
                "비공개 AI 캐릭터 프롬프트",
                "캐릭터 IP 제작",
                "FourFeetz 캐릭터 자산",
                "책임 있는 제작 공유"
            ],
            tools: [],
            characters: [
                "HARU",
                "OLI",
                "MILO"
            ],
            sections: [
                {
                    id: "what-we-tested",
                    title: "실제로 확인한 것: 다른 제작자에게 실제로 도움이 되는 정보",
                    paragraphs: [
                        "완성 캐릭터 프롬프트가 가장 직접적인 교육 자료처럼 보일 수 있지만, 더 나은 제작 판단보다 보호된 디자인 하나를 재현하는 방법에 답합니다. FourFeetz는 대신 실제 First Shot, 완성 영상, 선별한 제작 프레임, 체크리스트와 구체적인 실패 설명을 공개합니다. 방문자는 장면에서 무엇을 지켜야 했고 무엇이 편집을 통과했는지 볼 수 있습니다.",
                        "공개된 HARU 얼굴과 캐릭터 이미지는 실루엣, 나이, 털, 귀와 표정을 설명하는 시각적 사례로 사용합니다. 완전한 내부 캐릭터 바이블, 마스터 프롬프트, 가중치, 생성 이력이나 최신 설정은 포함하지 않습니다. 이 구분은 사이트를 유용하게 유지하면서 오리지널 캐릭터 정체성을 다운로드 가능한 조리법으로 만들지 않습니다."
                    ],
                    images: [
                        {
                            src: "/images/insights/haru-official-face-pack.png",
                            alt: "귀, 눈, 주둥이와 강아지 비율이 일관된 공개 HARU 얼굴 참고",
                            caption: "공개 HARU 레퍼런스로 검토 대상을 가르칠 수 있지만 완전한 내부 제작 체계는 비공개로 유지합니다.",
                            fit: "contain",
                            aspect: "landscape"
                        }
                    ]
                },
                {
                    id: "what-went-wrong",
                    title: "문제가 되는 방식: 투명성과 전체 자산 공개를 혼동하기",
                    paragraphs: [
                        "모든 설정을 나열하면 도구, 모델과 화면이 바뀌기 때문에 거짓 확실성을 만들 수 있습니다. 오리지널 캐릭터를 유지하는 정확한 조합을 노출할 수도 있습니다. 정보가 변하기 쉽고 비공개이며 완성 결과와 연결되지 않았다면 세부사항이 많다고 더 정직한 것은 아닙니다.",
                        "반대로 도구를 사용했다고만 말하면 실용적인 지식이 없습니다. FourFeetz는 제작 질문을 밝히고, 가능한 경우 실제 프레임이나 영상을 보여주며, 눈에 보이는 실패와 승인 또는 거절 판단을 설명해 두 극단을 피합니다."
                    ],
                    bullets: [
                        "비공개: 캐릭터 마스터 프롬프트와 전체 프롬프트 체인",
                        "비공개: 내부 캐릭터 바이블, 가중치와 최신 핵심 설정",
                        "비공개: 공개 전 이야기와 제작 자산",
                        "공개: 일반적인 기획, 움직임과 검토 원칙",
                        "공개: 선별한 실제 프레임, 완성 영상과 솔직한 한계"
                    ]
                },
                {
                    id: "what-worked",
                    title: "효과가 있었던 방법: 판단과 근거를 공유하기",
                    paragraphs: [
                        "방문자는 정체성 정보와 샷 정보를 구분하고, 한 가지 행동을 고르고, 세로 안전 영역을 보호하고, 발과 장식을 확인하며, 편집 접합부를 비교하고 구조적으로 실패한 클립을 거절하는 방법을 배울 수 있습니다. 이런 교훈에는 HARU 마스터 프롬프트가 필요하지 않으며 자신의 오리지널 캐릭터에 적용할 수 있습니다.",
                        "FourFeetz는 경험을 말할 때 공개 영상, 캐릭터 페이지, 제작 프레임이나 기록된 도구 역할 같은 사이트 자산으로 뒷받침합니다. 수치, 결과나 비하인드 기록을 확인할 수 없을 때는 만들지 않습니다. 스튜디오 기록이 늘어나도 방문자에게 유용하고 검증 가능한 상태를 유지하는 방법입니다."
                    ],
                    table: {
                        title: "공개와 비공개의 경계",
                        headers: [
                            "자료",
                            "상태",
                            "대신 공개하는 것"
                        ],
                        rows: [
                            [
                                "캐릭터 마스터 프롬프트",
                                "비공개",
                                "정체성 검토 기준"
                            ],
                            [
                                "내부 캐릭터 바이블",
                                "비공개",
                                "공개 캐릭터 페이지와 선별 레퍼런스"
                            ],
                            [
                                "최신 핵심 설정",
                                "비공개·변경 가능",
                                "도구 역할, 한계와 눈에 보이는 결과"
                            ],
                            [
                                "완성 필름과 쇼츠",
                                "공개",
                                "직접 재생과 작품 기록"
                            ],
                            [
                                "제작 교훈",
                                "공개",
                                "테스트, 실패, 효과가 있던 선택과 핵심 정리"
                            ]
                        ]
                    }
                },
                {
                    id: "practical-takeaway",
                    title: "실전 핵심 정리: 조리법은 보호하고 판단은 설명하기",
                    paragraphs: [
                        "자신의 작업도 같은 경계로 기록할 수 있습니다. 기획 의도, 승인된 공개 레퍼런스, 실패 유형, 수정 판단과 완성 결과를 보여주세요. 보호된 캐릭터, 공개 전 이야기나 현재 경쟁력 있는 제작 흐름을 직접 재현할 수 있는 자산은 비공개 제작 보관소에 두세요.",
                        "FourFeetz에서는 이 경계가 HARU, OLI, MILO와 전체 캐릭터의 IP와 품질을 관리하는 데 도움이 됩니다. 캐릭터 페이지는 공개 정체성을 정하고, 영상은 공개 결과를 보여주며, 인사이트는 경험에서 옮겨갈 수 있는 원칙을 설명합니다."
                    ],
                    images: [
                        {
                            src: "/images/characters/haru/portrait.png",
                            alt: "FourFeetz의 첫 오리지널 캐릭터 HARU 공개 초상",
                            caption: "공개 캐릭터 페이지는 스튜디오의 전체 캐릭터 제작 패키지를 노출하지 않고 HARU의 시각적 정체성을 정합니다.",
                            fit: "contain"
                        },
                        {
                            src: "/images/characters/oli/portrait.png",
                            alt: "FourFeetz 오리지널 수달 캐릭터 OLI 공개 초상",
                            caption: "서로 다른 체형에는 다른 검토 우선순위가 필요하지만 내부 캐릭터 패키지는 보호됩니다.",
                            fit: "contain"
                        }
                    ]
                }
            ],
            faqs: [
                {
                    question: "FourFeetz는 완성된 캐릭터 프롬프트를 공유하나요?",
                    answer: "아니요. 캐릭터별 마스터 프롬프트, 완전한 내부 바이블과 현재 핵심 설정은 독점 제작 자산입니다."
                },
                {
                    question: "방문자는 대신 무엇을 배울 수 있나요?",
                    answer: "기획 방법, 눈에 보이는 검토 기준, 실제 제작 문제, 선별 프레임, 완성 영상과 실용적인 승인 판단을 공개합니다."
                }
            ],
            related: [
                {
                    label: "스튜디오 소개",
                    title: "FourFeetz Studios 소개",
                    href: "/ko/about"
                },
                {
                    label: "캐릭터 정체성",
                    title: "HARU 만나기",
                    href: "/ko/characters/haru"
                },
                {
                    label: "영문 가이드",
                    title: "HARU 제작 과정",
                    href: "/insights/how-haru-was-created"
                },
                {
                    label: "완성 작품",
                    title: "FourFeetz 영상 보기",
                    href: "/ko/videos"
                }
            ]
        }
    }
};
}),
"[project]/lib/toolNewsInsights.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createToolNewsMetadata",
    ()=>createToolNewsMetadata,
    "getToolNewsInsight",
    ()=>getToolNewsInsight,
    "toolNewsInsights",
    ()=>toolNewsInsights
]);
const toolNewsInsights = {
    "runway-dev-ai-media-platform": {
        slug: "runway-dev-ai-media-platform",
        title: "Runway Dev Launches a Unified AI Media Platform: What Production Teams Should Verify",
        shortTitle: "Runway Dev: Production Reality Check",
        description: "Runway Dev combines image, video, audio, workflows and real-time characters behind one developer platform. We separate the confirmed launch details from the production questions still unanswered.",
        category: "Tools",
        hero: "/images/insights/news/runway-dev-workflow.png",
        publishedAt: "2026-07-26",
        updatedAt: "2026-07-26",
        readTime: "8 min read",
        tags: [
            "TOOLS",
            "AI VIDEO",
            "WORKFLOW",
            "DEVELOPERS"
        ],
        keywords: [
            "Runway Dev",
            "AI media API",
            "Runway Workflows",
            "AI video API",
            "creative automation"
        ],
        tools: [
            "Runway Dev",
            "Gen-4.5",
            "Aleph 2.0",
            "Act-Two"
        ],
        source: {
            publisher: "Runway",
            title: "Introducing Runway Dev",
            publishedAt: "2026-07-08",
            url: "https://runway.com/news/company-news/introducing-runway-dev"
        },
        verdict: "The important shift is not another model release. It is the packaging of multiple media models, reusable Recipes, custom Workflows and interactive Characters behind one production surface. That can reduce integration work, but it does not remove the need for asset review, cost controls, fallback paths and model-specific quality tests.",
        confirmed: [
            "Runway Dev launched as a developer and enterprise platform for image, video, audio and real-time character models.",
            "The launch includes Runway models such as Gen-4.5, Aleph 2.0 and Act-Two alongside selected third-party models.",
            "Recipes provide pre-built endpoints for tasks including ad localization, product ads, product swaps and multi-shot video.",
            "Custom Workflows can combine models and tasks, then expose the result through a private API endpoint.",
            "Runway states that the service includes spend controls, content moderation, SOC 2 Type II compliance, IP indemnification and a 99.9% uptime target."
        ],
        notYetProven: [
            "A single API does not guarantee identical prompting, seed behavior, resolution options or revision controls across models.",
            "Vendor-reported scale and savings are not a substitute for an independent cost-per-approved-asset test.",
            "Day-zero model access can reduce integration delay while increasing the need for version pinning and regression review.",
            "Pre-built Recipes may be efficient for common outcomes but can hide decisions that matter to character continuity and editorial control."
        ],
        sections: [
            {
                id: "what-changed",
                title: "What Changed on July 8",
                paragraphs: [
                    "Runway Dev moves Runway beyond a single creative application and toward an infrastructure layer for AI media. The launch announcement describes four main surfaces: Models, Recipes, Workflows and Characters. Models provide access to first-party and selected third-party systems. Recipes wrap common production outcomes into pre-built endpoints. Workflows let a team assemble a private multi-step pipeline. Characters add real-time avatars with voice, tool calling and a knowledge base.",
                    "For a small studio, the practical attraction is consolidation. A pipeline that previously called separate image, video, voice and orchestration vendors may be managed through one account, one billing surface and fewer integration contracts. The operational question is whether that convenience survives a real project with version changes, failed jobs, review loops and mixed delivery formats."
                ],
                bullets: [
                    "The product is available now, according to Runway.",
                    "Models can be swapped through the platform, but every swap still needs a quality regression test.",
                    "Workflows are reusable production graphs, not a replacement for editorial approval.",
                    "Characters expand the platform from generated assets into interactive experiences."
                ]
            },
            {
                id: "fourfeetz-impact",
                title: "What It Could Mean for FourFeetz",
                paragraphs: [
                    "A FourFeetz-style workflow contains repeatable steps that are good candidates for automation: validating file dimensions, generating low-cost motion tests, producing review sheets, preparing vertical variants and recording model metadata. Those steps have clear inputs and observable outputs. Final character approval, story rhythm and emotional performance should remain explicit human gates.",
                    "The strongest potential use is not a fully automatic film. It is a controlled production service that can run a named recipe, attach the source reference and settings, return the output to a review queue and stop before publishing. That boundary keeps automation useful without turning one bad generation into dozens of downstream assets."
                ]
            },
            {
                id: "risk-model",
                title: "The New Risk Is Workflow Lock-In",
                paragraphs: [
                    "When many models sit behind one vendor surface, switching looks easy at the API level. Production switching is harder. Prompt interpretation, aspect ratios, audio behavior, safety filters, latency and edit controls can differ. A one-line model change may require a full visual and contractual review.",
                    "Teams should keep an internal asset manifest outside the platform: source references, model and version, recipe or workflow revision, cost, output checksum, approval status and delivery destination. If the platform changes, that record preserves what was made and why it was accepted."
                ],
                bullets: [
                    "Pin model and workflow versions where the platform allows it.",
                    "Define a fallback for time-sensitive renders and unavailable models.",
                    "Measure cost per approved asset, not cost per API call.",
                    "Test data-retention and no-training terms against the exact account plan and model provider."
                ]
            },
            {
                id: "production-test",
                title: "A Sensible First Production Test",
                paragraphs: [
                    "Start with one low-risk deliverable: a five-shot storyboard-to-preview workflow using approved references and non-confidential assets. Compare the automated result with the current manual path. Record setup time, failed jobs, review time, continuity defects, accepted outputs and total spend.",
                    "Do not begin with the hero film or an automated publishing step. The goal of the first test is to discover where orchestration saves time and where it hides important choices. A successful pilot should make rejection reasons easier to trace, not merely generate more files."
                ]
            }
        ],
        checklist: [
            "Confirm live model availability, regional access and pricing in the Runway Dev dashboard.",
            "Test one Recipe and one custom Workflow with the same approved source assets.",
            "Record model versions, workflow revisions, cost and rejection reasons.",
            "Verify retention, training, indemnification and third-party provider terms for the intended plan.",
            "Keep final approval and publishing outside the automated pipeline."
        ]
    },
    "adobe-firefly-agentic-studio": {
        slug: "adobe-firefly-agentic-studio",
        title: "Adobe Firefly Adds Agentic Creative Workflows: The Useful Features and the Open Questions",
        shortTitle: "Adobe Firefly Agentic Studio",
        description: "Adobe is connecting storyboards, video generation, Quick Cut and reusable project context inside Firefly. Here is what is confirmed, what remains in beta and what creators should test first.",
        category: "Workflow",
        hero: "/images/insights/news/firefly-agentic-studio.png",
        publishedAt: "2026-07-26",
        updatedAt: "2026-07-26",
        readTime: "8 min read",
        tags: [
            "WORKFLOW",
            "TOOLS",
            "AI VIDEO",
            "DESIGN"
        ],
        keywords: [
            "Adobe Firefly",
            "Firefly AI Assistant",
            "agentic creativity",
            "Quick Cut",
            "AI storyboard"
        ],
        tools: [
            "Adobe Firefly",
            "Firefly AI Assistant",
            "Premiere",
            "Frame.io"
        ],
        source: {
            publisher: "Adobe",
            title: "Adobe Firefly introduces new agentic capabilities and an upgraded creative AI studio",
            publishedAt: "2026-06-18",
            url: "https://blog.adobe.com/en/publish/2026/06/18/adobe-firefly-introduces-new-agentic-capabilities-and-an-upgraded-creative-ai-studio-built-for-the-way-you-work"
        },
        verdict: "Adobe's update is significant because it targets the space between generation and finishing: storyboards, first cuts, reusable assets and persistent project context. The most production-relevant features are also split across public beta and private beta, so creators should evaluate the available workflow rather than assume the full studio vision is shipping today.",
        confirmed: [
            "Firefly AI Assistant gained skills for short product video, storyboard creation, storyboard-to-video and Quick Cut.",
            "Adobe says the assistant can search assets with natural language, remember workflow preferences and support collaboration.",
            "The upgraded Firefly studio preview includes Elements for reusable characters, locations and objects.",
            "Projects are designed to keep assets, generations and creative context together across sessions.",
            "The upgraded unified studio, including Elements and Projects, is in private beta through a waitlist."
        ],
        notYetProven: [
            "A reusable Element does not automatically guarantee character identity across every camera angle, model and video duration.",
            "Quick Cut can accelerate assembly, but edit quality depends on shot intent, coverage, handles, audio and the acceptance criteria used.",
            "Persistent context can improve continuity while also carrying a weak reference or wrong decision into later generations.",
            "Private-beta capabilities, limits and availability may change before broad release."
        ],
        sections: [
            {
                id: "what-changed",
                title: "From Prompt Box to Production Workspace",
                paragraphs: [
                    "The June update positions Firefly as a connected creative studio rather than a collection of generators. Adobe announced new AI Assistant skills for building storyboards, generating video from those boards, creating short product videos and assembling footage with Quick Cut. The broader studio preview connects ideation, generation and editing while preserving project context.",
                    "That direction matters because creative work rarely fails at the first image. It fails in the handoffs: references are lost, filenames multiply, a selected character changes, a rough cut has no clean handles or the final delivery requires a different format. A workspace that remembers approved assets and keeps generation near the edit can reduce those handoff costs."
                ]
            },
            {
                id: "elements-projects",
                title: "Elements and Projects Address the Right Problem",
                paragraphs: [
                    "Elements is designed for reusable characters, locations and objects. Projects keeps assets, generations and context together. For episodic character work, those are more valuable ideas than another isolated prompt enhancement. They create a place to distinguish an approved identity asset from an attractive experiment.",
                    "The caution is that reuse is not the same as consistency. A production still needs neutral references, angle coverage, version labels and rejection rules. If an unstable image becomes a reusable Element, persistent context can repeat the defect efficiently. The approval gate must come before reuse."
                ],
                bullets: [
                    "Label reusable assets by purpose: identity, expression, location, prop or lighting reference.",
                    "Promote only approved assets into the reusable set.",
                    "Keep deprecated references visible but unavailable to new generations.",
                    "Review continuity at thumbnail size and full resolution."
                ]
            },
            {
                id: "quick-cut",
                title: "Quick Cut Is a Starting Point, Not Picture Lock",
                paragraphs: [
                    "Automatic assembly is useful when it turns raw material into something a human can judge sooner. A first cut can expose missing coverage, repeated actions and weak transitions before more expensive finishing begins. It is less useful when the team treats the generated structure as a final editorial decision.",
                    "For FourFeetz, a good automated rough cut would preserve shot labels, source filenames and enough handles for revision. It would not add music, speed changes or transitions that obscure the original performance before review. The output should make decisions clearer, not merely look polished."
                ]
            },
            {
                id: "beta-reality",
                title: "Public Beta and Private Beta Need Different Expectations",
                paragraphs: [
                    "Adobe's announcement combines currently available AI Assistant updates with a private-beta studio preview. Creators should separate what they can test today from what is still a product direction. Availability, model access, export behavior, storage and collaboration rules can vary by account and region.",
                    "A fair evaluation starts with the live interface. Capture the features available on the account, the models used, the export formats and the project state that survives between sessions. Then compare those facts with the announced workflow before designing a production dependency around it."
                ]
            },
            {
                id: "fourfeetz-test",
                title: "The FourFeetz Test We Would Run First",
                paragraphs: [
                    "Use one short, low-risk sequence with an approved character sheet, six storyboard beats and known delivery formats. Build the board, generate only low-cost previews, create a Quick Cut and check whether the same approved references remain easy to find and reuse after revisions.",
                    "Score the test on continuity, retrieval speed, edit transparency, export quality and the number of manual handoffs removed. The platform is valuable if the team reaches a better decision with fewer context losses. Generation volume alone is not a success metric."
                ]
            }
        ],
        checklist: [
            "Confirm which AI Assistant and studio features are active on the current account.",
            "Test storyboard-to-video with approved, non-conflicting character references.",
            "Review whether Quick Cut preserves filenames, handles and shot intent.",
            "Promote only approved references into Elements or other reusable collections.",
            "Document what persists across sessions and what must be backed up externally."
        ]
    },
    "elevenlabs-music-v2-references": {
        slug: "elevenlabs-music-v2-references",
        title: "ElevenLabs Music v2 Adds Reference Tracks: Better Sound Control, New Rights Questions",
        shortTitle: "ElevenLabs Music v2 References",
        description: "ElevenLabs now lets creators steer Music v2 with an uploaded reference track. We examine the new control surface, its copyright checks and the production tests a character-driven studio should run first.",
        category: "AI Music",
        hero: "/images/insights/news/elevenlabs-music-v2-references.svg",
        publishedAt: "2026-07-27",
        updatedAt: "2026-07-27",
        readTime: "8 min read",
        tags: [
            "AI MUSIC",
            "TOOLS",
            "WORKFLOW",
            "RIGHTS"
        ],
        keywords: [
            "ElevenLabs Music v2",
            "reference track",
            "AI music",
            "sonic identity",
            "music copyright"
        ],
        tools: [
            "ElevenMusic",
            "ElevenCreative",
            "ElevenAPI",
            "Music v2"
        ],
        source: {
            publisher: "ElevenLabs",
            title: "Introducing References: sound control for Music v2",
            publishedAt: "2026-07-23",
            url: "https://elevenlabs.io/blog/introducing-references-sound-control-for-music-v2"
        },
        verdict: "Reference-guided music is useful when a team owns a clear sonic identity that text prompts cannot describe reliably. The feature can narrow iteration, but it should not turn a finished commercial song into an unexamined prompt. FourFeetz would begin with studio-owned themes, document every input and compare musical similarity before approving any generated cue.",
        confirmed: [
            "Music v2 can use an uploaded track to guide style, instrumentation and overall feel.",
            "A reference can be combined with a text prompt or used as the primary direction on its own.",
            "Reference uploads can range from 10 seconds to 5 minutes.",
            "References is available in ElevenMusic, ElevenCreative and through ElevenAPI.",
            "ElevenLabs says every uploaded reference passes a copyright check and tracks matching recordings owned by others cannot be used."
        ],
        notYetProven: [
            "A passed upload check does not by itself establish that every generated result is safe for every market, platform or use.",
            "Matching the feel of a reference does not guarantee a stable recurring motif, arrangement or mix across multiple generations.",
            "The announcement does not publish independent measurements for similarity, false positives or false negatives in the copyright check.",
            "Reference guidance may preserve unwanted production traits such as a crowded mix, weak edit points or frequency conflicts with dialogue."
        ],
        sections: [
            {
                id: "what-changed",
                title: "Audio References Become a First-Class Input",
                paragraphs: [
                    "Text prompts are good at broad direction but weak at describing a precise sonic identity. Words such as warm, playful or cinematic can produce many valid but unrelated arrangements. References adds a real piece of audio to the brief, allowing Music v2 to infer style, instrumentation and feel from something the team can already hear.",
                    "That changes the production conversation. Instead of repeatedly expanding a prompt, a studio can begin with an approved internal cue and ask for a new track that follows its musical world while serving a different scene. The reference is an anchor, not a guarantee: structure, melody, pacing and mix still require review."
                ]
            },
            {
                id: "rights-boundary",
                title: "The Copyright Check Is a Gate, Not a Rights Opinion",
                paragraphs: [
                    "ElevenLabs states that reference uploads are checked against recordings owned by others and that matching tracks cannot be used. The product is explicitly designed around music the uploader has made. That is a useful boundary because it discourages the most obvious attempt to imitate a released recording.",
                    "Production teams still need their own provenance record. Keep the source filename, ownership basis, upload date, project, generated outputs and approval decision together. A platform check can control access to a feature; it cannot replace the studio's responsibility to know where an input came from and what permissions apply."
                ],
                bullets: [
                    "Use original or fully cleared reference material.",
                    "Do not treat a successful upload as legal clearance for the output.",
                    "Archive the exact reference and the generation brief.",
                    "Review melody, arrangement, vocal character and mix—not only genre labels."
                ]
            },
            {
                id: "character-themes",
                title: "The Strongest Use Case Is a Controlled Theme Family",
                paragraphs: [
                    "Character themes need recognizability without repeating one master track in every scene. A RURU cue might keep light woodwinds, playful pizzicato movement and a shy pause while changing tempo and duration for a short, a menu card or a quiet reveal. A studio-owned RURU theme is a much stronger reference than an unrelated commercial track described as similar.",
                    "The right test is whether several outputs feel like one character's musical world while remaining distinct compositions. Reviewers should score motif continuity, instrumentation, edit points, dialogue space, ending behavior and unwanted melodic similarity."
                ]
            },
            {
                id: "api-workflow",
                title: "API Access Makes Provenance More Important",
                paragraphs: [
                    "References is also available through ElevenAPI, which makes repeatable generation possible inside a larger media pipeline. Automation should attach the reference asset ID, prompt revision, model version, duration, output checksum and project owner to every result.",
                    "The API should stop at a review queue. Automatically generating and publishing multiple variations would amplify both musical drift and rights mistakes. A useful workflow produces traceable candidates; a human still chooses which cue belongs to the story."
                ]
            },
            {
                id: "first-test",
                title: "A Practical FourFeetz Evaluation",
                paragraphs: [
                    "Start with one studio-owned character theme and create three briefs: a 15-second opening, a 30-second playful middle and a quiet 10-second ending. Run the same briefs once with text only and once with the approved reference attached.",
                    "Compare time to first usable cue, motif recognition, editability, unwanted similarity, dialogue space and total generation count. The feature earns a production role only if it improves accepted results without weakening provenance or creative control."
                ]
            }
        ],
        checklist: [
            "Confirm ownership and permitted use of every uploaded reference.",
            "Archive the exact source audio, prompt and output metadata together.",
            "Compare reference-guided and text-only generations with the same brief.",
            "Review melodic and vocal similarity before commercial use.",
            "Keep publishing behind a named human approval gate."
        ]
    },
    "luma-ray-3-2-production-control": {
        slug: "luma-ray-3-2-production-control",
        title: "Luma Ray3.2 Pushes AI Video Toward the Post Pipeline: What the Specs Really Change",
        shortTitle: "Luma Ray3.2 Multi-Keyframe, HDR & EXR",
        description: "Ray3.2 adds multi-keyframe direction, longer 1080p clips, HDR and EXR output, performance tracking and API access. Here is what those features could change—and what still requires a real production test.",
        category: "AI Video",
        hero: "/images/insights/news/luma-ray-3-2-production-control.svg",
        publishedAt: "2026-07-27",
        updatedAt: "2026-07-27",
        readTime: "9 min read",
        tags: [
            "AI VIDEO",
            "TOOLS",
            "FILMMAKING",
            "WORKFLOW"
        ],
        keywords: [
            "Luma Ray3.2",
            "multi-keyframe AI video",
            "EXR export",
            "HDR generation",
            "AI video API"
        ],
        tools: [
            "Luma Ray3.2",
            "Dream Machine",
            "Ray3.2 API"
        ],
        source: {
            publisher: "Luma",
            title: "Luma Introduces Ray3.2 Model & API: Complete Creative Control for Video Generation",
            publishedAt: "2026-06-09",
            url: "https://lumalabs.ai/news/introducing-ray-3-2"
        },
        verdict: "Ray3.2 is notable because its headline features address shot direction and post-production handoff rather than only visual quality. Up to 16 keyframes, HDR generation and 16-bit EXR export sound production-oriented, but the real test is whether identity, motion and lighting remain coherent between those controls and whether the resulting files survive a normal edit, grade and composite.",
        confirmed: [
            "Luma says Multi-Keyframe supports up to 16 keyframes inside a single clip.",
            "The release supports clips up to 20 seconds at 1080p.",
            "Ray3.2 includes native HDR generation and 16-bit EXR export for post-production workflows.",
            "The update includes enhanced performance tracking and expressive facial performance for up to eight faces.",
            "Ray3.2's control surface is available through an API for integration into custom production tools."
        ],
        notYetProven: [
            "More keyframes do not automatically produce natural interpolation, stable identity or clean editorial pacing.",
            "HDR and EXR output formats do not guarantee physically consistent light, useful mattes or artifact-free compositing.",
            "Vendor claims about performance preservation need testing across occlusion, fast motion, profile views and stylized characters.",
            "Longer clips can reduce stitching while increasing the amount of footage lost when a late-frame defect appears."
        ],
        sections: [
            {
                id: "control-surface",
                title: "Sixteen Keyframes Change the Brief",
                paragraphs: [
                    "Most image-to-video workflows begin with one approved frame and a text description of what should happen next. Multi-Keyframe changes that input from a starting point into a sequence of visual constraints. A director can define several story beats, camera positions or composition targets inside one clip.",
                    "The opportunity is more intentional pacing. The risk is over-constraining the model with conflicting images. Each keyframe must preserve identity, scale, light direction and screen geography. A sequence of individually attractive frames can still be an impossible motion plan."
                ],
                bullets: [
                    "Use the fewest keyframes needed to define the shot.",
                    "Check identity and lighting continuity between every adjacent pair.",
                    "Reserve extra keyframes for story beats, not decorative variation.",
                    "Keep a locked frame-number map for review and revision."
                ]
            },
            {
                id: "post-pipeline",
                title: "HDR and EXR Matter Only If the Image Holds Up",
                paragraphs: [
                    "Native HDR generation and 16-bit EXR export aim at a professional handoff: more tonal range and a file format familiar to compositing and finishing teams. That can be valuable when an AI shot must sit beside live-action plates or survive a controlled grade.",
                    "A high-bit-depth container cannot repair unstable texture, invented reflections or inconsistent light. The evaluation should include scopes, channel inspection, highlight recovery, edge behavior and a real composite—not just playback of the default render."
                ]
            },
            {
                id: "performance",
                title: "Performance Preservation Is the Character Test",
                paragraphs: [
                    "Luma highlights enhanced performance tracking and expressive facial performance, including tracking for up to eight faces. For character-led work, the smaller question comes first: can one approved character retain body proportion, accessory placement, gaze and emotional timing through a directed shot?",
                    "RURU offers a useful stress test because the striped tail, brown collar and gold name tag create clear continuity markers. A successful clip should preserve those protected traits through turns and partial occlusion without freezing the performance."
                ]
            },
            {
                id: "duration-reframe",
                title: "Longer Clips and Reframe Shift Where Failures Appear",
                paragraphs: [
                    "Twenty-second 1080p clips can cover a complete beat and reduce the number of stitched generations. They also increase exposure to drift. Review should happen at the beginning, every keyframe transition and the final seconds, where geometry and motion errors often accumulate.",
                    "Enhanced Reframe can adapt aspect ratio, extend a frame or replace a background while preserving lighting, according to Luma. That is promising for 16:9 and 9:16 delivery, but the vertical version still needs a composition review. Preserved pixels do not guarantee preserved story information."
                ]
            },
            {
                id: "first-test",
                title: "The Production Test We Would Run",
                paragraphs: [
                    "Build a five-to-eight-second RURU shot with three approved keyframes: reveal from behind a tree, a cautious step and a held reaction. Protect the face, tail pattern, collar, name tag, light direction and screen-right movement. Generate a standard output and an HDR/EXR version.",
                    "Score interpolation, identity, accessory continuity, motion cadence, late-frame drift, vertical reframe quality and grading behavior. Then compare the accepted-second cost with the current single-frame workflow. The feature is useful when added control produces a more editable shot, not merely a more complicated setup."
                ]
            }
        ],
        checklist: [
            "Design a physically possible keyframe sequence with explicit protected traits.",
            "Review every transition rather than checking only the supplied keyframes.",
            "Inspect EXR channels, highlights and edges in the actual finishing software.",
            "Test a vertical reframe for story composition as well as pixel preservation.",
            "Measure accepted seconds, setup time and rejected generations against the current workflow."
        ],
        related: [
            {
                label: "Character Test Subject",
                title: "Meet RURU the Red Panda",
                href: "/characters/ruru"
            },
            {
                label: "Related Production Guide",
                title: "Extend AI Video Scenes in Google Flow",
                href: "/insights/extend-ai-video-scenes-google-flow"
            },
            {
                label: "Related Production Guide",
                title: "Reduce Character Inconsistency in AI Video",
                href: "/insights/reduce-character-inconsistency-ai-video"
            }
        ]
    }
};
function getToolNewsInsight(slug) {
    return toolNewsInsights[slug];
}
function createToolNewsMetadata(slug) {
    const article = getToolNewsInsight(slug);
    const canonical = `/insights/${article.slug}`;
    return {
        title: `${article.shortTitle} | FourFeetz Studios`,
        description: article.description,
        keywords: article.keywords,
        alternates: {
            canonical
        },
        openGraph: {
            type: "article",
            title: article.title,
            description: article.description,
            url: canonical,
            images: [
                {
                    url: article.hero,
                    alt: article.shortTitle
                }
            ],
            publishedTime: article.publishedAt,
            modifiedTime: article.updatedAt,
            authors: [
                "FourFeetz Studios"
            ],
            tags: article.tags
        },
        twitter: {
            card: "summary_large_image",
            title: article.title,
            description: article.description,
            images: [
                article.hero
            ]
        }
    };
}
}),
"[project]/lib/videoStructuredData.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "absoluteSiteUrl",
    ()=>absoluteSiteUrl,
    "createVideoStructuredData",
    ()=>createVideoStructuredData,
    "videoDurationToIso8601",
    ()=>videoDurationToIso8601
]);
const baseUrl = "https://fourfeetz.com";
function absoluteSiteUrl(path) {
    return new URL(path, baseUrl).toString();
}
function videoDurationToIso8601(duration) {
    const hours = Number(duration.match(/([\d.]+)\s*h(?:our)?s?/i)?.[1] ?? 0);
    const minutes = Number(duration.match(/([\d.]+)\s*min(?:ute)?s?/i)?.[1] ?? 0);
    const seconds = Number(duration.match(/([\d.]+)\s*sec(?:ond)?s?/i)?.[1] ?? 0);
    if (!hours && !minutes && !seconds) return undefined;
    return `PT${hours ? `${hours}H` : ""}${minutes ? `${minutes}M` : ""}${seconds ? `${seconds}S` : ""}`;
}
function createVideoStructuredData({ canonicalPath, contentUrl, description, duration, inLanguage, name, thumbnailUrl, uploadDate }) {
    return {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        "@id": `${absoluteSiteUrl(canonicalPath)}#video`,
        name,
        description,
        thumbnailUrl: [
            absoluteSiteUrl(thumbnailUrl)
        ],
        uploadDate,
        ...videoDurationToIso8601(duration) ? {
            duration: videoDurationToIso8601(duration)
        } : {},
        contentUrl: absoluteSiteUrl(contentUrl),
        ...inLanguage ? {
            inLanguage
        } : {},
        url: absoluteSiteUrl(canonicalPath)
    };
}
}),
];})()

//# sourceMappingURL=lib_1cas3s87jy5t7._.js.map