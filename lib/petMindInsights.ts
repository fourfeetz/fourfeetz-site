import type { ProductionInsight } from "@/lib/productionInsights";

export const petMindSlugs = [
  "pet-mind-lulu-narration",
  "pet-mind-momo-english-edit",
  "pet-mind-motion-review",
  "pet-mind-five-english-shorts",
  "pet-mind-sweater-retake",
  "pet-mind-retake-budget",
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
function seriesNote(index: 2 | 3, lang: "ko" | "en"): Article {
  const ko = lang === "ko";
  const motion = index === 2;
  const base = ko ? "/ko" : "";
  const watch = (n: number) => ({
    text: ko ? n + "편 보기" : "Watch episode " + n,
    href: base + "/services/pet-mind/ep" + n,
  });
  const viewing = (...episodes: number[]) => episodes.map(n => watch(n).text).join(" · ");
  const title = motion
    ? ko ? "강아지의 고개가 너무 일찍 움직였다면? 멍냥마음 다섯 편의 동작 검수법" : "Did the dog tilt too soon? Reviewing motion in five Pet Mind shorts"
    : ko ? "멍냥마음 쇼츠 5편을 영어로 옮기며 발견한 자막과 로고 문제" : "Five Pet Mind shorts in English, from subtitle timing to a double logo";
  const shortTitle = motion
    ? ko ? "반려동물 AI 영상 동작 검수법" : "Checking motion in AI pet videos"
    : ko ? "쇼츠 5편의 영문판 편집과 검수" : "Editing five shorts for English viewers";
  const description = motion
    ? ko ? "열쇠 소리, 눈인사, 고개 기울이기, 기다림, 꾹꾹이를 예로 들어 소리와 동작을 따로 확인하고 다시 만들 구간을 고릅니다." : "Use a key jingle, a blink, a head tilt, a long wait and a kneading cat to decide which parts of a generated shot need another take."
    : ko ? "모모 편의 한영 자막 시차를 직접 계산하고, 앞선 두 편에서 로고가 겹친 이유와 다섯 편을 함께 검수하는 순서를 정리했습니다." : "Measure how Momo’s cues shift between languages and trace the duplicate logos in the first two exports back to the source cuts.";
  return {
    slug: petMindSlugs[index], title, shortTitle, description,
    published: "2026-12-18", updated: "2026-12-18",
    eyebrow: ko ? "FourFeetz 제작 기록" : "FourFeetz Production Record",
    category: ko ? "제작 기록" : "Production Notes",
    readTime: ko ? "3분" : "3 min read",
    hero: motion ? "/pet-mind/banner-ko.webp" : "/pet-mind/banner-en.webp",
    heroAlt: motion
      ? ko ? "햇살 아래 고개를 기울인 루루의 볼에 앞발을 댄 모모" : "Momo touches Lulu’s cheek as the puppy tilts her head"
      : ko ? "영문 Pet Mind 시리즈 표지에서 소파에 나란히 기댄 루루와 모모" : "Lulu and Momo snuggling on the sofa in the English Pet Mind cover",
    tags: ["Pet Mind", "Shorts", motion ? "Motion" : "Localization"],
    keywords: [shortTitle, "Pet Mind", "FourFeetz"],
    tools: ["FFmpeg"], characters: ["Lulu", "Momo"],
    recordBasis: ko ? "멍냥마음 1~5편의 장면과 편집 기록을 바탕으로 구성한 검수 가이드입니다." : "An editing guide drawn from the scenes and production notes for Pet Mind episodes 1–5.",
    verdict: motion
      ? ko ? "장난감 이름을 부르기도 전에 강아지가 고개를 갸웃한다면 어떨까요? 동작은 매끄러워도 강아지가 무엇에 반응했는지 알기 어렵습니다. 이때 가장 먼저 옮겨 볼 것은 소리가 시작되는 지점입니다." : "Imagine the dog tilting his head just before you say the name of his toy. The movement can look beautiful and still leave you wondering what he heard. Try moving the sound cue before spending credits on another take."
      : ko ? "영어판 다섯 편에 같은 로고를 넣었는데 1편과 2편에만 로고가 두 개씩 보였습니다. 아래쪽에 작게 남은 글씨가 단서였습니다. 새 로고를 잠시 꺼 보면 어떤 파일에서 작업을 시작했는지 알 수 있습니다." : "We added the same studio mark to five English shorts. Only the first two showed two logos. The clue was a faint line of type below the new one. Hide the new overlay for a moment and the source cut tells its own story.",
    sections: motion ? [
      {
        id: "cue", title: ko ? "1편과 3편에서 소리를 한 번씩 지워 보기" : "Mute the keys and the toy’s name",
        paragraphs: (ko ? [
          "1편에서 강아지가 현관으로 향하는 구간을 무음으로 봅니다. 시선이 처음 바뀌는 순간에 멈추고 그 자리에 표시를 남깁니다. 이제 열쇠가 처음 부딪히는 소리를 찾아 두 표시의 순서를 비교해 보세요. 달리기 시작한 순간을 기준으로 잡으면 앞서 움직인 눈과 귀를 놓치기 쉽습니다.",
          "3편에서는 장난감 이름의 첫 음절을 표시합니다. 원본을 복제해 한쪽에서만 음성을 세 프레임 당겨 보세요. 초당 30프레임이라면 0.1초입니다. 두 버전을 정상 속도로 번갈아 보고 어느 쪽에서 말을 듣고 고개를 기울이는 것처럼 느껴지는지 고릅니다. 세 프레임은 차이를 듣기 위한 실험값입니다."
        ] : [
          "Play the doorway scene in episode one without sound. Stop at the first change in the dog’s gaze and drop a marker. Restore the audio and mark the first clink of the keys. Which comes first? Starting your review at the first running step can hide an earlier reaction in the eyes or ears.",
          "In episode three, mark the first syllable of the toy’s name. Duplicate the sequence and move the voice three frames earlier in one copy. At 30 frames per second that gives you a tenth of a second to compare. Alternate the two at normal speed. Keep the version where the dog seems to hear the word. The three frames simply make the difference easier to hear."
        ]).concat(viewing(1, 3)), links: [watch(1), watch(3)],
      },
      {
        id: "contact", title: ko ? "모모의 눈과 앞발에서 중간 프레임 찾기" : "Catch the middle of Momo’s blink and knead",
        paragraphs: (ko ? [
          "2편에서 모모의 눈이 완전히 감기기 직전과 다시 뜨기 시작한 직후를 나란히 놓습니다. 눈꺼풀이 움직이는 동안 콧등의 무늬까지 옆으로 밀린다면 얼굴 전체가 흔들리는 것처럼 보입니다. 화면을 작게 줄여도 그 흔들림이 먼저 보이는지 확인합니다.",
          "5편에서는 한쪽 앞발만 따라갑니다. 발끝이 담요에 닿고, 천이 눌리고, 발이 들릴 때 주름이 돌아오는지 봅니다. 양발을 함께 보면 규칙적인 리듬에 가려 한쪽 발이 천을 통과하는 순간을 놓칠 수 있습니다. 반대쪽도 같은 순서로 살펴봅니다."
        ] : [
          "In episode two, compare the frame just before Momo’s eyes close with the first frame as they open. Watch the markings on the bridge of her nose. If they slide with the eyelids, the entire face can seem to wobble. Check again at phone size to see what draws your eye first.",
          "For episode five, follow one paw through a full press. Find contact, the dip in the blanket and the release of the fold as the paw lifts. The alternating rhythm can disguise a paw passing straight through the fabric. Replay the same interval following the other paw."
        ]).concat(viewing(2, 5)), links: [watch(2), watch(5)],
      },
      {
        id: "replace", title: ko ? "루루의 두 컷을 다시 만든 이유" : "Why we replaced two views of the door",
        paragraphs: (ko ? [
          "4편 초안에서는 루루의 콧등 너머로 같은 문이 두 번 보였습니다. 두 장면의 순서를 뒤집어도 어느 쪽이 나중인지 구분하기 어려웠습니다. 앉아서 문을 보는 뒷모습 다음에 몸을 말고 누운 옆모습을 배치하자 자세만으로 시간이 흘렀다는 단서가 생겼습니다.",
          "비슷한 컷이 반복된다면 두 장면을 캡처해 순서를 바꿔 보세요. 기다림이 길어지는 이야기라면 일어나 앉는 순간이 귀가를 기대하는 신호처럼 읽힐 수도 있습니다. 먼저 두 자세의 순서를 정하고 필요한 구간만 영상으로 다시 만들면 됩니다."
        ] : [
          "Our first cut of episode four looked past Lulu’s nose at the same door twice. It was hard to tell which view came later. We replaced them with a rear view of Lulu sitting and a side view curled up by the door. The change of posture gave us a clock.",
          "Try reversing those two stills. A dog sitting up after lying down can look as though someone is about to return. Choose the order that tells your story before generating the missing motion. For Lulu we used moving shots for both replacements."
        ]).concat(viewing(4)), links: [watch(4)],
      },
    ] : [
      {
        id: "source", title: ko ? "첫 두 편에서 발견한 작은 글씨" : "Trace the smaller mark in episodes one and two",
        paragraphs: (ko ? [
          "첫 두 편의 소스에는 하단 중앙에 기존 로고가 남아 있었습니다. 그 위에 새 FourFeetz Studios 로고를 더하니 크기가 다른 두 줄이 생겼습니다. 이후 다섯 편의 하단 위치와 이미지를 통일하고 새 로고 크기를 처음보다 20% 줄였습니다.",
          "같은 작업을 한다면 먼저 편집 프로그램에서 로고 트랙을 끄고 밝은 바닥과 어두운 배경을 각각 찾아보세요. 작은 반투명 글씨는 배경에 따라 거의 사라집니다. 글씨가 계속 보이면 로고를 넣기 전 원본부터 찾습니다. 새 로고의 크기를 줄여도 원본에 들어간 글씨는 그대로 남습니다."
        ] : [
          "The source cuts for the first two episodes already carried a small mark at the bottom center. Adding our FourFeetz Studios artwork left two sizes of type on screen. We standardized the artwork and position across all five shorts and reduced the new mark to 80% of its initial size.",
          "Switch off the logo track and find a bright floor and a dark background in each source. Faint type can disappear against one of them. If the mark survives, go back to the export made before branding. Resizing the top layer leaves every pixel in the underlying picture untouched."
        ]).concat(viewing(1, 2)), links: [watch(1), watch(2)],
      },
      {
        id: "offset", title: ko ? "모모의 자막을 한꺼번에 옮길 수 없었던 이유" : "Measure three cue shifts before moving a subtitle track",
        paragraphs: (ko ? [
          "5편의 첫 문장은 영어판이 0.2초 빠릅니다. 이 차이만 보고 모든 자막을 0.2초씩 당기면 앞발 클로즈업의 질문이 9.9초에 뜹니다. 영어판에서 질문이 시작되는 10.6초보다 0.7초 빠른 셈입니다.",
          "아래 표는 장면별 발화 시작점을 비교한 기록입니다. 첫 문장은 내용 자체가 바뀌어 두 언어의 같은 단어를 맞추기 어렵습니다. 반면 앞발이 크게 보이는 순간은 두 편집본에서 쉽게 찾을 수 있어 다시 맞추기 좋은 지점입니다."
        ] : [
          "The English opening starts 0.2 seconds earlier. Shift every Korean cue earlier by that amount and the question over the paw close-up appears at 9.9 seconds. The English question starts at 10.6 seconds. That leaves the viewer reading the question 0.7 seconds early.",
          "These markers compare the start of each spoken beat. The opening idea changed, so matching individual words there is awkward. The close-up of the paws gives both editors an unmistakable place to start timing again."
        ]).concat(viewing(5)),
        table: {
          title: ko ? "5편 발화 시작 시각과 차이(초)" : "Episode five cue starts and differences in seconds",
          headers: ko ? ["구간", "한국어", "영어", "영어−한국어"] : ["Beat", "Korean", "English", "EN − KO"],
          rows: [
            [ko ? "도입" : "Opening", "0.4", "0.2", "−0.2"],
            [ko ? "반죽 동작" : "Kneading", "4.8", "6.0", "+1.2"],
            [ko ? "앞발 질문" : "Paw question", "10.1", "10.6", "+0.5"],
          ],
        }, links: [watch(5)],
      },
      {
        id: "handoff", title: ko ? "다섯 편을 휴대폰에서 다시 보는 순서" : "A phone check for the five exported files",
        paragraphs: (ko ? [
          "먼저 다섯 편을 무음으로 넘기며 첫 화면의 상단 문구와 하단 로고를 살펴봅니다. 편집 화면에서 숨겨 둔 트랙이 최종 파일에도 빠졌는지 확인하는 단계입니다. 두 번째에는 소리만 듣고 3편의 장난감 이름과 4편의 마지막 문장이 끝나는 곳에 표시합니다.",
          "마지막으로 화면을 켜고 3편에서는 단어를 듣는 순간과 고개가 기울어지는 순간을 비교합니다. 4편에서는 마지막 문장이 끝나기 전에 포옹이 잘리는지 확인합니다. 파일 이름 뒤에 언어와 버전을 붙이고, 수정할 때는 편 번호와 시간을 함께 남겨야 다른 언어의 같은 장면을 잘못 고치는 일을 줄일 수 있습니다."
        ] : [
          "Swipe through the five exported files muted. Check the top edge for stray episode labels and the bottom for a second logo. Then listen with the picture hidden. Mark the toy’s name in episode three and the end of the closing line in episode four.",
          "Bring the picture back. Does the tilt follow the word? Does the hug last through the final syllable? Put the language and revision in each filename and record the episode and time beside each correction. A note that just says “extend the hug” is easy to apply to the wrong language."
        ]).concat(viewing(3, 4)), links: [watch(3), watch(4)],
      },
    ],
    faqs: [motion ? {
      question: ko ? "느리게 볼 때만 보이는 오류도 다시 만들어야 하나요?" : "Should every slow-motion flaw trigger another generation?",
      answer: ko ? "정상 속도로 먼저 보세요. 발이 바닥을 딛는 순간이나 시선이 바뀌는 순간처럼 이야기의 단서를 가리는 오류부터 고칩니다." : "Watch at normal speed first. Prioritize errors that obscure a story cue, such as a foot landing or a change of gaze.",
    } : {
      question: ko ? "두 언어에서 같은 자막 파일을 써도 될까요?" : "Can both cuts share one subtitle file?",
      answer: ko ? "장면 표시는 공유해도 좋습니다. 발화 순서가 달라지면 언어별로 자막 파일을 분리하고 각 음성에 맞춰 다시 읽어 봅니다." : "Share picture markers. Once the spoken order changes, keep separate subtitle files and read each against its own recording.",
    }],
    related: [
      { label: "EP.006", title: ko ? "루루와 니트 장면을 다시 만든 이유" : "Retaking the sweater scene", href: base + "/insights/pet-mind-sweater-retake" },
      { label: "Pet Mind", title: ko ? "멍냥마음 전편 보기" : "All Pet Mind episodes", href: base + "/services/pet-mind" },
      { label: ko ? "제작 기록" : "Production record", title: motion ? (ko ? "루루의 기다림에 7초를 더한 이유" : "Seven more seconds for Lulu") : (ko ? "모모의 꾹꾹이 영어 대본" : "Momo’s English script"), href: base + "/insights/" + petMindSlugs[motion ? 0 : 1] },
    ],
  };
}

export const petMindInsights = {
  "pet-mind-retake-budget": {
  "ko": {
    "slug": "pet-mind-retake-budget",
    "title": "50초 쇼츠에 180크레딧이면 충분할까? 다섯 번째 컷을 다시 만들 때의 계산법",
    "shortTitle": "50초 쇼츠의 재생성 예산 계산법",
    "description": "멍냥마음 6편의 초기 예산을 예로 들어 10초짜리 다섯 컷에 필요한 크레딧과 한 컷을 다시 만들 때의 추가분을 계산합니다.",
    "published": "2026-12-23",
    "updated": "2026-12-23",
    "eyebrow": "FourFeetz Studio",
    "category": "제작 기록",
    "readTime": "2분",
    "hero": "/pet-mind/retake-budget.svg",
    "heroAlt": "36크레딧씩 다섯 번은 180, 한 번을 더하면 216크레딧",
    "tags": [
      "Pet Mind",
      "Shorts",
      "Budget"
    ],
    "keywords": [
      "50초 쇼츠의 재생성 예산 계산법",
      "FourFeetz"
    ],
    "tools": [
      "FourFeetz"
    ],
    "characters": [
      "Lulu"
    ],
    "recordBasis": "FourFeetz Studio의 멍냥마음 6편 초기 기획과 수정 기록을 바탕으로 계산했습니다. 180크레딧은 당시 승인한 한도입니다. 실제 최종 차감액은 확인하지 못했습니다.",
    "verdict": "다섯 컷을 모두 첫 시도에 쓸 수 있다면 180크레딧으로 딱 맞습니다. 그런데 마지막 컷에서 지안의 손이 세 개로 보였습니다. 이때 예산표에 빠져 있던 항목이 드러났습니다. 한 컷을 다시 만들 여유가 전혀 없었습니다.",
    "sections": [
      {
        "id": "unit",
        "title": "영상 길이보다 먼저 생성 횟수를 셉니다",
        "paragraphs": [
          "첫 견적은 768p에서 10초 생성 한 번에 36크레딧이었습니다. 다섯 장면을 한 번씩 만들면 5 × 36 = 180입니다. 편집에서 마지막 장면을 6초만 쓰더라도 10초 단위로 결제했다면 남은 4초를 다른 장면의 생성 비용에서 뺄 수는 없습니다."
        ],
        "table": {
          "title": "같은 단가가 유지된다고 가정한 예산표",
          "headers": [
            "다시 만든 횟수",
            "전체 생성 횟수",
            "예상 크레딧"
          ],
          "rows": [
            [
              "0",
              "5",
              "180"
            ],
            [
              "1",
              "6",
              "216"
            ],
            [
              "2",
              "7",
              "252"
            ]
          ]
        }
      },
      {
        "id": "average",
        "title": "한 컷만 다시 만들었다면 평균은 1.2회",
        "paragraphs": [
          "앞 네 컷은 한 번씩, 마지막 컷만 두 번 만들었다고 가정해 보세요. 평균은 6 ÷ 5 = 1.2회입니다. 영상 제작 비용 계산기는 정수만 받으므로 생성당 36크레딧, 장면당 10초로 두고 두 번 계산합니다. 먼저 장면 수 4와 시도 횟수 1을 넣으면 144크레딧, 다음으로 장면 수 1과 시도 횟수 2를 넣으면 72크레딧입니다. 두 사용량을 더하면 216크레딧입니다. 묶음 구매액은 합산하지 마세요.",
          "모델을 바꾸면 계산도 달라집니다. 첫 다섯 번에 180을 썼고 새 모델의 화면에 48이 표시된다면 합계는 228입니다. 여기서 48은 계산 연습용 숫자입니다. 실제 작업에서는 새 모델의 생성 버튼 옆 단가를 기록하세요."
        ],
        "links": [
          {
            "text": "영상 제작 비용 계산기",
            "href": "/ko/tools/ai-video-cost-calculator"
          }
        ]
      },
      {
        "id": "reserve",
        "title": "한도가 고정돼 있다면 어떤 컷부터 만들까?",
        "paragraphs": [
          "이번 장면을 다시 기획한다면 지안의 손과 루루의 털, 니트 소매가 겹치는 컷부터 시험하겠습니다. 첫 결과를 보고 손을 화면 밖으로 옮길지, 앉은 자세를 바꿀지 결정할 수 있기 때문입니다.",
          "180 안에서 한 번의 재시도를 남기려면 새로 만드는 컷은 네 개까지입니다. 네 컷이 모두 10초라면 새 영상은 최대 40초입니다. 남은 10초를 채울 기존 영상이 없다면 길이나 예산을 먼저 조정해야 합니다."
        ],
        "links": [
          {
            "text": "손과 니트 때문에 다시 만든 마지막 컷",
            "href": "/ko/insights/pet-mind-sweater-retake"
          },
          {
            "text": "멍냥마음 6편 완성본 보기",
            "href": "/ko/services/pet-mind/ep6"
          }
        ]
      }
    ],
    "faqs": [
      {
        "question": "216크레딧이 실제 제작비인가요?",
        "answer": "216은 같은 가격으로 한 번 더 생성한 경우의 예시입니다. 실제 차감액은 모델별 사용 내역에서 확인하고, 충전 결제액과 구분해서 기록하세요."
      }
    ],
    "related": [
      {
        "label": "Pet Mind",
        "title": "손과 니트 때문에 다시 만든 마지막 컷",
        "href": "/ko/insights/pet-mind-sweater-retake"
      },
      {
        "label": "Pet Mind",
        "title": "멍냥마음 6편 완성본 보기",
        "href": "/ko/services/pet-mind/ep6"
      }
    ]
  },
  "en": {
    "slug": "pet-mind-retake-budget",
    "title": "Will 180 credits cover a 50-second short? Budgeting for a retake",
    "shortTitle": "A retake budget for a 50-second short",
    "description": "Use the original Pet Mind 6 plan to calculate the cost of five ten-second shots, then test what happens if the last shot needs a retake.",
    "published": "2026-12-23",
    "updated": "2026-12-23",
    "eyebrow": "FourFeetz Studio",
    "category": "Production Notes",
    "readTime": "2 min read",
    "hero": "/pet-mind/retake-budget.svg",
    "heroAlt": "Five runs at 36 credits cost 180. A sixth brings the estimate to 216.",
    "tags": [
      "Pet Mind",
      "Shorts",
      "Budget"
    ],
    "keywords": [
      "A retake budget for a 50-second short",
      "FourFeetz"
    ],
    "tools": [
      "FourFeetz"
    ],
    "characters": [
      "Lulu"
    ],
    "recordBasis": "Based on the original plan and revisions for Pet Mind 6. We approved a cap of 180 credits at the outset. The final debit was not verified.",
    "verdict": "The plan fit exactly until a third hand appeared in the last shot. We had budgeted for every second of the story and left no room to try again.",
    "sections": [
      {
        "id": "unit",
        "title": "Count runs before seconds",
        "paragraphs": [
          "Our initial quote was 36 credits for a ten-second generation at 768p. Five runs use 180 credits. If you pay for a full run and keep only six seconds, the unused four seconds cannot pay for the next shot."
        ],
        "table": {
          "title": "Estimates at a constant rate",
          "headers": [
            "Retakes",
            "Total runs",
            "Credits"
          ],
          "rows": [
            [
              "0",
              "5",
              "180"
            ],
            [
              "1",
              "6",
              "216"
            ],
            [
              "2",
              "7",
              "252"
            ]
          ]
        }
      },
      {
        "id": "average",
        "title": "One extra run means 1.2 attempts per shot",
        "paragraphs": [
          "Suppose four shots take one run each and the fifth takes two. The average is 6 ÷ 5 = 1.2. The video cost calculator accepts whole attempts. Set 36 credits per run and ten seconds per shot. Calculate four shots at one attempt each (144 credits), then one shot at two attempts (72 credits). Add the usage totals to get 216 credits. Keep pack purchases separate.",
          "If a different model quotes 48 credits after the first five runs, the total becomes 228. The 48 is illustrative. Record the quote on the generation screen whenever the model changes."
        ],
        "links": [
          {
            "text": "video cost calculator",
            "href": "/tools/ai-video-cost-calculator"
          }
        ]
      },
      {
        "id": "reserve",
        "title": "Which shot goes first under a hard cap?",
        "paragraphs": [
          "We would test the overlapping hand, fur and sleeve first. That gives us a chance to change the seated pose or frame the hand out before committing to the other shots.",
          "Reserving one of five runs leaves four new shots, at most 40 seconds before trimming. If you lack another ten seconds of usable footage, revise the duration or the cap before generating."
        ],
        "links": [
          {
            "text": "See why the final shot needed another take",
            "href": "/insights/pet-mind-sweater-retake"
          },
          {
            "text": "Watch episode 6",
            "href": "/services/pet-mind/ep6"
          }
        ]
      }
    ],
    "faqs": [
      {
        "question": "Was the final charge 216 credits?",
        "answer": "216 models one extra run at the original rate. Check the usage history for actual debits and keep pack purchases separate."
      }
    ],
    "related": [
      {
        "label": "Pet Mind",
        "title": "See why the final shot needed another take",
        "href": "/insights/pet-mind-sweater-retake"
      },
      {
        "label": "Pet Mind",
        "title": "Watch episode 6",
        "href": "/services/pet-mind/ep6"
      }
    ]
  }
},
  "pet-mind-sweater-retake": {
  "ko": {
    "slug": "pet-mind-sweater-retake",
    "title": "손이 세 개로 보인 마지막 컷, 루루와 니트를 남긴 이유",
    "shortTitle": "멍냥마음 6편의 마지막 컷 다시 만들기",
    "description": "멍냥마음 6편에서 앞 네 컷을 살리고 마지막 장면만 다시 만든 과정입니다. 손목과 소매를 따라가며 오류를 찾고, 니트 크기와 앉은 자세를 비교하는 방법을 소개합니다.",
    "published": "2026-12-23",
    "updated": "2026-12-23",
    "eyebrow": "FourFeetz 제작 기록",
    "category": "제작 기록",
    "readTime": "2분",
    "hero": "/pet-mind/ko6.webp",
    "heroAlt": "멍냥마음 6편, 지안의 옷 위에 누운 루루",
    "tags": [
      "Pet Mind",
      "Shorts",
      "HappyWan"
    ],
    "keywords": [
      "멍냥마음 6편의 마지막 컷 다시 만들기",
      "FourFeetz",
      "HappyWan"
    ],
    "tools": [
      "HappyWan",
      "H3 Nova"
    ],
    "characters": [
      "Lulu",
      "Jian"
    ],
    "recordBasis": "FourFeetz Studio가 멍냥마음 6편의 작업본과 수정 요청, 약 50.6초의 최종본을 바탕으로 작성했습니다.",
    "verdict": "루루가 지안의 옷 위에서 잠든 장면입니다. 그런데 지안의 손이 세 개로 보였습니다. 다섯 번째 컷을 고치면서 손이 제대로 나온 버전도 그대로 쓸 수 없었습니다. 지안이 불편하게 앉아 있거나 앞 장면보다 니트가 커 보이면, 잠든 루루보다 그 차이가 먼저 눈에 들어왔기 때문입니다.",
    "sections": [
      {
        "id": "cut",
        "title": "네 번째 컷의 끝을 기준으로 삼기",
        "paragraphs": [
          "앞의 네 장면은 유지했습니다. 다섯 번째 장면에서 필요한 건 루루가 계속 편안히 쉬는 모습과 그 곁에 앉은 지안이었습니다. 얼굴까지 화면에 넣을 필요는 없었습니다. 지안의 얼굴을 화면 밖에 두고 루루와 니트가 함께 보이는 구도로 범위를 좁혔습니다.",
          "비슷한 장면을 만들 때는 앞 컷의 마지막 화면을 옆에 띄워 보세요. 루루의 앞발을 기준으로 니트가 어느 쪽으로 얼마나 더 나와 있는지 보면 카메라와 피사체의 거리가 달라져도 옷 크기를 비교하기 쉽습니다."
        ]
      },
      {
        "id": "review",
        "title": "손가락을 세기 전에 소매를 따라가 보세요",
        "paragraphs": [
          "손이 털이나 옷에 가려질 때는 화면에 손 하나만 보이는 게 자연스러울 수도 있습니다. 손이 사라지기 직전, 가려진 순간, 다시 나온 직후의 세 화면을 차례로 비교해 보세요."
        ],
        "steps": [
          "어깨에서 팔꿈치, 소매 끝까지 시선을 옮기며 양팔을 따로 봅니다.",
          "소매가 끝나는 위치와 손목이 시작하는 위치를 맞춰 봅니다. 천 위에 주인 없는 손이 남는지 살핍니다.",
          "정상 속도로 돌아와 몸의 무게가 어디에 실리는지 봅니다. 손을 짚지 않고도 같은 자세를 유지할 수 있을지 직접 앉아 보면 어색한 부분을 찾기 쉽습니다."
        ]
      },
      {
        "id": "finish",
        "title": "다시 만든 한 컷을 앞 장면과 이어 보기",
        "paragraphs": [
          "H3 Nova에서도 다시 생성해 본 뒤 최종본에는 HappyWan으로 새로 만든 장면을 넣었습니다. 한 장면에서 내린 선택이라 모델 전체의 성능 차이로 해석하기는 어렵습니다. 편집에서는 마지막 자막과 음악이 끝나는 시점을 새 장면에 맞췄습니다.",
          "완성본의 마지막 두 장면을 처음에는 소리 없이 보세요. 장면이 바뀔 때 루루의 몸과 니트 가장자리 사이의 간격을 살핍니다. 두 번째는 소리를 켜고 마지막 문장을 읽은 뒤 루루에게 시선을 돌릴 시간이 있는지 확인해 보세요."
        ],
        "links": [
          {
            "text": "루루의 니트 편 완성 영상 보기",
            "href": "/ko/services/pet-mind/ep6"
          }
        ]
      }
    ],
    "faqs": [
      {
        "question": "손이 잘못 나온 부분만 잘라 내면 안 될까요?",
        "answer": "오류가 컷 끝에만 있다면 먼저 잘라 보고 마지막 자막을 읽을 시간이 남는지 확인합니다. 이 장면에서는 앉은 자세와 니트 크기도 함께 맞춰야 해서 다섯 번째 컷 전체를 교체했습니다."
      }
    ],
    "related": [{"label":"Pet Mind","title":"다섯 컷의 재생성 예산 계산법","href":"/ko/insights/pet-mind-retake-budget"},
      {
        "label": "Pet Mind",
        "title": "멍냥마음 6편 보기",
        "href": "/ko/services/pet-mind/ep6"
      },
      {
        "label": "FourFeetz",
        "title": "반려동물 동작 검수법",
        "href": "/ko/insights/pet-mind-motion-review"
      }
    ]
  },
  "en": {
    "slug": "pet-mind-sweater-retake",
    "title": "Three hands in the last shot: keeping Lulu and the sweater in frame",
    "shortTitle": "Retaking the final shot of Pet Mind 6",
    "description": "How we kept four shots and replaced the fifth in Pet Mind 6. Follow a sleeve to check a hand, compare sweater scale and review the seated pose.",
    "published": "2026-12-23",
    "updated": "2026-12-23",
    "eyebrow": "FourFeetz Production Record",
    "category": "Production Notes",
    "readTime": "2 min read",
    "hero": "/pet-mind/en6.webp",
    "heroAlt": "Lulu on Jian’s sweater in Pet Mind 6",
    "tags": [
      "Pet Mind",
      "Shorts",
      "HappyWan"
    ],
    "keywords": [
      "Retaking the final shot of Pet Mind 6",
      "FourFeetz",
      "HappyWan"
    ],
    "tools": [
      "HappyWan",
      "H3 Nova"
    ],
    "characters": [
      "Lulu",
      "Jian"
    ],
    "recordBasis": "FourFeetz Studio drew on the revision notes, working cuts and 50.6-second release of episode 6.",
    "verdict": "Lulu was asleep on Jian’s sweater, but Jian appeared to have three hands. Even with two hands, a stiff seated pose or a sweater that changed size pulled attention away from Lulu.",
    "sections": [
      {
        "id": "cut",
        "title": "Use the end of shot four as a reference",
        "paragraphs": [
          "We kept shots one through four. The closing image needed a resting dog and a seated owner. We framed Jian’s face out so the dog and the fabric could share the frame.",
          "Place the previous frame beside the retake. Compare how far the sweater extends beyond the dog’s paw. The paw gives you a reference even if the camera distance changes."
        ]
      },
      {
        "id": "review",
        "title": "Follow the sleeve before counting fingers",
        "paragraphs": [
          "One visible hand can be correct when the other is hidden by fur. Compare the frames just before, during and after the overlap."
        ],
        "steps": [
          "Trace each arm from shoulder to elbow to cuff.",
          "Match each wrist to a cuff. Look for a stray hand left on the fabric.",
          "Play at normal speed and check what supports the seated figure. Try the pose yourself to see whether it needs a supporting hand."
        ]
      },
      {
        "id": "finish",
        "title": "Review the cut in sequence",
        "paragraphs": [
          "We also tried a retake in H3 Nova. The finished sequence uses the HappyWan retake. This choice was specific to one shot. We adjusted the closing captions and music to the replacement.",
          "Watch the last two shots muted and follow the gap between Lulu and the sweater edge. Then listen and see whether you have time to look back at Lulu after reading the final line."
        ],
        "links": [
          {
            "text": "Watch the finished episode",
            "href": "/services/pet-mind/ep6"
          }
        ]
      }
    ],
    "faqs": [
      {
        "question": "Could a trim remove the extra hand?",
        "answer": "Try trimming an error at the edge of a shot and check the caption reading time. We replaced shot five because the pose and sweater scale also needed attention."
      }
    ],
    "related": [{"label":"Pet Mind","title":"Budgeting for retakes","href":"/insights/pet-mind-retake-budget"},
      {
        "label": "Pet Mind",
        "title": "Watch Pet Mind 6",
        "href": "/services/pet-mind/ep6"
      },
      {
        "label": "FourFeetz",
        "title": "Reviewing pet motion",
        "href": "/insights/pet-mind-motion-review"
      }
    ]
  }
},
  [petMindSlugs[2]]: { ko: seriesNote(2, "ko"), en: seriesNote(2, "en") },
  [petMindSlugs[3]]: { ko: seriesNote(3, "ko"), en: seriesNote(3, "en") },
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
