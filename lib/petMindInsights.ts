import type { ProductionInsight } from "@/lib/productionInsights";

export const petMindSlugs = [
  "pet-mind-lulu-narration",
  "pet-mind-momo-english-edit",
] as const;
type Article = ProductionInsight & { heroAlt: string };
const date = "2026-12-16";
function story(
  episode: 4 | 5,
  lang: "ko" | "en",
  copy: Pick<
    Article,
    | "title"
    | "shortTitle"
    | "description"
    | "heroAlt"
    | "heroCaption"
    | "verdict"
    | "sections"
    | "faqs"
  >,
): Article {
  const ko = lang === "ko",
    lulu = episode === 4,
    base = ko ? "/ko" : "";
  const watch = ko ? "완성 영상 보기" : "Watch the finished short";
  const tags = lulu
    ? ["Pet Mind", "Shorts", "Voiceover", "Editing"]
    : ["Pet Mind", "Shorts", "Localization", "Subtitles"];
  return {
    ...copy,
    slug: petMindSlugs[lulu ? 0 : 1],
    hero: `/pet-mind/story${episode}.webp`,
    published: date,
    updated: date,
    eyebrow: ko ? "FourFeetz 제작 기록" : "FourFeetz Production Record",
    category: ko ? "제작 기록" : "Production Notes",
    readTime: ko ? "3분" : "3 min read",
    tags,
    keywords: [copy.shortTitle, ...tags],
    tools: ["FFmpeg"],
    characters: [lulu ? "Lulu" : "Momo"],
    recordBasis: ko
      ? "멍냥마음 " +
        episode +
        "편의 작업본과 최종 편집본을 바탕으로 작성했습니다."
      : "Based on working cuts and the final edit of Pet Mind episode " +
        episode +
        ".",
    related: [
      {
        label: watch,
        title: ko
          ? lulu
            ? "루루의 사계절"
            : "모모의 꾹꾹이"
          : lulu
            ? "One hour, four seasons"
            : "Why cats make biscuits",
        href: base + "/services/pet-mind#ep" + episode,
      },
      {
        label: ko ? "다른 제작 기록" : "More production notes",
        title: ko
          ? lulu
            ? "모모의 꾹꾹이를 영어로 옮긴 과정"
            : "루루의 기다림을 47초에 담은 과정"
          : lulu
            ? "Finding the English opening for Momo"
            : "Editing Lulu’s 47-second wait",
        href: base + "/insights/" + petMindSlugs[lulu ? 1 : 0],
      },
    ],
  };
}
export const petMindInsights = {
  [petMindSlugs[0]]: {
    ko: story(4, "ko", {
      title: "루루의 한 시간이 사계절이 되기까지, 40초 영상을 47초로 늘린 이유",
      shortTitle: "루루의 기다림에 7초를 더한 이유",
      description:
        "내레이션을 빠르게 하자 엄마의 목소리가 어색해졌습니다. 멍냥마음 4편에서 두 장면을 다시 만들고 마지막 포옹에 시간을 더한 과정을 공개합니다.",
      heroAlt:
        "여름 현관 앞에 앉은 루루, 눈을 맞은 루루, 돌아온 엄마의 품에 안긴 루루",
      heroCaption:
        "같은 현관 앞에서 여름과 겨울을 보낸 루루. 마지막에야 기다리던 사람이 화면에 들어옵니다.",
      verdict:
        "40초 편집본에서 가장 아쉬웠던 건 엄마가 돌아온 뒤였습니다. 루루가 품에 안기자마자 이야기가 끝나서, 정작 기다림이 풀리는 순간을 볼 시간이 짧았습니다.",
      sections: [
        {
          id: "hour",
          title: "장 보러 간 엄마와 현관 앞에 남은 루루",
          paragraphs: [
            "외출 시간을 처음에는 10분으로 잡았습니다. 30분도 생각해 봤고, 마지막에는 한 시간으로 정했습니다. 엄마가 마트에서 음료를 고르고 돌아오는 평범한 일상과 루루가 겪는 긴 계절을 한 문장으로 대비하기 좋았습니다.",
            "엄마가 현관을 나서면 마트로 화면이 바뀝니다. 다시 집으로 돌아왔을 때 문은 그대로인데 꽃잎이 날립니다. 이때부터 보이는 사계절은 루루가 느꼈을 기다림을 상상한 장면입니다.",
          ],
        },
        {
          id: "voice",
          title: "목소리를 먼저 정하니 편집할 곳이 보였습니다",
          paragraphs: [
            "처음에는 영상 길이에 맞게 내레이션 속도를 올렸습니다. 시간을 줄이는 데는 성공했지만, 엄마가 루루를 부르는 소리가 이전보다 낯설게 들렸습니다. 특히 돌아와서 한 시간밖에 안 됐다고 말하는 대목이 급했습니다.",
            "그래서 엄마의 인사와 귀가 대사를 먼저 들어 보고 그 간격에 장면을 맞췄습니다. 루루의 속마음까지 별도의 목소리로 읽으면 시선이 분산돼, 기다리는 동안에는 해설과 계절의 변화로 이야기를 이어 갔습니다.",
          ],
        },
        {
          id: "door",
          title: "콧등이 보이던 두 컷에서 바꾼 것",
          paragraphs: [
            "초안에는 루루의 눈높이에서 문을 바라보는 장면이 두 번 있었습니다. 화면 아래로 콧등이 들어왔는데, 두 번째에도 비슷한 구도가 나오니 시간이 얼마나 흘렀는지 잘 드러나지 않았습니다.",
            "수정할 때는 문을 향해 앉은 뒷모습과 문 앞에 몸을 말고 누운 옆모습을 요청했습니다. 정지 이미지를 끼워 본 뒤 해당 구간을 움직이는 영상으로 다시 만들었습니다. 문은 같은 자리에 있어도 강아지의 자세가 달라지면 기다림이 길어졌다는 단서가 생깁니다.",
          ],
        },
        {
          id: "timing",
          title: "늘어난 7초는 마지막 포옹에 썼습니다",
          paragraphs: [
            "장면 교체와 재생 시간 조절은 따로 진행했습니다. 앞의 일곱 구간은 각각 5초로 두고, 마지막 5초짜리 포옹 장면을 천천히 재생해 12초로 늘렸습니다.",
          ],
          table: {
            title: "47초 완성본의 편집 순서",
            headers: ["구간", "장면", "소리와 화면을 맞춘 기준"],
            rows: [
              [
                "0–10초",
                "외출과 마트",
                "짧은 인사가 끝난 뒤 엄마가 고르는 음료를 보여 줍니다.",
              ],
              [
                "10–30초",
                "봄부터 겨울까지",
                "계절마다 5초씩, 같은 문을 기준으로 연결합니다.",
              ],
              ["30–35초", "귀가", "문이 열릴 때 엄마의 목소리가 돌아옵니다."],
              [
                "35–47초",
                "포옹",
                "한 시간과 사계절을 비교한 뒤 마지막 문장을 들려줍니다.",
              ],
            ],
          },
        },
        {
          id: "ending",
          title: "마지막 문장을 지탱하는 한 장면",
          paragraphs: [
            "“당신의 짧은 외출이 누군가에게는 세상에서 가장 긴 기다림일지도 모릅니다.”",
            "이 문장을 읽는 동안 화면에는 이미 엄마가 있습니다. 문 앞에서 혼자 기다리는 루루를 다시 보여 주면 마지막 감정이 쓸쓸함으로 돌아갑니다. 그래서 품에 안긴 얼굴을 끝까지 남겼습니다.",
            "완성 영상 보기에서 35초부터 소리를 끄고 본 뒤, 다시 소리를 켜고 보세요. 어느 순간에 말이 끝나고 표정만 남는지 비교할 수 있습니다.",
          ],
          links: [
            { text: "완성 영상 보기", href: "/ko/services/pet-mind#ep4" },
          ],
        },
      ],
      faqs: [
        {
          question: "장면을 느리게 늘릴 때 어떤 부분을 확인했나요?",
          answer:
            "손이 빠르게 움직이거나 얼굴을 가로지르는 구간은 느리게 재생하면 움직임이 어색해질 수 있습니다. 포옹처럼 자세가 안정된 구간을 고르고, 손끝과 털이 만나는 경계를 확인하는 게 좋습니다.",
        },
      ],
    }),
    en: story(4, "en", {
      title: "Why Lulu’s 40-second story needed seven more seconds",
      shortTitle: "Seven more seconds for Lulu’s homecoming",
      description:
        "A faster voice track made a familiar greeting sound rushed. We changed two shots at the door and gave the reunion a longer hold.",
      heroAlt:
        "Lulu at the door in summer, covered in snow in winter and finally in Mom’s arms",
      heroCaption:
        "The doorway stays put as the seasons change. The last shot gives Lulu somewhere else to rest.",
      verdict:
        "In our 40-second cut, Mom came home, picked up Lulu and almost immediately disappeared into the end fade. We had spent most of the film waiting for a hug we barely got to see.",
      sections: [
        {
          id: "hour",
          title: "How long should a trip to the store take?",
          paragraphs: [
            "We tried ten minutes on paper, then thirty. An hour gave us the line we wanted at the door. Mom could sound genuinely surprised that Lulu had missed her so much.",
            "We cut from her goodbye to a very ordinary decision in a grocery aisle. Which drink should she buy? Back at the same front door, spring petals have started to fall. The four seasons are our way of imagining the wait from Lulu’s side.",
          ],
        },
        {
          id: "voice",
          title: "The greeting gave away the speed change",
          paragraphs: [
            "Speeding up the narration fit the words into the cut. The problem was easy to hear when Mom called Lulu’s name. Her greeting sounded hurried, especially when she came home.",
            "We went back to the delivery we liked and marked where each line ended. A narrator carries the seasons between the two greetings. That left room for Lulu to tell the rest through posture.",
          ],
        },
        {
          id: "door",
          title: "What two views of a nose couldn’t tell us",
          paragraphs: [
            "Two early shots looked toward the door over the tip of Lulu’s nose. The first established a puppy’s point of view. The second gave us very little evidence that time had passed.",
            "We tried still replacements, then made new moving shots. Our direction was simple. See Lulu sitting from behind, then see the puppy curled up beside the door. The change in posture gives the viewer a clock even before the first leaf falls.",
          ],
        },
        {
          id: "timing",
          title: "Where the extra seven seconds went",
          paragraphs: [
            "We kept the first seven shots at five seconds each. All seven extra seconds came from slowing the final five-second embrace to twelve seconds.",
          ],
          table: {
            title: "The finished English cut",
            headers: ["Time", "Picture", "Sound cue"],
            rows: [
              [
                "0–10s",
                "Goodbye and groceries",
                "Mom promises to be right back.",
              ],
              [
                "10–30s",
                "Four seasons",
                "A new season arrives every five seconds.",
              ],
              ["30–35s", "The door opens", "Mom’s voice returns."],
              [
                "35–47s",
                "The hug",
                "The narrator compares one hour with four seasons, then lets the image settle.",
              ],
            ],
          },
        },
        {
          id: "ending",
          title: "Let the picture answer the last line",
          paragraphs: [
            "“Your quick trip out might be the longest wait in someone else’s world.”",
            "We could have cut back to the empty doorway for that line. It would have left Lulu waiting again. Instead, we stay on the puppy’s face in Mom’s arms.",
            "Watch the finished short from 35 seconds, first muted and then with sound. Listen for the point where the words end and the hug continues.",
          ],
          links: [
            {
              text: "Watch the finished short",
              href: "/services/pet-mind#ep4",
            },
          ],
        },
      ],
      faqs: [
        {
          question: "Which shots hold up when slowed down?",
          answer:
            "Start with a settled pose. Check fingers against fur and any movement across the face. Those edges can look strange when an editor generates intermediate frames.",
        },
      ],
    }),
  },
  [petMindSlugs[1]]: {
    ko: story(5, "ko", {
      title: "모모의 꾹꾹이를 영어로 옮기면서 첫 문장을 바꾼 이유",
      shortTitle: "‘꾹꾹이’가 ‘making biscuits’가 되기까지",
      description:
        "멍냥마음 5편의 한글·영문 대본을 나란히 놓고, 첫 문장과 자막이 들어가는 시점, 마지막 농담을 어떻게 바꿨는지 살펴봅니다.",
      heroAlt:
        "눈을 감은 모모와 담요를 누르는 두 앞발, 모모 곁에서 잠든 보호자",
      heroCaption:
        "모모의 표정, 담요를 누르는 앞발, 잠든 엄마. 세 장면이 각각 영어 대본의 단어를 결정했습니다.",
      verdict:
        "한국어판은 엄마가 딱 5분만 쉬고 싶다는 말로 시작합니다. 영어판에서 가장 먼저 들리는 건 “Momo’s making biscuits.”입니다. 두 버전은 같은 장면에서 출발하지만 먼저 소개하는 주인공이 다릅니다.",
      sections: [
        {
          id: "opening",
          title: "한국어판의 두 번째 문장을 앞으로 가져왔습니다",
          paragraphs: [
            "한글 대본을 읽으면 “모모야, 엄마 딱 5분만 쉬자” 다음에 모모가 무언가를 반죽하고 있다는 해설이 나옵니다. 영어에서도 같은 순서를 따르면 모모가 무엇을 하고 있는지 잠시 기다려야 했습니다.",
            "영어판에서는 고양이가 앞발을 번갈아 누르는 모습을 빵 반죽에 빗대는 표현을 먼저 썼습니다. 이어서 엄마에게 필요한 건 5분의 낮잠이라고 덧붙였습니다. 같은 소파에서 한쪽은 열심히 일하고 다른 한쪽은 쉬고 싶어 하는 상황이 첫 두 문장에 들어갑니다.",
          ],
        },
        {
          id: "paws",
          title: "제목에는 biscuits, 앞발이 보일 때는 knead",
          paragraphs: [
            "썸네일은 ‘WHY CATS MAKE BISCUITS’로 정했습니다. 영상 안에서는 앞발이 화면을 채울 때 ‘knead’라는 동사를 들려줍니다. 처음에 쓴 비유가 낯선 사람도 이 장면에서 뜻을 짐작할 수 있습니다.",
          ],
          table: {
            title: "한국어판과 영어판의 시작 시점",
            headers: ["장면", "한국어판", "영어판"],
            rows: [
              [
                "첫 문장",
                "0.4초 · 엄마 딱 5분만 쉬자",
                "0.2초 · Momo’s making biscuits.",
              ],
              [
                "반죽하는 동작",
                "4.8초 · 열심히 무언가를 반죽하고 있습니다",
                "6.0초 · Those little paws are working overtime.",
              ],
              [
                "앞발 클로즈업",
                "10.1초 · 왜 이렇게 앞발로 꾹꾹 누르는 걸까요?",
                "10.6초 · So why do cats knead with their front paws?",
              ],
            ],
          },
        },
        {
          id: "twist",
          title: "엄마가 먼저 잠들었다는 말은 31초까지 아꼈습니다",
          paragraphs: [
            "앞발을 한참 보여 준 다음 카메라가 엄마에게 돌아옵니다. 영어 대본은 27초 무렵까지 모모를 아기 고양이처럼 부릅니다. 그리고 31.4초에 “But today, Mom fell asleep first.”가 들어갑니다.",
            "이 대목을 앞당겨 읽으면 관객이 엄마의 표정을 발견하기 전에 결말을 듣게 됩니다. 나레이션을 한꺼번에 빠르게 만드는 대신, 이 한 줄을 따로 두고 엄마가 눈을 감은 컷에 맞췄습니다.",
          ],
        },
        {
          id: "ending",
          title: "마지막에 다시 등장한 두 앞발",
          paragraphs: [
            "한국어 마지막 문장은 우리도 작은 존재에게 매일 위로받는지 모른다는 이야기입니다. 영어로는 “Maybe those little paws take care of us, too.”라고 줄였습니다. 앞서 야근하듯 바삐 움직이던 ‘little paws’가 이번에는 엄마를 돌보는 손이 됩니다.",
            "모모 편 한국어 영상과 영어 영상을 번갈아 보세요. 첫 장면에서 누가 먼저 소개되는지, 마지막 문장에 어떤 이미지가 남는지 비교하면 번역할 때 지키고 싶었던 감정이 보입니다.",
          ],
          links: [
            { text: "모모 편 한국어 영상", href: "/ko/services/pet-mind#ep5" },
            { text: "영어 영상", href: "/services/pet-mind#ep5" },
          ],
        },
        {
          id: "check",
          title: "다음 편에도 남겨 둘 파일 세 가지",
          paragraphs: [
            "여러 편을 영어로 옮기면서 1·2편에 작은 기존 로고와 새 로고가 겹친 적이 있습니다. 두 번째 언어를 만들 때 가장 먼저 확인할 건 원본 영상 가장자리였습니다.",
          ],
          bullets: [
            "자막과 로고가 없는 영상. 밝은 바닥과 어두운 장면을 각각 확인합니다.",
            "문장별 음성 파일. 반전이 들어가는 한 줄만 옮길 수 있게 나눕니다.",
            "언어별 자막 파일. 대사 순서를 바꾼 뒤 각 언어의 음성에 맞춰 시간을 다시 기록합니다.",
          ],
        },
      ],
      faqs: [
        {
          question: "한국어 자막의 시간표를 영어판에도 그대로 쓰면 될까요?",
          answer:
            "이 편은 첫 두 문장의 순서부터 바뀌었습니다. 장면 전환점은 함께 참고하되 각 문장의 시작과 끝은 영어 음성을 들으면서 다시 잡았습니다.",
        },
      ],
    }),
    en: story(5, "en", {
      title: "Why Momo starts by making biscuits in the English cut",
      shortTitle: "Translating Momo’s busy little paws",
      description:
        "Inside the Korean and English edits of Pet Mind episode five, from the opening joke to the exact moment Mom falls asleep.",
      heroAlt:
        "Momo with eyes closed, two paws kneading a blanket and Mom asleep beside the cat",
      heroCaption:
        "A drowsy face, two busy paws and a sleeping human. Each shot suggested a different word for the English script.",
      verdict:
        "The Korean opening gives Mom the first line. She would love five minutes of rest. In English we gave the first sentence to the narrator and made Momo the busiest baker in the room.",
      sections: [
        {
          id: "opening",
          title: "Move the second idea to the front",
          paragraphs: [
            "The Korean script opens with a request for a break, then describes Momo working away at an imaginary piece of dough. Our English cut starts with “Momo’s making biscuits. And Mom just needs a five-minute nap.”",
            "Now we have two characters on the same sofa with very different plans. The next line practically wrote itself. “Those little paws are working overtime.”",
          ],
        },
        {
          id: "paws",
          title: "Biscuits on the cover, kneading in the close-up",
          paragraphs: [
            "The Korean word 꾹꾹이 evokes repeated little presses. For the English thumbnail we chose “WHY CATS MAKE BISCUITS.” We saved the verb “knead” for the moment the paws filled the frame. Even viewers new to the expression could see what we meant.",
          ],
          table: {
            title: "Where the lines begin",
            headers: ["Beat", "Korean cut, in translation", "English cut"],
            rows: [
              [
                "Opening",
                "0.4s · Let Mom rest for five minutes.",
                "0.2s · Momo’s making biscuits.",
              ],
              [
                "The work",
                "4.8s · Momo is busy kneading something again.",
                "6.0s · Those little paws are working overtime.",
              ],
              [
                "Close-up",
                "10.1s · Why press down like that?",
                "10.6s · So why do cats knead with their front paws?",
              ],
            ],
          },
        },
        {
          id: "twist",
          title: "Wait until 31.4 seconds to give away the joke",
          paragraphs: [
            "At 27 seconds the narrator still treats Momo as a kitten at heart. When the shot returns to Mom, there is a small surprise. “But today, Mom fell asleep first.”",
            "Read it too early and the audience hears the punch line before seeing her closed eyes. We kept that sentence on its own audio clip so it could move with the picture.",
          ],
        },
        {
          id: "ending",
          title: "Give the paws a second job",
          paragraphs: [
            "The Korean closing wonders whether the little ones we care for comfort us every day. The English line came out shorter. “Maybe those little paws take care of us, too.”",
            "The same paws that worked overtime at the beginning now have a purpose. Watch the Korean cut and the English cut back to back. Notice who gets introduced first and which image the final words bring back.",
          ],
          links: [
            { text: "Korean cut", href: "/ko/services/pet-mind#ep5" },
            { text: "English cut", href: "/services/pet-mind#ep5" },
          ],
        },
        {
          id: "check",
          title: "Three files we want for the next episode",
          paragraphs: [
            "On the first two episodes, a small existing logo showed up beneath the new one. It was easy to miss against a patterned rug. Now our first check is the bottom edge of a bright frame and a dark one.",
          ],
          bullets: [
            "A picture master without captions or branding.",
            "Separate voice clips for lines that need to land on a visual cue.",
            "A subtitle file for each language, timed after the final voice edit.",
          ],
        },
      ],
      faqs: [
        {
          question: "Could the English edit reuse the Korean subtitle timings?",
          answer:
            "The shot changes gave us useful markers. The first two ideas changed places, though, so we timed each English line against its own recording.",
        },
      ],
    }),
  },
};
