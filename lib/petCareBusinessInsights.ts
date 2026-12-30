import type { ProductionInsight } from "@/lib/productionInsights";

export const petCareBusinessInsightSlugs = ["pet-sitter-checklist-care-log","pet-grooming-business-operations-templates","pet-memorial-photo-album-or-video"] as const;
export type PetCareBusinessInsightSlug = (typeof petCareBusinessInsightSlugs)[number];

export const petCareBusinessInsights: Record<PetCareBusinessInsightSlug, Record<"en" | "ko", ProductionInsight & { heroAlt: string }>> = {
  "pet-sitter-checklist-care-log": {
    "en": {
      "slug": "pet-sitter-checklist-care-log",
      "hero": "/images/shorts/haru-luna/haru-luna-rainy-evening-vertical-v2-poster.webp",
      "published": "2026-12-30",
      "updated": "2026-12-30",
      "heroFit": "contain",
      "tools": [],
      "characters": [],
      "eyebrow": "FourFeetz Practical Pet Care Guide",
      "title": "Free Pet Sitter Checklist and Printable Pet Care Log",
      "shortTitle": "Pet Sitter Checklist & Care Log",
      "description": "Prepare a pet sitter handoff with routines, feeding and medication instructions, emergency contacts, daily records, and a free printable checklist sample.",
      "heroAlt": "FourFeetz dog and cat story illustration",
      "heroCaption": "Studio illustration, not a photograph of a real pet-sitting assignment.",
      "readTime": "6 min read",
      "verdict": "A good pet-sitter handoff answers three questions: what is normal for this pet, what should the sitter record, and whom should they contact if something changes?",
      "category": "Pet Care Guide",
      "tags": [
        "Pet care",
        "Pet sitter",
        "Printable checklist"
      ],
      "keywords": [
        "pet sitter checklist",
        "printable pet care log",
        "pet care handoff",
        "dog sitter instructions"
      ],
      "sections": [
        {
          "id": "handoff",
          "title": "Start with one page the sitter can find immediately",
          "paragraphs": [
            "A care handoff is not a biography. Give the sitter the pet's name, distinguishing details, usual routine, owner contact and an alternate contact. Write the dates and times the sitter will be responsible for the animal. A paper copy by the pet supplies and one secure digital copy for the assigned sitter are usually simpler than a long chain of text messages.",
            "Before you leave, walk through the sheet together. Check that the sitter can locate food, bowls, leash, carrier, cleaning supplies and the vet's contact details. If any instruction changes after the handoff, replace the old version instead of sending a correction that might be overlooked."
          ],
          "bullets": [
            "Owner and alternate contact, plus veterinary clinic contact",
            "Feeding routine and where supplies are kept",
            "Walk or litter-box routine, familiar cues, and escape risks",
            "Confirmed medication instructions, if applicable",
            "What to record and how to reach the owner if a concern arises"
          ]
        },
        {
          "id": "daily-log",
          "title": "What goes in a printable daily care log?",
          "paragraphs": [
            "Keep the fields short enough to fill out during a normal visit. Record observations rather than conclusions: 'left half of dinner' is more useful than 'not feeling well'. A care log helps the owner review what happened; it does not diagnose illness."
          ],
          "table": {
            "title": "Example daily record (fictional entries)",
            "headers": [
              "When",
              "What was observed",
              "Action and follow-up"
            ],
            "rows": [
              [
                "08:00",
                "Ate the usual breakfast",
                "Refilled water"
              ],
              [
                "12:15",
                "Walk completed; returned normally",
                "Checked leash and door"
              ],
              [
                "18:20",
                "Left half of the offered food",
                "Noted the change; informed owner under agreed plan"
              ],
              [
                "20:00",
                "Settled on usual bed",
                "Sent daily summary"
              ]
            ]
          }
        },
        {
          "id": "medication",
          "title": "Record instructions; do not invent them",
          "paragraphs": [
            "If the animal has prescribed medication, the owner should copy the veterinarian-confirmed instructions into the handoff and check them against the labeled package. The sitter records what actually happened and follows the agreed contact plan if an instruction is unclear or a dose is missed. Never improvise a dose, change a schedule, or give something new based on a worksheet.",
            "Agree beforehand who can make decisions and how to reach veterinary care. If a concerning change or urgent situation occurs, contact the appropriate veterinarian rather than relying on an online checklist. The log is a record-keeping tool, not medical advice."
          ]
        },
        {
          "id": "security",
          "title": "Share the minimum information needed",
          "paragraphs": [
            "Keep the care record focused on the animal. Avoid storing door codes, account passwords, payment data or unnecessary home addresses in a shared PDF or editable document. Share access details separately through the agreed secure method and remove access when the assignment ends.",
            "A daily log should be handed back to the owner privately, not posted to a public group. A sitter can share the completed log with the responsible owner, but should not distribute the original paid template."
          ]
        },
        {
          "id": "download",
          "title": "Try a free printable checklist before buying a kit",
          "paragraphs": [
            "Open the free English pet care checklist PDF to see the sample layout and print a test copy. The sample is one page, not the complete kit. If you need a repeatable handoff, feeding and medication record, daily log and closing report, see the English Pet Care Record Kit for the complete contents, license and current checkout availability."
          ],
          "links": [
            {
              "text": "free English pet care checklist PDF",
              "href": "/downloads/store/pet-care-record-kit-preview-en.pdf"
            },
            {
              "text": "English Pet Care Record Kit",
              "href": "/store/pet-care-record-kit"
            }
          ]
        },
        {
          "id": "handover-end",
          "title": "Finish with a clear closing summary",
          "paragraphs": [
            "At the end of the assignment, group the records by date. Highlight any incomplete task or unusual observation, give the owner the remaining supplies and return keys or access as agreed. Ask whether the routine needs updating before the next booking. A simple consistent handoff is more useful than a visually elaborate form nobody completes."
          ]
        }
      ],
      "faqs": [
        {
          "question": "Can I print the sample without buying?",
          "answer": "Yes. The linked English PDF sample is a separate one-page preview for checking the layout. The complete kit provides additional forms."
        },
        {
          "question": "Can a printed record replace veterinary guidance?",
          "answer": "No. It records confirmed instructions and observations only. Consult a veterinarian for medical concerns."
        },
        {
          "question": "Can I send a completed form to my sitter?",
          "answer": "The owner may share the completed record with the actual caregiver. Keep private information minimal and do not redistribute paid blank templates."
        }
      ],
      "related": [
        {
          "label": "Free sample",
          "title": "English printable pet care checklist",
          "href": "/downloads/store/pet-care-record-kit-preview-en.pdf"
        },
        {
          "label": "Complete kit",
          "title": "Pet Care Record Kit",
          "href": "/store/pet-care-record-kit"
        },
        {
          "label": "Related guide",
          "title": "Pet business operations templates",
          "href": "/insights/pet-grooming-business-operations-templates"
        }
      ],
      "serviceCta": {
        "href": "/store/pet-care-record-kit",
        "title": "Need more than a one-page checklist?",
        "description": "Review the full care record kit, editable forms and usage terms before purchasing.",
        "label": "View care record kit"
      }
    },
    "ko": {
      "slug": "pet-sitter-checklist-care-log",
      "hero": "/images/shorts/haru-luna/haru-luna-rainy-evening-vertical-v2-poster.webp",
      "published": "2026-12-30",
      "updated": "2026-12-30",
      "heroFit": "contain",
      "tools": [],
      "characters": [],
      "eyebrow": "FourFeetz 반려동물 돌봄 가이드",
      "title": "펫시터 체크리스트 무료 PDF와 반려동물 돌봄 기록지 작성법",
      "shortTitle": "펫시터 체크리스트와 돌봄 기록지",
      "description": "펫시터에게 반려동물을 맡기기 전 준비할 인계 정보, 식사·복약 기록, 비상연락처, 하루 일지와 무료 인쇄용 체크리스트 예시를 안내합니다.",
      "heroAlt": "강아지 하루와 고양이 루나의 FourFeetz 스튜디오 일러스트",
      "heroCaption": "실제 펫시팅을 촬영한 사진이 아닌 스튜디오 예시 이미지입니다.",
      "readTime": "약 6분",
      "verdict": "좋은 인계 기록은 평소 상태, 기록할 항목, 달라진 일이 있을 때 연락할 사람을 분명하게 정리합니다.",
      "category": "반려동물 돌봄 가이드",
      "tags": [
        "반려동물 돌봄",
        "펫시터",
        "체크리스트"
      ],
      "keywords": [
        "펫시터 체크리스트",
        "반려동물 돌봄 기록지",
        "돌봄 인계",
        "무료 PDF"
      ],
      "sections": [
        {
          "id": "handoff",
          "title": "먼저 한 장으로 인계 내용을 정리하세요",
          "paragraphs": [
            "돌봄을 맡길 날짜와 시간, 반려동물의 이름과 특징, 평소 생활 루틴, 보호자와 대체 연락처를 한눈에 확인할 수 있게 적습니다. 여러 메시지에 정보가 흩어지지 않도록 담당자에게 필요한 한 장을 공유하세요.",
            "떠나기 전에 사료와 물그릇, 목줄, 이동장, 청소용품 위치 및 병원 연락처를 함께 확인합니다. 변경 사항은 이전 기록과 혼동되지 않도록 최신 기록으로 교체하세요."
          ],
          "bullets": [
            "보호자·대체 연락처와 진료 병원 연락처",
            "급여 시간과 준비 용품 위치",
            "산책·배변 루틴과 주의할 행동",
            "수의사가 확인한 복약 지시(해당 시)",
            "기록 항목과 이상 상황 시 연락 계획"
          ]
        },
        {
          "id": "daily-log",
          "title": "하루 일지에 무엇을 기록할까요?",
          "paragraphs": [
            "돌봄 중 부담 없이 작성할 수 있도록 간단하게 구성하세요. '오늘 기분이 안 좋아 보인다'보다 '저녁 사료를 절반 남겼다'처럼 관찰한 사실을 적으면 보호자가 내용을 이해하기 쉽습니다. 기록지는 진단 도구가 아닙니다."
          ],
          "table": {
            "title": "하루 기록 작성 예시(가상 기록)",
            "headers": [
              "시각",
              "관찰 내용",
              "조치 및 전달"
            ],
            "rows": [
              [
                "08:00",
                "평소 아침 식사 먹음",
                "물 보충"
              ],
              [
                "12:15",
                "산책 완료, 정상 귀가",
                "목줄과 문 확인"
              ],
              [
                "18:20",
                "저녁 사료 절반 남김",
                "변화를 기록하고 합의한 연락 계획에 따라 보호자에게 전달"
              ],
              [
                "20:00",
                "평소 잠자리에서 휴식",
                "하루 기록 정리"
              ]
            ]
          }
        },
        {
          "id": "medication",
          "title": "복약 지시는 확인된 내용만 기록합니다",
          "paragraphs": [
            "처방약이 있다면 보호자는 수의사가 확인한 지시를 약 포장 표기와 대조해 인계하세요. 담당자는 실제 수행한 내용을 기록하고 지시가 불명확하거나 복약이 누락된 경우 합의한 연락 절차를 따릅니다. 기록지만 보고 용량이나 일정을 임의로 바꾸지 않습니다.",
            "이상 변화가 있거나 긴급 상황이라면 수의사에게 연락해야 합니다. 이 기록은 의료 판단을 대신하지 않습니다."
          ]
        },
        {
          "id": "security",
          "title": "필요한 정보만 안전하게 공유하세요",
          "paragraphs": [
            "공유하는 양식에는 출입 비밀번호·계정 비밀번호·결제 정보나 불필요한 주소를 남기지 마세요. 출입 관련 정보는 합의된 별도 방법으로 전달하고 돌봄 종료 후 권한을 회수합니다.",
            "일지는 보호자에게 비공개로 전달하고 공개 커뮤니티에 올리지 않습니다. 실제 돌봄 담당자에게 작성본을 전달할 수 있지만 유료 원본 양식을 재배포할 수는 없습니다."
          ]
        },
        {
          "id": "download",
          "title": "무료 인쇄용 샘플을 먼저 이용하세요",
          "paragraphs": [
            "무료 한국어 펫시터 체크리스트 PDF를 내려받아 인쇄해 보세요. 한 장의 미리보기이며 전체 유료 키트는 아닙니다. 반복 사용 가능한 인계·급여·복약·하루 일지와 종료 보고 양식이 필요하다면 반려동물 돌봄 기록 키트에서 전체 구성과 현재 판매 상태를 확인하세요."
          ],
          "links": [
            {
              "text": "무료 한국어 펫시터 체크리스트 PDF",
              "href": "/downloads/store/pet-care-record-kit-preview-ko.pdf"
            },
            {
              "text": "반려동물 돌봄 기록 키트",
              "href": "/ko/store/pet-care-record-kit"
            }
          ]
        },
        {
          "id": "handover-end",
          "title": "돌봄 종료 시 기록을 인계하세요",
          "paragraphs": [
            "날짜별 일지를 모아 누락된 항목이나 특이 관찰 내용을 보호자에게 전달합니다. 남은 물품과 출입 권한을 정리하고 다음 돌봄 전에 달라진 생활 루틴이 있는지 확인합니다. 복잡한 양식보다 매번 실제로 작성할 수 있는 기록이 더 실용적입니다."
          ]
        }
      ],
      "faqs": [
        {
          "question": "무료 샘플만 인쇄해도 되나요?",
          "answer": "네. 링크된 한국어 PDF는 한 장의 별도 체험용 샘플입니다. 전체 키트에는 추가 양식이 포함됩니다."
        },
        {
          "question": "복약 기록지가 수의사의 안내를 대신하나요?",
          "answer": "아닙니다. 확인된 지시와 관찰한 사실을 기록하는 도구입니다. 의료상 궁금한 점은 수의사에게 문의하세요."
        },
        {
          "question": "작성한 양식을 펫시터에게 보내도 되나요?",
          "answer": "실제 돌봄 담당자에게 작성본을 전달할 수 있습니다. 불필요한 개인정보는 제외하고 유료 원본 양식의 재배포는 삼가세요."
        }
      ],
      "related": [
        {
          "label": "무료 샘플",
          "title": "한국어 돌봄 체크리스트 PDF",
          "href": "/downloads/store/pet-care-record-kit-preview-ko.pdf"
        },
        {
          "label": "전체 키트",
          "title": "반려동물 돌봄 기록 키트",
          "href": "/ko/store/pet-care-record-kit"
        },
        {
          "label": "관련 가이드",
          "title": "반려동물 업체 운영 서식",
          "href": "/ko/insights/pet-grooming-business-operations-templates"
        }
      ],
      "serviceCta": {
        "href": "/ko/store/pet-care-record-kit",
        "title": "한 장보다 더 체계적인 돌봄 기록이 필요하신가요?",
        "description": "전체 양식 구성과 편집 파일, 이용 범위를 구매 전에 확인할 수 있습니다.",
        "label": "돌봄 기록 키트 보기"
      }
    }
  },
  "pet-grooming-business-operations-templates": {
    "en": {
      "slug": "pet-grooming-business-operations-templates",
      "hero": "/images/services/pet-grooming-hotel-cover.webp",
      "published": "2026-12-30",
      "updated": "2026-12-30",
      "heroFit": "contain",
      "tools": [],
      "characters": [],
      "eyebrow": "FourFeetz Pet Business Guide",
      "title": "Pet Grooming and Boarding Business Templates: Intake, Client Records & Handoff",
      "shortTitle": "Pet Business Operations Templates",
      "description": "A practical workflow for pet grooming and boarding businesses: booking, client intake, care records, customer updates, checkout and free template samples.",
      "heroAlt": "FourFeetz illustrative pet grooming and hotel portfolio image",
      "heroCaption": "AI portfolio illustration only; not a photograph of an operating salon or boarding facility.",
      "readTime": "7 min read",
      "verdict": "A small pet business benefits most when every staff member knows what to record before arrival, during the service and when the pet goes home—not when a form is simply long or attractive.",
      "category": "Business Guide",
      "tags": [
        "Pet grooming",
        "Pet boarding",
        "Business templates",
        "Client records"
      ],
      "keywords": [
        "pet grooming business templates",
        "pet boarding intake form",
        "grooming client record",
        "pet business customer management"
      ],
      "sections": [
        {
          "id": "booking",
          "title": "Separate the booking request from the confirmed service",
          "paragraphs": [
            "A booking request tells you what the customer wants; a confirmed booking records what your business has actually agreed to provide. Capture the owner's contact, pet name, requested service, proposed arrival and collection times, and the person confirming the booking. Keep staff schedules separate from the customer's care information.",
            "If a service is conditional on information not yet supplied, mark it pending rather than confirmed. Send a short confirmation with the agreed time, location, what to bring, and how to notify you about a change. Avoid promising facilities, staffing or care that your business does not provide."
          ]
        },
        {
          "id": "workflow",
          "title": "Build a record from intake through handoff",
          "paragraphs": [
            "The simplest workflow has a distinct record at each decision point. One person enters confirmed details and another can see the same current version without retyping a message. A small salon may use a single editable document; a boarding facility may need several daily entries."
          ],
          "table": {
            "title": "Suggested record set",
            "headers": [
              "Stage",
              "Record",
              "Why it matters"
            ],
            "rows": [
              [
                "Booking",
                "Agreed service, arrival and collection",
                "Avoids timing and service ambiguity"
              ],
              [
                "Intake",
                "Pet profile, owner contact, consent or relevant restrictions",
                "Supports a clear handoff"
              ],
              [
                "During service",
                "Completed tasks, factual observations, actual timings",
                "Gives the team a shared account"
              ],
              [
                "Collection",
                "Service summary and unresolved items",
                "Lets the owner follow up"
              ],
              [
                "Aftercare",
                "Customer follow-up record and outstanding actions",
                "Prevents forgotten promises"
              ]
            ]
          }
        },
        {
          "id": "communications",
          "title": "Make customer messages specific and consistent",
          "paragraphs": [
            "Use a reusable message structure, then replace placeholders with verified details. For example: 'Hello [name], [pet name] is booked for [confirmed service] at [time]. Please bring [items actually required]. If the appointment changes, contact [channel].' That is more useful than a generic reminder that omits the agreed service.",
            "At collection, write a factual summary of the work completed. If something did not happen as planned, explain it directly and record the follow-up. Avoid publishing customer details or implying medical results in promotional messages."
          ]
        },
        {
          "id": "spreadsheets",
          "title": "Use spreadsheets for records and documents for handoff",
          "paragraphs": [
            "A spreadsheet is useful for repeated bookings because columns can be filtered by status, date and outstanding action. An individual editable document is more suitable for the pet's specific intake or care instructions. Mobile cards can be useful for short customer-facing reminders, provided the staff confirm the information before sending.",
            "Avoid turning the spreadsheet into an uncontrolled repository of customer photos, payment information or unnecessary sensitive data. Limit access to staff who need the records, agree retention and deletion practices, and do not paste card numbers or passwords into templates. Forms do not replace legal, licensing, insurance or professional requirements."
          ]
        },
        {
          "id": "template-check",
          "title": "Test templates with fictional information first",
          "paragraphs": [
            "Before using a template with customers, test an ordinary booking and a change or cancellation with fictional entries. Can staff spot who is collecting the pet? Does the final status agree with the booking? Does an incomplete item stay visible? Change fields to match actual services rather than adding generic promises.",
            "Open the free English pet business templates PDF for a two-page preview. For the complete set of ten operations forms, the editable documents, workbook, mobile cards and customer-message examples, see the English Pet Business Operations Kit. The preview is a separate sample, not the full paid archive."
          ],
          "links": [
            {
              "text": "free English pet business templates PDF",
              "href": "/downloads/store/pet-business-content-kit-preview-en.pdf"
            },
            {
              "text": "English Pet Business Operations Kit",
              "href": "/store/pet-business-content-kit"
            }
          ]
        },
        {
          "id": "promotion",
          "title": "Connect accurate records to your promotional message",
          "paragraphs": [
            "Good operational records can help you identify what customers repeatedly ask about, such as collection times or preparation requirements. Those are useful topics for a promotional video or a booking guide, provided you do not reveal private customer information. Explore the pet grooming salon promo video guide for an example structure, or the FourFeetz commercial video services page to discuss a custom campaign. Studio AI samples illustrate creative approaches rather than actual customer claims."
          ],
          "links": [
            {
              "text": "pet grooming salon promo video guide",
              "href": "/insights/pet-grooming-salon-promo-video-guide"
            },
            {
              "text": "FourFeetz commercial video services",
              "href": "/services"
            }
          ]
        }
      ],
      "faqs": [
        {
          "question": "Can the same template be used for grooming and boarding?",
          "answer": "Use the shared booking and contact structure, then adapt service details, schedules and restrictions to match what your business actually offers."
        },
        {
          "question": "Does the kit include every legal consent I need?",
          "answer": "No. The templates support operational records and customer communication. Local requirements and any required professional or legal review remain the business owner's responsibility."
        },
        {
          "question": "Can I edit the templates for my own shop?",
          "answer": "Review the kit's usage agreement. The editable files are intended for a purchaser's own business operations; resale or distribution of blank original templates is not included."
        }
      ],
      "related": [
        {
          "label": "Free sample",
          "title": "English business template preview",
          "href": "/downloads/store/pet-business-content-kit-preview-en.pdf"
        },
        {
          "label": "Complete kit",
          "title": "Pet Business Operations Kit",
          "href": "/store/pet-business-content-kit"
        },
        {
          "label": "Video guide",
          "title": "Pet grooming salon promotional video guide",
          "href": "/insights/pet-grooming-salon-promo-video-guide"
        }
      ],
      "serviceCta": {
        "href": "/store/pet-business-content-kit",
        "title": "Build a consistent workflow for your pet business",
        "description": "Review the actual English kit contents, editable formats, preview and usage terms.",
        "label": "View the business operations kit"
      }
    },
    "ko": {
      "slug": "pet-grooming-business-operations-templates",
      "hero": "/images/services/pet-grooming-hotel-cover.webp",
      "published": "2026-12-30",
      "updated": "2026-12-30",
      "heroFit": "contain",
      "tools": [],
      "characters": [],
      "eyebrow": "FourFeetz 반려동물 업체 가이드",
      "title": "펫호텔·애견미용실 고객관리 서식: 예약·인계·운영 기록 작성법",
      "shortTitle": "반려동물 업체 고객관리·운영 서식",
      "description": "애견미용실과 펫호텔의 예약 확정, 입실·인계, 서비스 기록, 고객 안내, 퇴실과 후속 조치를 정리하고 무료 운영 서식 예시를 확인하세요.",
      "heroAlt": "애견미용실과 펫호텔 분위기를 표현한 FourFeetz 예시 이미지",
      "heroCaption": "실제 운영 중인 매장의 사진이 아닌 AI 광고 포트폴리오 예시입니다.",
      "readTime": "약 7분",
      "verdict": "운영 서식은 길거나 화려한 것보다 도착 전, 서비스 중, 보호자에게 인계할 때 각각 필요한 정보를 직원들이 빠짐없이 확인하도록 만드는 것이 중요합니다.",
      "category": "업체 가이드",
      "tags": [
        "애견미용실",
        "펫호텔",
        "고객관리",
        "운영 서식"
      ],
      "keywords": [
        "펫호텔 운영 서식",
        "애견미용실 고객관리",
        "입실 기록지",
        "반려동물 업체 양식"
      ],
      "sections": [
        {
          "id": "booking",
          "title": "예약 요청과 확정된 서비스를 구분하세요",
          "paragraphs": [
            "예약 요청은 고객이 원하는 내용을 확인하는 단계이며 확정 예약은 업체가 실제 제공하기로 합의한 조건을 기록하는 단계입니다. 보호자 연락처, 반려동물 이름, 요청 서비스, 입실·픽업 예정 시간과 확정 담당자를 기록하세요.",
            "추가 확인이 필요한 조건은 확정이 아니라 대기 상태로 표시합니다. 예약 확정 후 시간과 장소, 실제 필요한 준비물, 변경 시 연락 방법을 고객에게 안내하세요. 제공하지 않는 시설이나 관리 서비스를 약속하지 않습니다."
          ]
        },
        {
          "id": "workflow",
          "title": "입실부터 인계까지 기록 흐름을 만듭니다",
          "paragraphs": [
            "직원이 매번 긴 대화 내역을 찾아보지 않도록 각 단계의 최신 기록을 한곳에서 확인할 수 있게 합니다. 미용실은 한 장의 고객 기록이 적합할 수 있지만 호텔은 날짜별 일지가 필요할 수 있습니다."
          ],
          "table": {
            "title": "업체 운영 기록 예시",
            "headers": [
              "시점",
              "기록 내용",
              "목적"
            ],
            "rows": [
              [
                "예약",
                "합의한 서비스와 입실·픽업 시간",
                "조건 혼동 방지"
              ],
              [
                "입실",
                "반려동물 특징, 보호자 연락처, 유의 사항",
                "정확한 인계"
              ],
              [
                "서비스 중",
                "수행 항목, 관찰 사실, 실제 시각",
                "공통 기록"
              ],
              [
                "퇴실",
                "서비스 요약과 미완료 항목",
                "고객 안내"
              ],
              [
                "후속 조치",
                "문의 내용과 처리 상태",
                "약속 누락 방지"
              ]
            ]
          }
        },
        {
          "id": "communications",
          "title": "고객 안내 문구는 구체적으로 작성하세요",
          "paragraphs": [
            "재사용 가능한 문구에 실제 확인된 정보를 채워 넣는 방법이 효율적입니다. 예를 들어 '안녕하세요 [이름]님, [반려동물 이름]의 [확정 서비스]는 [시간]에 예약되었습니다. [실제 필요한 준비물]을 가져오시고 변경 시 [연락 경로]로 연락 부탁드립니다.'처럼 안내합니다.",
            "퇴실 시 실제 수행한 내용을 간단히 기록해 보호자에게 전달하세요. 예상과 다른 일이 발생했다면 사실대로 안내하고 필요한 후속 조치를 기록합니다. 고객 개인정보를 공개하거나 확인되지 않은 의료 효과를 홍보하지 않습니다."
          ]
        },
        {
          "id": "spreadsheets",
          "title": "반복 운영은 엑셀, 개별 인계는 문서가 편리합니다",
          "paragraphs": [
            "엑셀은 날짜와 예약 상태, 미처리 항목을 필터링할 수 있어 반복되는 운영 기록에 적합합니다. 개별 반려동물의 인계 정보는 직원이 바로 읽을 수 있는 편집 문서가 유용하고 모바일 안내 카드는 짧은 안내 문구를 전달할 때 활용할 수 있습니다.",
            "결제 수단 번호, 비밀번호, 불필요한 사진·개인정보를 서식에 모으지 마세요. 필요한 직원만 접근하도록 관리하고 보관·파기 기준을 별도로 정합니다. 서식 자체가 법적·인허가·보험·전문 관리 기준을 대신하지 않습니다."
          ]
        },
        {
          "id": "template-check",
          "title": "실제 사용 전 가상 정보로 테스트하세요",
          "paragraphs": [
            "평범한 예약과 일정 변경·취소를 가상 정보로 작성해 보면 담당자가 픽업 시간을 바로 확인할 수 있는지, 최종 상태가 맞는지, 미완료 작업이 누락되는지 확인할 수 있습니다. 실제 운영 범위에 맞게 양식을 수정하세요.",
            "무료 한국어 업체 운영 서식 PDF는 두 장의 공개용 미리보기입니다. 운영 서식 10종과 편집 문서, 엑셀 기록표, 모바일 안내 카드와 고객 문구 전체 구성은 반려동물 업체 운영·고객안내 키트에서 확인할 수 있습니다."
          ],
          "links": [
            {
              "text": "무료 한국어 업체 운영 서식 PDF",
              "href": "/downloads/store/pet-business-content-kit-preview-ko.pdf"
            },
            {
              "text": "반려동물 업체 운영·고객안내 키트",
              "href": "/ko/store/pet-business-content-kit"
            }
          ]
        },
        {
          "id": "promotion",
          "title": "실제 고객 질문을 홍보영상 기획에 활용해 보세요",
          "paragraphs": [
            "운영 기록에서 준비물과 픽업 시간 등 반복되는 질문을 찾으면 개인정보 없이 홍보 콘텐츠의 소재를 정할 수 있습니다. 펫호텔·애견미용실 홍보영상 제작 가이드에서 짧은 영상의 구성 방법을 확인하고, FourFeetz 업체 홍보영상 제작 서비스에서 예시와 제작 비용을 상담할 수 있습니다. 스튜디오의 AI 예시는 실제 업체 사례가 아닌 광고 콘셉트입니다."
          ],
          "links": [
            {
              "text": "펫호텔·애견미용실 홍보영상 제작 가이드",
              "href": "/ko/insights/pet-grooming-salon-promo-video-guide"
            },
            {
              "text": "FourFeetz 업체 홍보영상 제작 서비스",
              "href": "/ko/services/pet-video"
            }
          ]
        }
      ],
      "faqs": [
        {
          "question": "펫호텔과 미용실이 같은 서식을 쓸 수 있나요?",
          "answer": "예약·연락처 등의 공통 구조는 활용하고 실제 서비스, 시간, 제한 조건은 업체 상황에 맞게 수정하세요."
        },
        {
          "question": "이 키트가 필요한 법적 동의서를 모두 제공하나요?",
          "answer": "아닙니다. 운영 기록 및 안내를 위한 양식이며 지역별 법령과 필요한 전문 검토는 업체 책임으로 확인해야 합니다."
        },
        {
          "question": "우리 매장에 맞게 편집할 수 있나요?",
          "answer": "구매자 자체 업무에 사용하는 편집형 파일입니다. 구매 전 이용 조건을 확인하고 원본 양식 재판매나 공개 배포는 하지 마세요."
        }
      ],
      "related": [
        {
          "label": "무료 미리보기",
          "title": "한국어 업체 운영 서식 PDF",
          "href": "/downloads/store/pet-business-content-kit-preview-ko.pdf"
        },
        {
          "label": "전체 키트",
          "title": "반려동물 업체 운영·고객안내 키트",
          "href": "/ko/store/pet-business-content-kit"
        },
        {
          "label": "영상 가이드",
          "title": "펫호텔·애견미용실 홍보영상 제작",
          "href": "/ko/insights/pet-grooming-salon-promo-video-guide"
        }
      ],
      "serviceCta": {
        "href": "/ko/store/pet-business-content-kit",
        "title": "우리 업체의 운영 기록을 체계적으로 정리해 보세요",
        "description": "실제 구성과 편집 형식, 무료 미리보기와 이용 조건을 먼저 확인하세요.",
        "label": "업체 운영 키트 보기"
      }
    }
  },
  "pet-memorial-photo-album-or-video": {
    "en": {
      "slug": "pet-memorial-photo-album-or-video",
      "hero": "/images/services/pet-memorial-0914-cover.jpg",
      "published": "2026-12-30",
      "updated": "2026-12-30",
      "heroFit": "contain",
      "tools": [],
      "characters": [],
      "eyebrow": "FourFeetz Memory Keeping Guide",
      "title": "Pet Memorial Photo Album or Video: Which Should You Choose?",
      "shortTitle": "Pet Memorial Album vs Video",
      "description": "Compare a digital pet memorial photo album and a custom short memorial video, with photo selection, story planning, illustrative samples and questions to ask before ordering.",
      "heroAlt": "Warmly lit FourFeetz pet memorial film portfolio illustration",
      "heroCaption": "A studio memorial portfolio illustration, not a real customer's pet or bereavement.",
      "readTime": "6 min read",
      "verdict": "An album preserves the original photographs and written memories; an AI memorial film creates an interpreted moving story from reference images. Choose the format that feels right for your memories.",
      "category": "Pet Memory Guide",
      "tags": [
        "Pet memorial",
        "Photo album",
        "Memory video"
      ],
      "keywords": [
        "pet memorial photo album",
        "pet memorial video",
        "dog memory book",
        "cat memorial keepsake"
      ],
      "sections": [
        {
          "id": "choose",
          "title": "Start with the memory, not the technology",
          "paragraphs": [
            "Some owners want a quiet collection of real photographs and short notes they can revisit in their own time. Others want to picture a familiar walk or a gentle reunion in a short moving story. Neither format is better for everyone, and neither is required to honor a pet.",
            "Think about where the finished work will live: a private device, a family chat, or a printed page made from a digital file. Consider whether you want the original photographs to remain unchanged or are comfortable with AI-created scenes inspired by them."
          ]
        },
        {
          "id": "compare",
          "title": "Compare the two keepsakes",
          "paragraphs": [
            "A digital photo album is designed to place the chosen photographs and words into pages. A memorial video is edited in time, so image clarity, story sequence, pacing and consistent AI-generated appearance become more important. A video is not a recording of something that actually happened unless it uses original footage; generated scenes may vary from the original pet."
          ],
          "table": {
            "title": "What each format is suited to",
            "headers": [
              "Consideration",
              "Photo album",
              "Memorial video"
            ],
            "rows": [
              [
                "Core material",
                "Original photographs and written notes",
                "Reference photos and a planned story"
              ],
              [
                "Experience",
                "Read or scroll at your own pace",
                "Watch a timed sequence with sound or captions"
              ],
              [
                "Set expectations",
                "Agree page count, file format and photo placement",
                "Agree duration, scenes, likeness and revisions"
              ],
              [
                "Sharing",
                "A private PDF or pages you choose to print",
                "A digital video file suited to the chosen screen format"
              ]
            ]
          }
        },
        {
          "id": "photos",
          "title": "Choose photos that tell different parts of the story",
          "paragraphs": [
            "Begin with three kinds of photograph: one clear image showing the pet's face, one that captures a familiar routine or place, and one that brings back a particular memory. For an album, choose images from different moments rather than six nearly identical portraits. For an AI video, clear views of the face, body and markings may help establish the intended appearance.",
            "Write two or three brief notes about habits, favorite things or a moment you remember, then choose one closing message. A small detail that is genuinely yours is more meaningful than generic wording. Use photos you have the right to share and avoid including other people unless they have agreed."
          ]
        },
        {
          "id": "prices",
          "title": "Ask what is included before commissioning a keepsake",
          "paragraphs": [
            "The FourFeetz memorial video page lists English package prices of $75, $150 and $225 for up to 15, 30 and 45 seconds respectively, with different scene and revision limits. Confirm the latest quoted scope, timing and price before deciding. The separate custom digital album consultation is listed at $34.99; it is not the same product as a video or an instant-download template. Confirm scope and delivery before committing.",
            "Use the custom pet photo album page to review the fictional sample and consultation process. Compare with the pet memorial video production page for the moving film examples and current service terms. Do not send photographs or sensitive personal information before the studio explains the agreed intake method."
          ],
          "links": [
            {
              "text": "custom pet photo album page",
              "href": "/store/custom-pet-photo-album"
            },
            {
              "text": "pet memorial video production page",
              "href": "/services/pet-memorial-video"
            }
          ]
        },
        {
          "id": "review",
          "title": "Review the draft at a comfortable pace",
          "paragraphs": [
            "For an album, check names, photo placement, crops and the message. For a video, review the animal's appearance, motion, scene order and captions. AI interpretation can introduce differences in fur pattern, expression or anatomy, so it is important to agree what must be consistent and what is a creative interpretation.",
            "You can keep the finished work private. FourFeetz's published studio examples show a possible style; they are not proof of results for your own animal or records of actual client experiences."
          ]
        }
      ],
      "faqs": [
        {
          "question": "Is the album a printed book?",
          "answer": "The custom album offer is for a digital PDF, not a printed book. Confirm the current scope and delivery format in the consultation."
        },
        {
          "question": "Can an AI video restore my pet exactly?",
          "answer": "No. AI creates an interpreted scene inspired by photos, and appearance or motion can vary. Review the sample and draft rather than assuming exact likeness."
        },
        {
          "question": "Do I need to send my photos just to ask about an album?",
          "answer": "No. Ask about the scope first and follow the studio's agreed secure intake instructions before sharing materials."
        }
      ],
      "related": [
        {
          "label": "Custom album",
          "title": "Custom Pet Photo Album",
          "href": "/store/custom-pet-photo-album"
        },
        {
          "label": "Film service",
          "title": "Pet Memorial Video Production",
          "href": "/services/pet-memorial-video"
        },
        {
          "label": "Pricing guide",
          "title": "AI Pet Video Production Cost",
          "href": "/insights/ai-pet-video-production-cost-guide"
        }
      ],
      "serviceCta": {
        "href": "/store/custom-pet-photo-album",
        "title": "Would you prefer photographs and words?",
        "description": "Review the fictional digital album example and consultation process before you share your own photos.",
        "label": "Explore custom photo album"
      }
    },
    "ko": {
      "slug": "pet-memorial-photo-album-or-video",
      "hero": "/images/services/pet-memorial-0914-cover.jpg",
      "published": "2026-12-30",
      "updated": "2026-12-30",
      "heroFit": "contain",
      "tools": [],
      "characters": [],
      "eyebrow": "FourFeetz 추억 기록 가이드",
      "title": "반려동물 추모 사진 앨범과 추모영상, 어떤 방법이 좋을까요?",
      "shortTitle": "반려동물 추모 앨범과 영상 비교",
      "description": "디지털 반려동물 추모 사진 앨범과 맞춤 추모영상의 차이, 사진 고르는 법, 제작 예시와 비용·상담 전 확인할 내용을 비교합니다.",
      "heroAlt": "따뜻한 빛이 있는 FourFeetz 반려동물 추모영상 예시",
      "heroCaption": "실제 고객이나 반려동물의 추모 사례가 아닌 스튜디오 제작 예시입니다.",
      "readTime": "약 6분",
      "verdict": "사진 앨범은 실제 사진과 글을 보존하는 데, AI 추모영상은 사진을 참고해 새롭게 움직이는 추억 이야기를 표현하는 데 적합합니다. 보호자의 마음에 맞는 형식을 선택하세요.",
      "category": "추억 기록 가이드",
      "tags": [
        "반려동물 추모",
        "사진 앨범",
        "추억 영상"
      ],
      "keywords": [
        "반려동물 추모 앨범",
        "강아지 추모영상",
        "반려동물 사진 앨범",
        "고양이 추모"
      ],
      "sections": [
        {
          "id": "choose",
          "title": "기술보다 먼저 간직하고 싶은 기억을 생각하세요",
          "paragraphs": [
            "실제 사진을 그대로 보면서 천천히 글을 읽고 싶은 보호자도 있고, 함께 산책하던 모습이나 다시 만나는 상상을 움직이는 이야기로 표현하고 싶은 보호자도 있습니다. 어느 쪽도 모든 사람에게 더 좋거나 꼭 필요한 방법은 아닙니다.",
            "완성물을 개인 기기에 보관할지, 가족과 공유할지, PDF를 필요할 때 직접 인쇄할지 생각해 보세요. 원본 사진을 그대로 유지하는 것과 사진의 특징을 참고한 AI 장면을 새로 생성하는 방법은 다릅니다."
          ]
        },
        {
          "id": "compare",
          "title": "두 가지 기록 방식의 차이",
          "paragraphs": [
            "디지털 사진 앨범은 고른 사진과 글을 페이지에 배치합니다. 추모영상은 시간에 따라 장면이 이어지므로 사진의 특징, 스토리 순서와 움직임의 일관성을 검토하는 과정이 중요합니다. AI로 만든 장면은 실제 촬영한 과거의 기록이 아니며 반려동물의 모습과 움직임이 다르게 표현될 수 있습니다."
          ],
          "table": {
            "title": "형식별 선택 기준",
            "headers": [
              "기준",
              "사진 앨범",
              "추모영상"
            ],
            "rows": [
              [
                "자료",
                "실제 사진과 글",
                "기준 사진과 스토리"
              ],
              [
                "감상",
                "원하는 속도로 페이지 감상",
                "정해진 순서의 영상과 음악 또는 자막"
              ],
              [
                "확인할 범위",
                "페이지 수, 파일 형식, 사진 배치",
                "길이, 장면 수, 외형 표현, 수정 범위"
              ],
              [
                "공유",
                "디지털 PDF 또는 직접 인쇄",
                "선택한 화면 비율의 영상 파일"
              ]
            ]
          }
        },
        {
          "id": "photos",
          "title": "같은 표정보다 서로 다른 추억의 사진을 고르세요",
          "paragraphs": [
            "얼굴이 잘 보이는 대표 사진, 평소 생활이나 장소가 담긴 사진, 특별한 기억이 떠오르는 사진부터 고릅니다. 앨범은 거의 같은 사진 여러 장보다 서로 다른 순간이 좋고, AI 영상은 정면과 전신, 털색이 잘 보이는 기준 사진이 외형 표현에 도움이 됩니다.",
            "습관이나 좋아했던 것, 함께한 순간을 2~3개의 짧은 메모로 남기고 마지막 메시지를 정해 보세요. 실제 우리 아이의 작은 특징이 일반적인 문구보다 의미 있습니다. 제공 권한이 있는 사진을 사용하고 다른 사람이 함께 찍혔다면 동의를 확인하세요."
          ]
        },
        {
          "id": "prices",
          "title": "제작 비용은 포함 범위와 함께 확인하세요",
          "paragraphs": [
            "FourFeetz 추모영상 페이지의 기본 가격은 최대 15초 99,000원, 최대 30초 199,000원, 최대 45초 299,000원이며 장면 구성과 수정 범위에 차이가 있습니다. 추가 작업과 정확한 일정은 상담에서 확인합니다. 사진 앨범은 영상이나 즉시 다운로드용 템플릿과는 별도인 49,000원 맞춤 상담 상품입니다.",
            "반려동물 맞춤 사진 앨범 페이지에서 가상 예시와 제작 상담 절차를 확인하고, 반려동물 추모영상 제작 페이지에서 영상 예시와 현재 가격을 비교하세요. 합의된 자료 전달 방법을 안내받기 전에 사진이나 민감한 개인정보를 먼저 보내지 마세요."
          ],
          "links": [
            {
              "text": "반려동물 맞춤 사진 앨범 페이지",
              "href": "/ko/store/custom-pet-photo-album"
            },
            {
              "text": "반려동물 추모영상 제작 페이지",
              "href": "/ko/services/pet-memorial-video"
            }
          ]
        },
        {
          "id": "review",
          "title": "편안한 속도로 시안을 검토하세요",
          "paragraphs": [
            "앨범은 이름, 사진 배치와 잘린 부분, 마지막 글을 확인합니다. 영상은 외형과 움직임, 장면 순서, 자막을 검토합니다. AI는 털 무늬나 표정, 몸의 형태를 다르게 생성할 가능성이 있으므로 꼭 유지할 특징과 상상으로 표현할 범위를 제작 전에 협의합니다.",
            "완성물을 반드시 공개할 필요는 없습니다. FourFeetz의 공식 예시는 가능한 연출을 보여 주는 스튜디오 샘플이며 실제 고객 체험을 기록하거나 결과를 보장하는 자료가 아닙니다."
          ]
        }
      ],
      "faqs": [
        {
          "question": "사진 앨범은 인쇄된 책으로 제공되나요?",
          "answer": "맞춤 앨범은 디지털 PDF 상품입니다. 인쇄물은 포함되지 않으며 상담에서 제공 범위를 확인하세요."
        },
        {
          "question": "AI 추모영상으로 아이의 실제 모습을 그대로 복원할 수 있나요?",
          "answer": "아닙니다. 사진을 참고해 새 장면을 생성하며 외형이나 움직임에 차이가 있을 수 있습니다. 예시와 시안을 확인해 주세요."
        },
        {
          "question": "사진을 먼저 보내야 상담할 수 있나요?",
          "answer": "아닙니다. 제작 범위를 먼저 문의하고, 스튜디오가 안내한 자료 전달 방법에 따라 사진을 제공하세요."
        }
      ],
      "related": [
        {
          "label": "맞춤 앨범",
          "title": "반려동물 맞춤 사진 앨범",
          "href": "/ko/store/custom-pet-photo-album"
        },
        {
          "label": "영상 제작",
          "title": "반려동물 추모영상 제작",
          "href": "/ko/services/pet-memorial-video"
        },
        {
          "label": "비용 가이드",
          "title": "반려동물 AI 영상 제작 비용",
          "href": "/ko/insights/ai-pet-video-production-cost-guide"
        }
      ],
      "serviceCta": {
        "href": "/ko/store/custom-pet-photo-album",
        "title": "사진과 글로 추억을 조용히 간직하고 싶으신가요?",
        "description": "실제 사진을 전달하기 전에 가상의 디지털 앨범 예시와 상담 방법을 확인하세요.",
        "label": "맞춤 사진 앨범 보기"
      }
    }
  }
};
