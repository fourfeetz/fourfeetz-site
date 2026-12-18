import type { ToolSlug } from "./calculations";

type Lesson = [heading: string, paragraphs: string[]];
type Workshop = { title: string; lessons: Lesson[]; example: string; query: string };
export const workshops: Record<ToolSlug, Record<"ko" | "en", Workshop>> = {
  "ai-video-cost-calculator": {
    ko: {
      title: "다섯 장면의 예산을 짜고 재생성 범위를 정하는 법",
      example: "장면별 난이도가 다를 때 총 8회 생성으로 계산하기",
      query: "shots=4&attempts=2&creditsPerGeneration=92&packCredits=1000&packPrice=10&secondsPerShot=5",
      lessons: [
        ["완성본을 먼저 소리로 재생해 보세요", [
          "루루가 보호자를 기다리는 편에서는 녹음된 마지막 문장이 화면보다 길었습니다. 목소리를 빠르게 재생하니 원래의 음색이 달라졌습니다. 결국 문 앞에 앉은 뒷모습과 몸을 말고 누운 모습을 길게 보여 주는 쪽을 택했습니다. 이처럼 대사 길이 때문에 생긴 문제라면 새 영상을 몇 초 만들지 정하기 전에 녹음부터 편집기에 올려 보세요.",
          "예를 들어 내레이션이 25초라면 문이 닫히는 순간, 귀를 세우는 순간, 문 앞에 앉는 순간, 옆으로 눕는 순간, 마지막 여운으로 나눠 봅니다. 종이에 각 장면의 시작 시각과 끝 시각을 쓰고 이미 갖고 있는 영상으로 채울 수 있는 칸에 표시합니다. 새로 만들어야 하는 칸만 장면 수에 넣으면 됩니다. 기존 영상이 2개라면 계산기에 넣을 새 장면은 3개입니다."
        ]],
        ["같은 평균에 가려진 어려운 동작 찾기", [
          "다섯 장면을 모두 새로 만든다고 가정하겠습니다. 문이 닫히는 장면은 1회, 귀를 움직이는 장면은 2회, 앉은 뒷모습은 1회, 몸을 말고 눕는 동작은 3회, 마지막 장면은 1회로 잡으면 합계는 8회입니다. 매번 92크레딧이라면 736크레딧이 필요합니다. 이 숫자는 예산을 짜기 위한 가정이며 루루 편의 실제 결제 내역과는 구분해 주세요.",
          "계산기는 장면마다 같은 정수 횟수를 적용합니다. 위 사례의 평균인 1.6을 반올림하면 10회가 됩니다. 정확한 계산을 원하면 한 번에 끝나는 세 장면을 묶어 3×1, 귀를 움직이는 장면은 1×2, 눕는 장면은 1×3으로 세 번 계산해 크레딧을 합치세요. 아래 예시 버튼은 총량을 빠르게 확인하도록 8회를 4×2로 묶었습니다. 이때 화면에 표시되는 완성 길이는 원래 다섯 장면의 길이와 다릅니다."
        ]],
        ["묶음 결제는 마지막에 한 번만 계산하세요", [
          "가상의 요금표에서 1,000크레딧이 10달러라면 736크레딧의 사용액은 7.36달러입니다. 잔액이 없다면 한 묶음을 사서 264크레딧을 남깁니다. 앞에서 나눈 세 번의 계산 결과에서 구매 금액까지 더하면 각 작업마다 새 묶음을 사는 것으로 처리돼 지출이 부풀려집니다. 한 계정의 잔액을 공유한다면 필요한 크레딧부터 모두 더하세요.",
          "영상이 거의 완성된 시점에 한 장면을 세 번 더 시험하면 276크레딧이 듭니다. 기존 합계는 1,012크레딧으로 바뀌고 묶음 하나로는 12크레딧이 부족해집니다. 두 번만 시험하면 총 920크레딧이므로 추가 구매가 필요 없습니다. 세 번째 결과가 꼭 필요한지 판단할 시점은 바로 이 경계입니다. 서비스가 낱개 결제나 구독 잔액을 지원하면 실제 결제 조건에 맞춰 다시 비교하세요."
        ]],
        ["다시 만들 장면과 편집으로 살릴 장면 나누기", [
          "강아지가 문을 바라보는 첫 프레임부터 목줄 색이 다르면 같은 입력으로 다시 생성하기 전에 기준 사진부터 고칩니다. 처음 3초는 자연스럽고 마지막에 발이 미끄러진다면 가장 마지막으로 쓸 수 있는 프레임을 표시합니다. 다음 컷에서 문손잡이나 보호자의 손을 보여 줘도 이야기가 이어진다면 앞부분을 사용할 수 있습니다.",
          "반대로 주인공이 앉았다 눕는 과정 자체가 핵심이라면 그 부분을 잘라 버리기 어렵습니다. 첫 시도에서는 카메라를 고정하고 자세 변화만 확인하세요. 다음 시도에서는 출발 자세나 동작의 크기 중 한 가지만 바꿉니다. 변경한 조건과 실패한 시각을 짝지어 적으면 남은 크레딧을 어디에 쓸지 판단하기 쉬워집니다."
        ]],
        ["다음 편을 위해 실제 사용량 기록하기", [
          "작업을 마치면 장면별로 생성 횟수, 차감된 크레딧, 채택한 구간의 길이, 제외한 이유를 적습니다. 5초짜리 결과 여덟 개에서 각각 2초만 남았다면 쓸 수 있는 분량은 16초입니다. 앞의 736크레딧을 16으로 나누면 채택한 영상 1초당 46크레딧입니다. 이 값으로 비슷한 난이도의 다음 작업을 비교해 보세요.",
          "영어판을 만들 때는 영상이 그대로 쓰이는 컷을 다시 예산에 넣지 않습니다. 발화 길이가 달라져 새 동작이 필요한 부분만 별도 항목으로 남겨 두세요. 녹음, 자막 검수, 음악 사용권, 수정 작업 시간은 생성기에서 차감한 크레딧과 별개로 기록해야 전체 제작비를 설명할 수 있습니다. 같은 날 여러 편을 제작했다면 음악처럼 함께 쓰는 비용은 한 번만 적고 회차별로 나눈 기준을 메모해 두세요. 예산과 실제 차감 내역이 다른 경우에는 무료 재시도나 크레딧 환급 여부도 확인합니다. 이미 포함된 서비스 이용권으로 처리한 작업은 현금 지출과 구분해 적으세요. 남은 잔액을 다음 작업에 넘길 수 있는지도 함께 기록하면 묶음 구매 시점을 정하기 좋습니다."
        ]]
      ]
    },
    en: {
      title: "Budget a five-shot story before buying another credit pack",
      example: "Try eight generations grouped as four shots with two attempts each",
      query: "shots=4&attempts=2&creditsPerGeneration=92&packCredits=1000&packPrice=10&secondsPerShot=5",
      lessons: [
        ["Time the voice before counting shots", [
          "In our film about Lulu waiting by the door, the last sentence ran beyond the picture. Speeding up the reading changed the voice. We gave the picture more time with a seated rear view and a second shot of Lulu curled beside the door. A timing problem had become a question about which pictures we actually needed.",
          "Try laying a 25-second voice track on an empty timeline. Mark the door closing, an ear lifting, the seated pose, the change to lying down and the final pause. Place a still in each space and listen without watching the playhead. Cross out any space you can fill with an existing take. If two clips already work, enter three new shots in the calculator."
        ]],
        ["Give difficult movements their own allowance", [
          "Suppose all five pictures need motion. Allow one attempt for the door, two for the ear, one for the seated shot, three for lying down and one for the closing hold. That makes eight generations. At an illustrative 92 credits each, the total is 736 credits. These figures are a planning exercise. We did not use a billing statement from the Lulu film.",
          "The form takes a whole number of attempts per shot. Rounding the average of 1.6 to two would budget ten generations. For an exact breakdown, run three shots once, one shot twice and one shot three times. Add the credits from those runs. The example below groups eight generations as four times two for a quick cost check. Ignore the duration in that shortcut because your actual edit contains five shots."
        ]],
        ["Find the point where one retry changes the bill", [
          "Assume an empty account and a pack of 1,000 credits for ten dollars. The eight attempts consume $7.36 of value. You pay ten dollars and have 264 credits left. If you buy from one shared balance, round up to whole packs only after combining all the work. Adding the purchase prices of the three separate runs would overstate the bill.",
          "Now imagine three extra tests of the hardest pose. They cost another 276 credits and bring the total to 1,012. You would cross the pack boundary by just twelve credits. Two extra tests put the project at 920. Before buying, check whether your account has a balance, whether it expires and whether smaller purchases are available."
        ]],
        ["Decide what deserves a new take", [
          "If the collar is already wrong in frame one, correct the reference image first. If a paw slips at the end of an otherwise useful shot, mark the last clean frame. Cut to a hand on the door handle and play the sequence with sound. The audience might already have seen everything the reaction needed to convey.",
          "A different decision applies when the change in posture is the point of the shot. Lock the camera and test just that movement. On the next attempt change either the starting pose or the distance the animal moves. Record the time of the first broken frame next to the change. This gives the next editor a reason to keep or abandon that approach."
        ]],
        ["Measure the seconds that survived the edit", [
          "Eight five-second outputs might yield only two usable seconds each. Divide 736 credits by those sixteen seconds and the effective cost becomes 46 credits per usable second. Compare similar shots next time. A sleeping close-up and a dog rolling onto its side deserve different allowances.",
          "For a second language edition, mark every shot that can keep the same timing. Budget new motion only where the translated line needs it. Track narration, music rights, caption review and editing hours separately. When you quote a revision, you can explain which costs come from the generator and which come from the work around it. Keep the original receipt with the model name, clip length and resolution. If the plan changes, you can still reconstruct the estimate without applying a new rate to an older project."
        ]]
      ]
    }
  },
  "aspect-ratio-calculator": {
    ko: {
      title: "가로 영상에서 고양이와 종이 나비를 함께 살리는 세로 편집",
      example: "4K 가로 원본을 가로 1080픽셀의 9대16 화면으로 잘라 보기",
      query: "width=3840&height=2160&ratioWidth=9&ratioHeight=16&outputWidth=1080",
      lessons: [
        ["화면에서 무슨 일이 일어나는지 한 줄로 적기", [
          "고양이가 종이 나비를 발견하고 코를 가까이 가져가는 장면을 생각해 보세요. 얼굴만 크게 남겨도 고양이는 선명합니다. 다만 화면 밖으로 나비가 사라지면 관객에게는 고양이가 바닥을 내려다보는 장면으로 보입니다. 편집기의 세로 프로젝트를 만들기 전에 이 컷을 한 문장으로 설명해 보세요. 그 문장에 등장하는 두 대상이 어느 순간에 함께 보여야 하는지가 첫 번째 기준입니다.",
          "원본을 처음, 중간, 끝에서 각각 멈추고 코끝과 나비 끝의 위치를 표시하세요. 두 물체가 가장 멀어지는 프레임도 한 장 더 확인합니다. 첫 프레임에서만 맞춰 놓으면 중간에 나비가 흔들리거나 고양이가 뒤로 물러날 때 이유를 알 수 없는 빈 공간이 생깁니다. 발을 내미는 순간이 결말이라면 발끝까지 표시해야 합니다."
        ]],
        ["남는 면적과 출력 해상도를 따로 읽기", [
          "가로 1920, 세로 1080인 화면에서 높이를 모두 쓰고 9대16으로 채우면 계산상 가로 폭은 1080에 9를 곱하고 16으로 나눈 607.5픽셀입니다. 편집 화면에서는 약 608픽셀로 보면 됩니다. 원래 가로 폭의 약 31.6%가 남고 양쪽에서 합계 약 68.4%를 덜어 냅니다. 가운데를 기준으로 자를 때 원본의 가로 좌표 약 656부터 1264까지가 보입니다.",
          "이 수치는 화면에 남는 면적을 말합니다. 화질이 31.6%가 됐다는 뜻으로 읽으면 안 됩니다. 가로 1080, 세로 1920으로 내보내려면 잘라 낸 폭을 약 1.78배로 키웁니다. 원본에 없던 수염과 종이 무늬가 저절로 복원되지는 않습니다. 같은 구도를 3840×2160으로 촬영했다면 잘라 낸 폭은 1215픽셀입니다. 구도는 같지만 출력 폭보다 여유가 생깁니다."
        ]],
        ["중심 이동만으로 해결할 수 있는지 계산하기", [
          "예시로 코끝이 왼쪽에서 780픽셀, 나비 끝이 1480픽셀에 있다고 가정하겠습니다. 거리가 700픽셀이므로 607.5픽셀 폭에 두 점을 동시에 넣을 수 없습니다. 잘라 내는 창을 오른쪽으로 옮기면 나비는 돌아오지만 코끝이 사라집니다. 반대로 두 점의 거리가 460픽셀이라면 약 148픽셀의 여유를 양옆에 나눠 배치할 수 있습니다.",
          "화면에 꼭 남길 대상의 가장자리를 기준으로 거리를 재세요. 눈동자 중심만 포함하고 귀와 주둥이를 잘라 버리는 실수를 줄일 수 있습니다. 편집기에 가이드 선이 없다면 원본 위에 세로 직사각형을 그린 복사본을 만든 뒤 중심을 좌우로 옮겨 보세요. 이 단계에서 배치를 정하면 불필요한 영상 재생성을 줄일 수 있습니다."
        ]],
        ["한 화면에 들어오지 않는 두 대상을 연결하기", [
          "첫 컷에서는 시선이 바뀌기 직전까지 고양이를 잡고, 두 번째 컷에서는 고양이가 바라본 방향에 종이 나비를 보여 주세요. 세 번째 컷에서 두 대상이 가까워졌을 때 같은 화면에 담습니다. 종이가 스치는 소리를 두 번째 컷보다 조금 앞에 두면 시선을 옮기는 이유를 소리로 먼저 전달할 수 있습니다.",
          "거리 자체가 중요한 장면은 가로 원본을 축소해 전부 보여 주고 남는 위아래 공간을 제목이나 설명에 쓰는 방법도 있습니다. 배경을 확장할 때는 바닥 나뭇결이 끊기는 곳이나 새로 생긴 발을 확인하세요. 화면을 억지로 세로로 늘리면 동그란 눈과 얼굴 비율이 함께 바뀝니다."
        ]],
        ["휴대전화에서 무음과 실제 소리로 두 번 검수하기", [
          "먼저 무음으로 재생해 고양이가 무엇을 보고 있는지 설명할 수 있는지 확인합니다. 오른쪽 조작 버튼과 아래쪽 설명이 보이는 화면에서 나비, 자막, 채널 로고가 겹치는지도 확인하세요. 기기와 앱 화면마다 가려지는 영역이 달라지므로 모든 영상에 같은 여백을 강제로 적용하기보다 게시 화면을 기준으로 위치를 조정합니다.",
          "이제 소리를 켜고 첫 시선 이동과 종이 소리가 이어지는지 들어 보세요. 이동을 따라가도록 화면 중심에 키프레임을 넣었다면 시선이 멈춘 뒤 배경이 더 움직이지 않는지 살핍니다. 마지막으로 가로 원본과 세로 편집본을 별도 프로젝트로 남겨 두면 다음에 정사각형 표지가 필요할 때 이미 잘린 영상에서 다시 잘라 내는 일을 피할 수 있습니다. 한글 자막과 영문 자막은 같은 뜻이어도 줄 길이가 달라집니다. 가장 긴 문장을 두 언어로 각각 표시한 화면을 저장해, 자막이 두 줄이 되는 순간에도 주인공의 눈과 나비가 모두 보이는지 비교하세요. 동일한 화면에서 자막을 끈 버전도 확인하세요. 무음으로 봤을 때 시선과 움직임만으로 의미가 통하면 글자가 동작을 대신 설명하는 부분을 줄여 볼 수 있습니다."
        ]]
      ]
    },
    en: {
      title: "Keep the cat and the paper butterfly in a vertical edit",
      example: "Try a 4K landscape source with a 1080-pixel-wide vertical output",
      query: "width=3840&height=2160&ratioWidth=9&ratioHeight=16&outputWidth=1080",
      lessons: [
        ["Decide what the viewer needs to see", [
          "A cat spots a paper butterfly and leans forward to investigate. A tight portrait might look lovely, yet a viewer who cannot see the butterfly sees a cat looking down at an empty floor. Write the action in one sentence before opening a vertical sequence. Underline the subjects that must be visible together. Decide when the audience can discover the second one.",
          "Pause at the first, middle and last frames. Mark the nose and the far wing. Add the frame where the distance between them is greatest. A crop approved on the opening frame alone may lose the butterfly as it rocks backward. Include the tip of the paw in your marks if the final tap is the payoff."
        ]],
        ["Read retained area separately from output size", [
          "A 1920 by 1080 landscape frame cropped to fill a 9 by 16 canvas uses the full height. Multiply 1080 by nine and divide by sixteen. The resulting width is 607.5 source pixels, roughly 608 in an editor. A centered window extends from approximately x=656 to x=1264. About 31.6 percent of the original area survives, with the remainder removed from the sides.",
          "That percentage describes composition. It cannot measure the sharpness of fur. A 1080 by 1920 export enlarges the cropped width by about 1.78 times. Compare a whisker and the folded edge of the paper at actual size. With a 3840 by 2160 source the same crop keeps 1215 pixels across. The framing problem remains, but you have enough samples to scale down to 1080."
        ]],
        ["Check whether sliding the crop will work", [
          "Put the nose at x=780 and the wing at x=1480. The gap is 700 pixels, wider than the available 607.5. Move right and you recover the wing at the expense of the nose. If the gap is only 460 pixels, about 148 pixels remain for breathing room across both sides. Try shifting the window before planning a second shot.",
          "Measure the outermost features that carry the action. Centering on the eyes can leave half a muzzle outside the frame. Draw a tall rectangle over a duplicate still and slide it between the measured positions. This inexpensive check can save a new generation."
        ]],
        ["Use the cut to connect distant subjects", [
          "Hold on the cat until its gaze changes. Cut to the paper in the direction of the look. Return to both subjects once they are close enough to share the frame. Bring in the rustle just before the insert so the audience hears a reason for the reaction.",
          "If the distance matters, fit the entire wide picture inside a vertical canvas. The space above and below can carry a short title or a translation. If you extend the floor with a generative tool, inspect the wood grain and count the paws around the seam. Stretching the picture vertically changes the proportions of the face."
        ]],
        ["Review on a phone twice", [
          "Watch once with the sound muted. Can you say what the cat is watching? Preview the clip with the player controls and description visible. Look for a wing hidden by a button or a subtitle crossing the logo. Controls vary across displays, so check the intended viewing surface before deciding where to put the caption.",
          "Turn the sound back on and compare the first glance with the paper rustle. If you animated the crop, make sure the background stops moving when the gaze settles. Keep the landscape master and the vertical edit as separate timelines. A later square cover can then use the original width instead of cutting down a portrait export again. Test the longest subtitle in each language separately. A translated sentence that wraps to two lines may cover the very object that prompted the reaction. Save a still from each version for comparison before you approve the final placement. Also try a freeze frame at the furthest reach of the paw. A crop that works during the pause can still clip the tip of a moving toe."
        ]]
      ]
    }
  },
  "video-file-size-calculator": {
    ko: {
      title: "60초 쇼츠를 용량 제한 안에 담는 편집과 검수 순서",
      example: "60초 영상에 6.2Mbps와 오디오 128kbps 적용하기",
      query: "seconds=60&videoMbps=6.2&audioKbps=128",
      lessons: [
        ["내보내기 창에서 어떤 숫자를 가져올까요?", [
          "내보내기 화면에 영상 크기 1080×1920, 초당 30프레임, 목표 비트레이트 8Mbps, 최대 비트레이트 12Mbps가 함께 표시된다고 가정해 보겠습니다. 이 계산기에 넣는 값은 목표 평균에 해당하는 8입니다. 최대값은 복잡한 순간에 잠깐 허용하는 범위이므로 전체 길이에 곱하면 실제보다 큰 파일을 예상할 수 있습니다. 화질 중심 모드에서 평균이 보이지 않으면 짧은 구간을 먼저 출력해 측정합니다.",
          "길이는 타임라인에 놓인 모든 원본 파일의 합계가 아니라 내보내기 시작점부터 종료점까지입니다. 로고가 영상과 겹쳐 있으면 길이에 더하지 않고 끝에 별도 화면을 붙였다면 그만큼 더합니다. 마지막 음악이 화면 뒤로 남아 검은 화면이 생기지 않았는지도 확인하세요. 1분 8초는 68초로 입력합니다. 1.08로 입력하면 1초가 조금 넘는 분량으로 계산됩니다."
        ]],
        ["음악과 내레이션은 몇 번 더해야 할까요?", [
          "내레이션과 배경음악을 편집기에서 두 줄로 관리하더라도 최종 파일에 스테레오 오디오 한 트랙으로 합쳤다면 인코더에 표시된 오디오 비트레이트를 한 번만 넣습니다. 한국어 음성과 영어 음성을 별도의 선택 가능한 트랙으로 한 파일에 내보내는 경우는 두 트랙의 평균을 더합니다. 언어별로 파일 두 개를 만들었다면 각 파일의 실제 재생 시간으로 따로 계산하세요.",
          "오디오 128kbps는 0.128Mbps입니다. 영상 8Mbps와 합치면 초당 8.128메가비트입니다. 60초 동안 487.68메가비트가 쌓이고, 8비트가 1바이트이므로 8로 나누면 약 60.96MB가 됩니다. 이 파일은 이진 단위를 사용하는 프로그램에서 약 58.14MiB로 보일 수 있습니다. 표시 숫자가 달라도 같은 파일일 수 있으므로 전송 전후에는 바이트 수를 비교하세요."
        ]],
        ["50MB 제한에서 비디오 목표값 역산하기", [
          "예를 들어 전달처의 한도가 50MB이고 영상 길이는 60초라고 합시다. 총량에 8을 곱하고 60으로 나누면 영상과 소리를 합쳐 초당 약 6.667메가비트를 쓸 수 있습니다. 여기에서 오디오 0.128을 빼면 비디오에 쓸 수 있는 이론값은 약 6.539Mbps입니다. 한도에 딱 맞춰 설정하면 파일 구조 정보나 실제 평균의 차이 때문에 제출이 어려울 수 있습니다.",
          "이 예시에서는 비디오 목표를 6.2Mbps로 낮춰 봅니다. 예상 크기는 47.46MB로 한도까지 약 2.54MB가 남습니다. 이 여유는 작업용 출발점입니다. 실제 크기가 50MB 안에 들어오는지는 완성 파일 속성에서 확인해야 합니다. 한도가 50MiB로 표기돼 있다면 먼저 52.4288MB로 환산해서 같은 순서를 적용합니다. 전달처가 총 첨부 용량에도 제한을 둔다면 함께 보내는 썸네일과 자막에 필요한 공간을 먼저 빼고 계산하세요. 영상만 한도 안에 들어와도 다른 자료와 묶었을 때 전송이 중단될 수 있습니다."
        ]],
        ["털과 자막이 함께 움직이는 구간을 골라 비교하기", [
          "모모가 담요를 누르는 장면처럼 가느다란 털과 섬유가 동시에 움직이는 구간을 고르세요. 같은 시작점과 끝점에서 두 가지 목표 비트레이트로 내보내면 움직임에 따라 얼마나 무늬가 뭉개지는지 비교할 수 있습니다. 인코더 종류와 해상도, 프레임 수까지 한꺼번에 바꾸면 어느 설정이 영향을 줬는지 구분하기 어렵습니다.",
          "첫 번째 재생에서는 고양이 발이 담요에서 떨어지는 순간 주변에 네모난 얼룩이 생기는지 봅니다. 두 번째는 흰 자막의 테두리와 작은 로고 주변이 떨리는지 확인합니다. 세 번째는 이어폰으로 내레이션의 마지막 음절과 배경음의 잔향을 듣습니다. 말끝이 잘린다면 음질 설정을 높이기 전에 내보내기 범위부터 확인하세요."
        ]],
        ["검수용 파일과 보관용 원본 구분하기", [
          "작은 파일이 필요하다는 이유로 보관용 원본까지 덮어쓰면 다음 편집에서 손해가 큽니다. 원본 프로젝트, 고화질 완성본, 공유용 사본을 구분하고 파일명에는 회차와 언어, 용도를 넣습니다. 수정 요청이 오면 공유용 사본을 다시 압축하지 말고 원본 프로젝트에서 같은 설정으로 새로 내보냅니다.",
          "전송할 때에는 영상 한 개의 크기와 전체 묶음의 크기를 따로 기록하세요. 한 편이 47.46MB인 파일 열 개는 영상만 약 474.6MB입니다. 표지와 자막 파일도 필요하면 실제 크기를 더합니다. 최종 전달 전에는 받은 쪽에서 쓰는 기기에서 재생해 첫 화면과 마지막 화면, 소리, 자막 언어가 모두 맞는지 확인합니다."
        ]]
      ]
    },
    en: {
      title: "Fit a one-minute Short under a delivery limit",
      example: "Load the 60-second example with 6.2 Mbps video and 128 kbps audio",
      query: "seconds=60&videoMbps=6.2&audioKbps=128",
      lessons: [
        ["Find the right number in the export panel", [
          "An export panel might show 1080 by 1920, thirty frames per second, a target of 8 Mbps and a maximum of 12 Mbps. Enter eight for the average video rate. The maximum permits brief bursts when the scene becomes complex. Multiplying that ceiling by the whole duration can make a manageable delivery look too large. For a quality-based encoder with no target average, render a sample first.",
          "Measure from the export in point to the out point. A logo over the picture adds no time. A closing card after the picture does. Check for a music tail that leaves an accidental black screen after the final frame. Convert one minute and eight seconds to 68 seconds. Entering 1.08 would describe barely more than one second of footage."
        ]],
        ["Count the tracks that reach the viewer", [
          "Narration and music may occupy two rows on the timeline. If you mix them into a single stereo stream, enter its encoded rate once. If the delivery contains selectable Korean and English audio tracks, add their average rates together. For two separate language exports, calculate each file using its actual duration.",
          "An audio stream at 128 kbps contributes 0.128 Mbps. With video at 8 Mbps the total is 8.128 megabits per second. Over sixty seconds that adds up to 487.68 megabits. Divide by eight to get 60.96 MB. A utility reporting binary units may show roughly 58.14 MiB for the same data. Compare the byte counts when checking whether two copies match."
        ]],
        ["Work backward from a 50 MB cap", [
          "Suppose a client portal accepts a maximum of 50 decimal megabytes for a sixty-second video. Multiply fifty by eight and divide by sixty. You have about 6.667 Mbps for everything. Subtract 0.128 Mbps for audio and the theoretical video ceiling is about 6.539 Mbps. Aiming exactly at that boundary leaves little room for container data and variations in the actual average.",
          "Try 6.2 Mbps for video. The estimate drops to 47.46 MB, leaving 2.54 MB of room. This margin is a starting point for this particular file. Check the completed export before submitting. If the portal specifies 50 MiB, convert the limit to 52.4288 decimal MB before repeating the calculation."
        ]],
        ["Stress-test the fur, blanket and captions", [
          "Choose a passage where fine fur and fabric move together, such as Momo lifting a paw from the blanket. Export the same interval at two different target rates. Keep the codec, dimensions and frame rate unchanged so the comparison tells you something about bitrate. A stationary title card alone makes a poor sample of this scene.",
          "On the first pass look for blocks around the paw as it separates from the fabric. On the second, watch the outlines of white subtitles and the smallest lettering in the logo. Listen through headphones on the third pass. If the last spoken syllable disappears, check the end of the export range before increasing the audio rate."
        ]],
        ["Keep a master and a review copy", [
          "Save the editable project, a high-quality master and the smaller delivery under different names. Include the episode, language and purpose in each filename. When a caption changes, return to the timeline and export again. Recompressing a small review copy can make fine lettering and fur progressively softer.",
          "Check both the single-file limit and the combined delivery. Ten files at 47.46 MB each total roughly 474.6 MB before thumbnails and subtitle files. Open the delivered version on the intended device. Scrub to the end, check the language and listen to the last line. Finally record the actual size beside the estimate. That comparison is a useful starting point for the next episode with a similar mix of motion and dialogue. If the measured file is unexpectedly large, check the exported track list for a second audio stream and confirm the encoder used the intended target rate. Repeat the test on the same interval after changing one setting."
        ]]
      ]
    }
  }
};
