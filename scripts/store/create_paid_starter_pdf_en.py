from __future__ import annotations

from hashlib import sha256
from pathlib import Path
from textwrap import wrap

from PIL import Image
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph, Table, TableStyle


ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "output" / "pdf" / "FourFeetz_AI_Pet_Video_Starter_Pack_EN_v3.pdf"
SOURCE_RENDER = ROOT / "tmp" / "pdfs" / "ko-v3-render" / "page-01.png"
COVER_IMAGE = ROOT / "tmp" / "pdfs" / "cover-pets.png"

W, H = A4
NAVY = colors.HexColor("#132f63")
PURPLE = colors.HexColor("#6a57cf")
TEAL = colors.HexColor("#2c918c")
INK = colors.HexColor("#31323c")
MUTED = colors.HexColor("#77747d")
LINE = colors.HexColor("#ded4c8")
LAV = colors.HexColor("#f0edff")
MINT = colors.HexColor("#e8f6f3")
SAND = colors.HexColor("#f7efe4")
PALE = colors.HexColor("#faf8f4")

pdfmetrics.registerFont(TTFont("Arial", r"C:\Windows\Fonts\arial.ttf"))
pdfmetrics.registerFont(TTFont("Arial-Bold", r"C:\Windows\Fonts\arialbd.ttf"))


def P(text, size=9.2, leading=None, color=INK, bold=False, space=0):
    return Paragraph(text, ParagraphStyle(
        "p", fontName="Arial-Bold" if bold else "Arial", fontSize=size,
        leading=leading or size * 1.42, textColor=color, alignment=TA_LEFT,
        spaceAfter=space, allowWidows=0, allowOrphans=0,
    ))


class Page:
    def __init__(self, c: canvas.Canvas, number: int):
        self.c, self.number, self.y = c, number, H - 52
        c.setFillColor(NAVY); c.rect(0, H - 11, W, 11, stroke=0, fill=1)

    def footer(self):
        self.c.setStrokeColor(LINE); self.c.line(54, 43, W - 54, 43)
        self.c.setFont("Arial", 7.5); self.c.setFillColor(MUTED)
        self.c.drawString(54, 27, "FOURFEETZ  /  PAID STARTER")
        self.c.drawRightString(W - 54, 27, str(self.number))

    def label(self, text):
        self.c.setFont("Arial-Bold", 8); self.c.setFillColor(PURPLE)
        self.c.drawString(60, self.y, text.upper()); self.y -= 19

    def title(self, text, size=20):
        h = self._flow(P(text, size=size, leading=size * 1.12, color=NAVY, bold=True), 475)
        self.y -= h + 8

    def text(self, text, size=9.2, color=INK, bold=False, gap=8):
        h = self._flow(P(text, size=size, color=color, bold=bold), 475)
        self.y -= h + gap

    def rule(self, gap=11):
        self.c.setStrokeColor(LINE); self.c.line(60, self.y, W - 60, self.y); self.y -= gap

    def heading(self, text, size=12, gap=5):
        h = self._flow(P(text, size=size, leading=size * 1.2, color=NAVY, bold=True), 475)
        self.y -= h + gap

    def bullets(self, items, size=8.8, gap=3):
        for item in items:
            h = self._flow(P(f"•  {item}", size=size), 455, x=72)
            self.y -= h + gap
        self.y -= 3

    def box(self, heading, body, fill=MINT, size=8.7):
        story = [P(heading, 10.5, color=NAVY, bold=True), P(body, size=size)]
        heights = [s.wrap(435, 700)[1] for s in story]
        total = sum(heights) + 20
        self.c.setFillColor(fill); self.c.setStrokeColor(LINE)
        self.c.roundRect(70, self.y - total, 455, total, 0, stroke=1, fill=1)
        yy = self.y - 10
        for s, h in zip(story, heights):
            s.drawOn(self.c, 87, yy - h); yy -= h + 4
        self.y -= total + 10

    def prompt(self, heading, body):
        self.box(heading, body, fill=colors.HexColor("#f8f7ff"), size=8.15)

    def table(self, rows, widths=None, font=7.7, header=True, gap=9):
        widths = widths or [475 / len(rows[0])] * len(rows[0])
        data = [[P(str(v), font, leading=font * 1.28, bold=(header and r == 0)) for v in row] for r, row in enumerate(rows)]
        t = Table(data, colWidths=widths, repeatRows=1 if header else 0, hAlign="LEFT")
        style = [
            ("GRID", (0, 0), (-1, -1), .45, LINE),
            ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
            ("LEFTPADDING", (0, 0), (-1, -1), 7), ("RIGHTPADDING", (0, 0), (-1, -1), 7),
            ("TOPPADDING", (0, 0), (-1, -1), 6), ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
        ]
        if header: style += [("BACKGROUND", (0, 0), (-1, 0), LAV)]
        for r in range(1 if header else 0, len(rows)):
            if r % 2 == 0: style.append(("BACKGROUND", (0, r), (-1, r), PALE))
        t.setStyle(TableStyle(style))
        _, h = t.wrap(475, 1000)
        t.drawOn(self.c, 60, self.y - h); self.y -= h + gap

    def _flow(self, flowable, width, x=60):
        _, h = flowable.wrap(width, 1000); flowable.drawOn(self.c, x, self.y - h); return h


def new_page(c, n):
    if n > 1: c.showPage()
    return Page(c, n)


def finish(p):
    p.footer()


def make_cover_crop():
    img = Image.open(SOURCE_RENDER).convert("RGB")
    # Crop only the photograph from the source cover; no Korean text is included.
    crop = img.crop((118, 503, 792, 841))
    crop.save(COVER_IMAGE, quality=95)


def build():
    OUT.parent.mkdir(parents=True, exist_ok=True)
    make_cover_crop()
    c = canvas.Canvas(str(OUT), pagesize=A4, pageCompression=1)
    c.setTitle("FourFeetz AI Pet Video Starter Pack")
    c.setAuthor("FourFeetz Studios")

    # 1 Cover
    p = new_page(c, 1)
    c.setFillColor(PURPLE); c.setFont("Arial-Bold", 8); c.drawString(60, 770, "FOURFEETZ / DIGITAL EDUCATION")
    c.setFillColor(PALE); c.roundRect(60, 140, 475, 605, 16, stroke=0, fill=1)
    c.setFillColor(PURPLE); c.roundRect(80, 690, 155, 25, 12, stroke=0, fill=1)
    c.setFillColor(colors.white); c.setFont("Arial-Bold", 8); c.drawCentredString(157, 699, "PREMIUM STARTER")
    c.setFillColor(NAVY); c.setFont("Arial-Bold", 25); c.drawString(80, 635, "FourFeetz AI Pet Video")
    c.drawString(80, 604, "Starter Pack")
    c.setFont("Arial", 11); c.setFillColor(MUTED); c.drawString(80, 575, "A Practical Guide to Creating Emotional AI Pet Videos")
    c.drawImage(ImageReader(COVER_IMAGE), 80, 340, width=435, height=218, preserveAspectRatio=True, mask="auto")
    c.setFont("Arial-Bold", 9); c.setFillColor(NAVY); c.drawString(85, 315, "3 general-purpose prompts  ·  setup guide  ·  examples  ·  troubleshooting")
    c.setStrokeColor(LINE); c.line(82, 292, 513, 292)
    c.setFont("Arial-Bold", 10); c.setFillColor(colors.HexColor("#7b5c49")); c.drawString(82, 266, "FourFeetz Studios")
    c.setFont("Arial", 8); c.setFillColor(MUTED); c.drawString(82, 247, "English Edition · November 2026 · Independent brand education material")

    # 2
    p = new_page(c, 2); p.label("STARTER 01 / HOW TO USE"); p.title("Buyer’s Quick-Start Guide")
    p.text("This paid workbook is designed to help you complete your first 15-second short. Follow the reading order and the real production sequence.")
    p.box("What this PDF includes", "1) Three ready-to-adapt general-purpose prompts (Korean and English)  2) Image-to-Video and Text-to-Video setup guidance  3) Two complete practice scenarios  4) Failure diagnosis and direct correction phrases  5) Editing and upload guidance  6) A buyer worksheet")
    p.heading("Real production sequence")
    p.table([["Photo", "Generate", "Edit", "Export"], ["Face and coat", "Action and duration", "Captions and audio", "9:16 file"]], [119]*4)
    p.table([["Stage", "Deliverable", "Where in this guide"], ["1 Plan", "One 15-second story", "Planning / storyboard"], ["2 Image", "Reference photo and visual traits", "Source photo / worksheet"], ["3 Prompt", "One of three suitable templates", "General-purpose prompts"], ["4 Generate", "One or two short comparable clips", "Tool setup / regeneration"], ["5 Edit", "A 15-second vertical file", "Editing / review"]], [70,230,175])
    p.box("Before you buy or use AI tools", "AI service subscriptions and generation credits are not included. Menus, availability, pricing and model behavior can vary by country, plan and model.", fill=SAND)
    p.label("STARTER 02 / PRODUCT SCOPE"); p.title("How the Paid Pack Differs from the Free Guide", 17)
    p.table([["Area", "Free beginner guide", "Paid Starter Pack"], ["Prompt", "One basic example", "Three goal-specific templates · KR/EN"]], [100,170,205]); finish(p)

    # 3
    p = new_page(c, 3)
    p.table([["Area", "Free beginner guide", "Paid Starter Pack"], ["Setup", "Shared overview", "Flow/Runway workflow and setup table"], ["Cases", "Simple example", "Two plan-generate-edit completion cases"], ["Troubleshooting", "First response", "Cause categories, correction phrases, retry order"], ["Practice", "Final check", "Decision table, scorecard, production worksheet"]], [100,170,205])
    p.heading("The boundary between Starter and Creator")
    p.text("The Starter Pack provides enough process to complete one video from beginning to end. Series planning, advanced multi-shot consistency, complex shot combinations and repeat-production management belong to the future Pet Creator Pack.")
    p.box("Protecting FourFeetz core assets", "HARU master prompts, character bibles, private character settings and internal production workflows are not included.", fill=LAV)
    p.label("STARTER 03 / PREPARATION"); p.title("The 10-Minute Preflight Check")
    p.text("Preparing the reference photo and file structure first reduces wasted credits when generation drifts.")
    p.table([["Item", "Do this now"], ["Photo", "Choose one clear image you own or are licensed to use"], ["Rights", "Check photo, logo, music and AI-service permissions"], ["Goal", "One 15-second result featuring one animal"], ["Canvas", "Plan for vertical 9:16 distribution"], ["Folders", "01_reference / 02_generated / 03_edit / 04_final"], ["Filename", "Use version labels such as pet_story_A_v01.mp4"], ["Budget", "Check credit cost and set a generation limit"]], [90,385]); finish(p)

    # 4
    p = new_page(c, 4); p.heading("Suggested folder structure")
    p.prompt("File structure", "01_reference/pet_photo_original.jpg<br/>02_generated/scene_a_v01.mp4<br/>02_generated/scene_a_v02.mp4<br/>03_edit/story_edit_project<br/>04_final/pet_story_15s_v01.mp4")
    p.box("Privacy and images", "Confirm permission for photos containing another person’s face or a private location, and remove them when appropriate. Upload and training policies are governed by each AI service.", fill=SAND)
    p.label("STARTER 04 / PLANNING"); p.title("The Basic Structure of a 15-Second Short")
    p.text("Rather than forcing one generation to produce a complete 15-second video, edit together a short generated clip, a still image and an ending frame.")
    p.table([["0-2 sec", "2-10 sec", "10-15 sec"], ["Reference photo intro", "Generated core action", "Reaction / end card"]], [158,158,159])
    p.heading("Practical example: a cat greeting at the window")
    p.table([["Time", "Visual", "Editing choice"], ["0-2 sec", "Cat sitting by a window", "Optional one-line title"], ["2-8 sec", "Cat slowly turns its head", "Use the most natural movement"], ["8-12 sec", "Short reaction or natural clip ending", "Use a short cut rather than looping"], ["12-15 sec", "Still frame and short greeting", "Fade captions/audio"]], [70,230,175])
    p.box("When the generated clip is not long enough", "Build the 12-15 second sequence around the edit. Stretching a six-second clip to 15 seconds can make motion look unnatural.")
    finish(p)

    # 5
    p = new_page(c, 5); p.label("STARTER 05 / PHOTO"); p.title("Source Photo Scorecard")
    p.text("For Image-to-Video, the source image defines the subject, framing and lighting. Its quality directly affects the result.")
    p.table([["Check", "Good condition", "If it is a problem"], ["Face", "Both eyes, ears and mouth are clear", "Replace with a clearer photo"], ["Body", "The starting pose is easy to read", "Avoid forced full-body motion"], ["Background", "Similar to the intended setting", "Simplify location instructions"], ["Light", "Not heavily overexposed", "Use a more evenly lit image"], ["Composition", "Fits the final 9:16 frame", "Reframe without cropping the pet"], ["Obstacles", "Ears and paws are not hidden", "Choose a less obstructed image"]], [70,190,215])
    p.heading("When you have only one reference image")
    p.bullets(["Start with a face-centered action such as a blink or small head turn.", "Avoid instructions that invent unseen legs or body parts.", "Describe movement first instead of repeating visible appearance details."])
    p.box("Why this approach?", "Runway’s official Image-to-Video guidance also recommends using the image for scene, subject and light while using the prompt mainly to describe motion. Adjust for the model and input format.")
    p.label("STARTER 06 / MODE"); p.title("Choose the Right Generation Mode", 17)
    p.table([["Your situation", "Recommended mode", "Template"], ["You have a real pet photo", "Image-to-Video (I2V)", "01 Emotion / expression"], ["Photo plus one small prop interaction", "Image-to-Video (I2V)", "02 Play / curiosity"], ["Create a fictional pet without a photo", "Text-to-Video (T2V)", "03 Fictional character"]], [190,165,120]); finish(p)

    # 6
    p = new_page(c, 6); p.heading("Writing differences between I2V and T2V")
    p.box("I2V", "Instead of repeating the face and background already visible, describe what movement should happen, when it starts, how much it moves and how it ends.", fill=colors.HexColor("#f8f7ff"))
    p.box("T2V", "Without a reference photo, describe appearance, location, lighting and composition as well as the action.", fill=colors.HexColor("#f8f7ff"))
    p.box("Different names, same principle", "Services may use labels such as Image to Video, Frames to Video, Start Frame or Reference Image. Check the current feature description.", fill=SAND)
    p.label("STARTER 07 / PROMPT STRUCTURE"); p.title("The Six-Part Prompt Formula")
    p.text("The three copy-ready prompts combine these elements according to purpose.")
    p.table([["Element", "What to make clear", "Example"], ["Subject", "One animal / reference image", "One cat from the reference"], ["Place / pose", "One location and starting pose", "Sitting on a window cushion"], ["Action", "One core action", "Slowly turns its head once"], ["Camera", "Lock / eye level / distance", "Locked medium shot"], ["Light / mood", "Time and atmosphere", "Soft afternoon daylight"], ["Preservation", "Appearance and unwanted-generation limits", "Keep markings; no text"]], [90,185,200])
    p.heading("Priority when revising")
    p.bullets(["Simplify the animal’s movement and lock the camera.", "Fix the background to one place.", "Write two or three concrete preservation traits.", "If a phrase has no effect, remove unnecessary requirements before adding more."])
    p.box("Practical principle", "There is no magic sentence that guarantees a good result. Output varies with the input image, model, clip length and repeated attempts.")
    finish(p)

    # 7
    p = new_page(c, 7); p.label("STARTER 08 / SETTINGS"); p.title("Recommended First-Run Settings")
    p.text("These are general starting points, not fixed options available in every service. Skip controls you do not see.")
    p.table([["Setting", "First-run recommendation", "Reason / caution"], ["Generation mode", "I2V when a photo exists", "Provides an appearance reference"], ["Aspect ratio", "9:16 for vertical use", "Optimized for short-form screens"], ["Clip length", "A supported short length (e.g. 4-8 sec)", "Validate small movements first"], ["Outputs", "One initially; compare with two or three later", "Manage credit use"], ["Camera", "Locked / eye level", "Reduces appearance drift"], ["Motion strength", "Low to medium if available", "Avoids exaggerated motion"], ["Reference strength", "Preserve source first", "Very high values differ by model"], ["Seed", "Record it if supported", "Does not guarantee identical output"], ["Captions / text", "Do not generate", "Add accurately in editing"]], [115,170,190])
    p.box("Quality versus cost", "Higher resolution, models and output counts can consume more credits. Make a low-cost validation version first, then choose final quality after the direction works.", fill=SAND)
    p.label("STARTER 09 / GOOGLE FLOW"); p.title("Create Your First Clip in Google Flow", 17)
    p.text("This is a starting sequence based on official guidance. Menus and available features can vary by region, model and account.")
    p.table([["Step", "What to do"], ["1", "Open a new Flow project or select an existing one."]], [40,435]); finish(p)

    # 8
    p = new_page(c, 8)
    p.table([["Step", "What to do"], ["2", "Select Video in the standard prompt box."], ["3", "Add the photo as a start frame or in the supported reference/asset area."], ["4", "Enter the motion description from Template 01 or 02."], ["5", "Choose aspect ratio, output count, model and duration when available."], ["6", "Review the face, action, background and camera in the result."], ["7", "If needed, change only one item and try again."]], [40,435])
    p.box("Important distinction", "Where you add a reference image depends on the selected model and feature. Start Frame and Asset/Reference may not be equivalent; check the current model description.")
    p.text("Official source: Google Flow Help · support.google.com/flow/answer/16353334?hl=en", size=7.5, color=MUTED)
    p.label("STARTER 10 / RUNWAY"); p.title("Create Your First Clip in Runway", 18)
    p.text("In Image-to-Video mode, the source image supplies the visual conditions and the prompt mainly explains motion.")
    p.table([["Step", "What to do"], ["1", "Confirm that the selected model supports Image to Video."], ["2", "Add the image and check framing and the face."], ["3", "Enter Template 01 or 02 without over-repeating visible appearance."], ["4", "Select supported ratio, duration and output options."], ["5", "Inspect movement and camera stability."], ["6", "If action is inaccurate, revise only speed, action or camera wording."], ["7", "Export the selected result for editing."]], [40,435])
    p.box("Longer prompts are not necessarily better", "Runway’s official guidance favors clear motion instructions and simple iterative changes. Reduce descriptions that conflict with what is already visible in the photo.")
    finish(p)

    # 9
    p = new_page(c, 9)
    p.text("Official source: Runway Image-to-Video Prompting Guide · help.runwayml.com/hc/en-us/articles/48324313115155-Image-to-Video-Prompting-Guide", size=7.5, color=MUTED)
    p.label("STARTER 11 / OTHER TOOLS"); p.title("Apply the Same Principles in Kling and Other Tools")
    p.text("Use the same logic, but confirm actual feature support for each tool and model.")
    p.heading("Common controls to look for")
    p.bullets(["Text to Video / Image to Video / Reference Image / Start Frame input", "Aspect ratio, duration and output count", "Camera motion or motion strength only when supported", "Negative prompt or Avoid only when provided", "Download or Export for saving the file"])
    p.heading("Avoid a mismatched conversion")
    p.table([["Situation", "Recommended action"], ["No image upload", "Check whether the current model supports I2V"], ["No negative prompt", "Keep preservation limits concise in the main prompt"], ["No 9:16", "Use the closest supported ratio and plan reframing"], ["Clip shorter than 15 sec", "Combine photo, short action and ending in editing"]], [180,295])
    p.box("Scope of this guide", "This guide does not claim fixed button names, pricing or credits. The latest screen shown in your account is the final reference.", fill=SAND)
    p.label("STARTER 12 / TEMPLATE 01"); p.title("General-Purpose Prompt 01 · Emotion / Expression", 17)
    p.text("Use this with a real pet photo to create a natural eye movement, head turn or greeting.")
    p.heading("Suitable input photo"); p.text("A pet sitting or lying comfortably with a clear face. A simple background makes comparison easier."); finish(p)

    # 10
    p = new_page(c, 10)
    p.prompt("Copy and adapt · English", "[Image-to-Video / reference image provided] One pet from the uploaded reference image remains comfortably [starting pose] in [location]. At first, the pet looks toward [initial direction]. After a brief pause, it slowly turns its head once toward the camera, then gives one natural blink and settles into stillness. Gentle, small-scale movement; the torso and paws stay nearly stationary. The camera remains locked at the pet's eye level in a medium shot. Soft [time of day] natural light, [mood] atmosphere. Preserve the reference image's face, eye and ear shapes, coat color and markings, and body proportions as closely as possible. Do not introduce another animal, new props, text, logos, or subtitles.")
    p.table([["Variable", "Example"], ["[location]", "window cushion / living-room rug"], ["[starting pose]", "sitting / lying comfortably"], ["[initial direction]", "out the window / to the left"], ["[time of day]", "morning / afternoon"], ["[mood]", "cozy / calm"]], [120,355])
    p.box("First fix when it fails", "If movement is excessive, keep 'slowly turns its head once' and remove the blink in the next attempt.")
    p.label("STARTER 13 / TEMPLATE 01 EN"); p.title("Template 01 · English Variations", 17)
    p.text("Some models are easier to control with English. English does not guarantee a better result.")
    p.prompt("Copy-ready · English", "[Image-to-Video / reference image provided] One pet from the uploaded reference image remains comfortably [starting pose] in [location]. At first, the pet looks toward [initial direction]. After a brief pause, it slowly turns its head once toward the camera, then gives one natural blink and settles into stillness. Gentle, small-scale movement; the torso and paws stay nearly stationary. The camera remains locked at the pet's eye level in a medium shot. Soft [time of day] natural light, [mood] atmosphere. Preserve the reference image's face, eye and ear shapes, coat color and markings, and body proportions as closely as possible. Do not introduce another animal, new props, text, logos, or subtitles.")
    finish(p)

    # 11
    p = new_page(c, 11); p.heading("Three easy scene variations")
    p.table([["Variation", "Change one phrase", "Suitable input"], ["Warm morning", "soft morning daylight / sleepy mood", "bed or cushion photo"], ["Window afternoon", "warm afternoon light / calm mood", "window photo"], ["Quiet evening", "warm indoor lamp / gentle mood", "indoor-light photo"]], [110,210,155])
    p.heading("Why choose this template?")
    p.text("It limits the action and locks the camera, making it easier to judge whether the first result preserves the source.")
    p.prompt("Retry phrase", "The pet remains seated and makes only one subtle head movement. The camera stays locked.")
    p.label("STARTER 14 / TEMPLATE 02"); p.title("General-Purpose Prompt 02 · Play / Curiosity", 17)
    p.text("Use this for one small interaction with a toy or paper prop. Complex interactions between two or more animals are outside this template.")
    p.heading("Suitable input photo"); p.text("Both the pet and prop should be visible without paws being heavily obstructed. If the prop is not in the photo, output may be unstable.")
    p.prompt("Copy and adapt · English", "[Image-to-Video / reference image provided] One pet from the uploaded reference image sits comfortably in [location] with a small, safe [prop] placed in front of it. The pet looks at the prop briefly, then uses one front paw to give it a single gentle tap. The prop moves only a little. The pet pauses and glances toward the camera with a curious, natural expression. Movement is slow and minimal; no running, jumping, or standing. The other paws and torso stay in place. Locked medium shot at the pet's eye level, keeping both the front paw and prop in frame. Under [lighting], preserve the reference image's face, coat markings, proportions, and background. No extra limbs, duplicated props, text, or logos.")
    p.table([["Variable", "Example"], ["[location]", "living-room rug / low cushion"], ["[small safe prop]", "light ball / small fabric toy"], ["[lighting]", "soft indoor daylight / warm afternoon light"]], [130,345])
    p.box("Safety", "Do not describe or encourage snacks, harmful objects, choking hazards or risky behavior involving a real animal.", fill=SAND)
    finish(p)

    # 12
    p = new_page(c, 12); p.label("STARTER 15 / TEMPLATE 02 EN"); p.title("Template 02 · English Variations")
    p.text("Paws and props are common failure points. Avoid complicated grabbing behavior on the first attempt.")
    p.prompt("Copy-ready · English", "[Image-to-Video / reference image provided] One pet from the uploaded image sits comfortably in [location] with a small, safe [prop] placed in front of it. The pet looks at the prop briefly, then uses one front paw to give it a single gentle tap. The prop moves only a little. The pet pauses and glances toward the camera with a curious, natural expression. Movement is slow and minimal; no running, jumping, or standing. The other paws and torso stay in place. Locked medium shot at the pet's eye level, keeping both the front paw and prop in frame. Under [lighting], preserve the reference image's face, coat markings, proportions, and background. No extra limbs, duplicated props, text, or logos.")
    p.heading("Minimum fixes by result")
    p.table([["Result", "Replacement phrase"], ["Multiple paws appear", "The pet remains seated; only one front paw moves."], ["Toy is duplicated", "There is only one prop, which moves only slightly."], ["Pet carries or chases it", "No running or carrying the prop; a single gentle tap."]], [170,305])
    p.box("Starting point", "If the prop is absent from the input photo, first produce a basic clip with a non-interactive action such as looking at it, then move to interaction.")
    p.label("STARTER 16 / TEMPLATE 03"); p.title("General-Purpose Prompt 03 · Fictional Pet", 17)
    p.text("A Text-to-Video template for practicing with a fictional dog or cat when you do not have a real pet photo.")
    p.heading("Why is the structure different?"); p.text("Without a reference photo, the text must explain appearance, location, light, composition and action together.")
    p.prompt("Copy and adapt · English", "[Fictional character T2V] One [species and size] pet with [three defining visual traits] is in [one location]. [Time of day] with [lighting], [realistic or soft 3D] visual style, vertical framing. At the start it is [starting pose] and looks toward [one safe environmental detail]. It performs [one small action] slowly and naturally, ending with [short facial reaction]. Stable locked medium shot at the pet's eye level, smooth low-intensity motion, clear silhouette. Keep the same coat color, eyes, ears, collar, body proportions, and background throughout the clip. Do not add another animal, people, text, or logos.")
    finish(p)

    # 13
    p = new_page(c, 13)
    p.table([["Variable", "Example"], ["[species and size]", "small cream-colored dog / gray tabby cat"], ["[three visual traits]", "round eyes, floppy ears, blue collar"], ["[one location]", "sunlit living room"], ["[one small action]", "tilts its head / blinks"]], [150,325])
    p.box("Copyright and brands", "Use a distinct fictional-pet description rather than requesting a direct copy of a real person’s character or a famous brand.", fill=SAND)
    p.label("STARTER 17 / TEMPLATE 03 EN"); p.title("Template 03 · English Variations", 17)
    p.text("For fictional characters, beginners should avoid trying to fit too much story into one clip.")
    p.prompt("Copy-ready · English", "[Text-to-Video / fictional character] A single [species and size] pet with [three defining visual traits] is in [one location]. [Time of day] with [lighting], [realistic or soft 3D] visual style, vertical framing. At the start it is [starting pose] and looks toward [one safe environmental detail]. It performs [one small action] slowly and naturally, ending with [short facial reaction]. Stable locked medium shot at the pet's eye level, smooth low-intensity motion, clear silhouette. Keep the same coat color, eyes, ears, collar, body proportions, and background throughout the clip. Do not add another animal, people, text, or logos.")
    p.heading("Recommended starting settings")
    p.bullets(["Limit the scene to one location.", "Use only two or three distinguishing traits such as body shape, eyes, ears or collar.", "Choose a small action such as sitting and turning the head instead of full-speed running.", "Validate the basic composition before adding cinematic camera movement."])
    p.box("Text-to-Video versus Image-to-Video", "If the desired fictional appearance is critical, you may create one reference image first and then try I2V. Availability depends on the model; advanced character management is outside this pack.")
    finish(p)

    # 14
    p = new_page(c, 14); p.label("STARTER 18 / DECISION TABLE"); p.title("How to Choose Among the Three Prompts")
    p.text("Whichever template you use, the first test asks whether the pet’s appearance and one small action feel natural.")
    p.table([["Question", "If YES", "If NO"], ["Do you have a real pet photo?", "Use 01 or 02", "Use 03"], ["Will it interact with one small prop?", "Use 02", "Use 01"], ["Is the prop visible in the photo?", "Try 02 as written", "Make 01 succeed first"], ["Does the tool support I2V?", "Upload for 01/02", "Use 03 or change model"]], [235,120,120])
    p.heading("First-generation order")
    p.bullets(["Fill bracketed variables with real conditions.", "Replace abstract goals such as 'amazing and emotional' with one concrete action.", "Generate one output at a time to manage credits.", "Save the first result together with the prompt version and score it."])
    p.box("Preserving the source photo", "Even with an input image, every visual trait may not be perfectly preserved. A preservation instruction reduces drift; it is not a guarantee.", fill=LAV)
    p.label("STARTER 19 / PRACTICE A"); p.title("Completed Case A · The Cat by the Window")
    p.text("This is a complete practice scenario using Template 01, from generation through editing. It is not a claim of guaranteed results.")
    finish(p)

    # 15
    p = new_page(c, 15)
    p.table([["0-2 sec", "2-9 sec", "9-15 sec"], ["Window photo + title", "Generated head-turn cut", "Reaction cut + ending"]], [158,158,159])
    p.heading("Conditions")
    p.bullets(["Reference: one cat, window cushion, clear face", "Template: 01 Emotion / expression", "Variables: location=window cushion, pose=sitting, gaze=outside, light=afternoon daylight", "Video: 9:16 when supported, short duration, locked camera"])
    p.heading("Production order")
    p.table([["Round", "Action and judgment"], ["1", "Upload one photo and fill Template 01 variables."], ["2", "Check that the head turns only once."], ["3", "If the face drifts, remove the blink and regenerate."], ["4", "Choose the best natural 5-8 second segment."], ["5", "Build 15 seconds with 2 sec photo + 7 sec action + 6 sec still/caption ending."]], [55,420])
    p.box("Practical evaluation", "Check facial similarity, small natural head movement, preserved background, camera stability and caption readability.")
    p.label("STARTER 20 / PRACTICE B"); p.title("Completed Case B · The Dog Looking at a Toy", 18)
    p.text("Use Template 02 to make a short clip in which only one prop moves.")
    p.heading("Required input")
    p.bullets(["Reference photo showing both the dog and a soft toy", "One tap with a front paw", "Locked eye-level camera", "Warm, bright living-room mood"])
    finish(p)

    # 16
    p = new_page(c, 16); p.prompt("Template 02 with variables applied", "A small dog sits comfortably on a living-room rug. It looks at one soft fabric toy in front of it, then gently taps it once with one front paw. The toy moves only slightly. The dog pauses and looks toward the camera. Locked medium shot, warm natural light. Preserve the dog’s face, coat color and body proportions; do not add another object or extra limbs.")
    p.table([["Failure", "First correction"], ["Wrong number of paws", "Reduce 'tap the toy' to 'looks at the toy'"], ["Several toys appear", "State that exactly one prop is present"], ["Camera follows the pet", "Change to a locked medium shot"]], [180,295])
    p.box("Editing point", "Connect the first photo, paw-action cut, expression and short caption. Cut frames aggressively when motion looks unnatural.")
    p.label("STARTER 21 / REVISION CASE"); p.title("BEFORE → AFTER: Practical Revision Logic")
    p.text("Instead of making the prompt longer, reduce the number of actions and camera requests so the direction is easier to test.")
    p.prompt("BEFORE · failure-prone instruction", "A cute dog gets very excited about a toy, jumps, runs in circles and the camera zooms and rotates cinematically.")
    p.prompt("AFTER · simplified instruction", "One dog sits comfortably on a rug. It looks at one toy, then tilts its head slightly. The toy stays in place. The camera remains locked at eye level.")
    p.table([["Changed item", "Reason"], ["Removed compound actions", "Avoid asking for jumping, spinning and running together"], ["Removed grabbing", "Reduce paw and object-interaction errors"], ["Removed complex camera motion", "Evaluate facial and background stability first"]], [150,325])
    p.box("Retry order", "Attempt 1: make one simple action work → Attempt 2: adjust expression → Attempt 3: add one small variable only.")
    finish(p)

    # 17
    p = new_page(c, 17); p.label("STARTER 22 / DIAGNOSIS"); p.title("Classify the Cause When a Result Fails")
    p.text("Use this as the first diagnostic after spotting an error. No model guarantees the same outcome every time.")
    p.table([["Symptom", "Common cause", "First correction"], ["Pet becomes another animal", "Large movement / weak reference", "Reduce movement; reconsider photo"], ["Legs or paws deform", "Complex full-body / prop action", "Reduce to head or eye action"], ["Background changes", "Conflicting location / camera requests", "Use one location; lock camera"], ["Camera suddenly zooms", "Multiple camera instructions", "Keep only 'fixed camera'"], ["Action is too fast", "Unclear speed / count", "Add 'slowly' and 'once'"], ["A second animal appears", "Ambiguous subject", "Add 'one pet only'"], ["Prop duplicates", "Complex interaction", "Add 'one prop, minimal motion'"], ["Captions break", "Model text limitation", "Create captions in the editor"], ["Light flickers", "Excessive style changes", "Use one time and one light"], ["Gaze wanders", "Unclear action path", "Write start and end directions in one sentence"]], [125,170,180])
    p.box("Failure log", "Do not delete failed clips immediately. Record in one line what change improved the result. That record becomes your most useful guide when the problem repeats.", fill=LAV)
    p.label("STARTER 23 / REGENERATION"); p.title("Copy-Ready Correction Phrases by Problem", 17)
    p.text("Choose one problem from the first generation and add or replace only the matching phrase.")
    p.table([["Problem", "English correction phrase"], ["Camera movement", "The camera remains locked and does not zoom."]], [140,335]); finish(p)

    # 18
    p = new_page(c, 18)
    p.table([["Problem", "English correction phrase"], ["Too much motion", "The pet makes one subtle movement, then remains still."], ["Head turns too fast", "The pet turns its head slowly, only once."], ["Multiple animals", "Only one pet is present in the scene."], ["Body shape wobbles", "The pet remains seated; the torso and paws stay in place."], ["Duplicated prop", "There is one prop only; it moves just slightly."], ["Background changes", "The setting remains the same throughout the clip."], ["Unwanted text", "No generated on-screen text, captions, or logos."]], [140,335])
    p.heading("Check before regenerating")
    p.bullets(["Confirm again whether the model supports I2V or T2V.", "Confirm that requested props and poses exist in the reference image.", "Changing no more than two phrases at once makes comparison easier."])
    p.box("Caution", "In models without a dedicated negative-prompt field, limitation phrases may not work reliably. These are not commands that force a result.", fill=SAND)
    p.label("STARTER 24 / SCORECARD"); p.title("How to Score and Select Results")
    p.text("Rather than regenerating only by intuition, score each item from 0 to 2.")
    p.table([["Item", "0 points", "1 point", "2 points"], ["Face / coat", "Very different", "Slightly different", "Mostly preserved"], ["Body shape", "Major distortion", "Partly unstable", "Natural"], ["Core action", "Not communicated", "Partly succeeds", "Clear"], ["Background", "Suddenly changes", "Slightly wobbles", "Stable"], ["Camera", "Ignores direction", "Slightly differs", "Matches direction"]], [105,123,123,124])
    p.heading("Example decision")
    p.text("If result A scores 7 and result B scores 9, choose B. You may still exclude a high-scoring clip if the buyer’s pet face looks significantly different.")
    p.box("Recommended selection criteria", "Prioritize a result without facial distortion, with understandable action and without camera interference. This scorecard is a learning aid, not an objective quality certification.")
    finish(p)

    # 19
    p = new_page(c, 19); p.label("STARTER 25 / EDITING"); p.title("Build a 15-Second Video in CapCut")
    p.text("Bring the generated AI clip into an editor and build the vertical sequence. Menu locations may change by version.")
    p.table([["Order", "What to do in the editor"], ["1", "Create a project and import the photo and generated clip."], ["2", "Set the project canvas to vertical 9:16."], ["3", "Arrange 0-2 sec photo, 2-10 sec action and 10-15 sec ending."], ["4", "Cut out deformed frames at the beginning or end."], ["5", "Place captions where they do not cover the face."], ["6", "Insert licensed music/effects and lower their volume."], ["7", "Confirm 9:16 and available export quality."], ["8", "Play on a phone and check caption clipping, volume and the first frame."]], [50,425])
    p.box("If the clip is not exactly 15 seconds", "Adjust duration with a photo, a short action and an ending still instead of forcing the generated clip to stretch. Favor a natural flow.")
    p.text("Official source: CapCut Vertical Format Guide · capcut.com/resource/vertical-format-in-videos", size=7.5, color=MUTED)
    p.label("STARTER 26 / CAPTIONS AND AUDIO"); p.title("Improve Finish with Small Effects", 18)
    p.text("For beginners, caption position, music level and a clean final second often matter more than camera effects.")
    finish(p)

    # 20
    p = new_page(c, 20)
    p.table([["Element", "Recommendation"], ["Captions", "One message per screen, one or two lines"], ["Text position", "Do not cover the subject’s eyes, mouth or ears"], ["Music", "Match the intended mood and keep below narration"], ["Effects", "Only at one or two action moments when needed"], ["Ending", "Do not cut the final frame too abruptly"], ["Preview", "Verify on an actual vertical phone screen"]], [140,335])
    p.heading("Caption examples")
    p.prompt("Window-cat video", "Opening: “Today feels good by the window.”  /  Ending: “A quiet afternoon with you.”")
    p.prompt("Curious-dog video", "Opening: “What is this?”  /  Ending: “I found it!”")
    p.box("Copyright and AI disclosure", "Before commercial publication, check usage rights for photos, music, effects and voice. State that the work is AI-generated when the platform requires it.", fill=SAND)
    p.label("STARTER 27 / OUTPUT"); p.title("Final Check Before a Real Upload")
    p.text("Before uploading the finished file, check both technical quality and representational safety.")
    p.table([["Check", "Specific verification"], ["Aspect ratio", "Confirm a vertical 9:16 file"], ["Resolution", "Prefer 1080×1920 when practical; avoid excessive upscaling"], ["Frame rate", "Keep it appropriate to the source and target platform"], ["First 2 sec", "The main subject is clear in the opening"], ["Audio", "Test with earphones and phone speaker"], ["Captions", "Do not cover service UI or the face"], ["Copyright", "Follow licenses and platform policy"], ["Description", "Avoid misleading viewers when the video is AI-generated"]], [120,355])
    finish(p)

    # 21
    p = new_page(c, 21); p.box("Filename example", "pet_video_15s_9x16_final_v01.mp4 / Play it before uploading. Check current filename, codec and format requirements on the publishing platform.")
    p.label("STARTER 28 / PRACTICE LOG"); p.title("Example of a Real Production Log")
    p.text("When regenerating, recording what changed is more useful than saving only the complete prompt.")
    p.table([["Item", "Example entry"], ["Topic", "Cat blinking by the window"], ["Mode", "I2V"], ["Reference image", "cat_window_01.jpg"], ["Template", "01 Emotion / expression"], ["First error", "Head turns too quickly"], ["Second revision", "Added 'slowly turns its head once'"], ["Selected result", "Second clip with stable face/background"], ["Edit", "Photo 2 sec + action 7 sec + still/caption 6 sec"], ["Final review", "9:16, captions, audio and copyright checked"]], [140,335])
    p.box("Why keep a record?", "Results vary even with the same model. Recording which input and choice produced a successful result makes the next attempt easier.", fill=LAV)
    finish(p)

    # 22
    p = new_page(c, 22); p.label("STARTER 29 / WORKSHEET"); p.title("Plan My Pet Video")
    p.text("Copy or print this worksheet and complete it yourself.")
    p.table([["Planning item", "My plan"], ["Pet / photo", "________________________________"], ["Three visual traits", "________________________________"], ["One-line story", "________________________________"], ["First frame", "________________________________"], ["One core action", "________________________________"], ["Template (01/02/03)", "________________________________"], ["Camera / lighting", "________________________________"], ["Final duration / ratio", "________________________________"], ["Generation result and revision", "________________________________"], ["Editing filename", "________________________________"]], [210,265])
    p.box("Recommended for your first production", "If you have a photo, start with Template 01. After completing the first video, comparing it with Template 02 or 03 is easier.")
    p.label("STARTER 30 / CHECKLIST"); p.title("15-Second Production Checklist")
    p.text("Keep this page open on production day and complete each item.")
    p.heading("Planning / materials")
    p.bullets(["□ I chose one pet, one location and one action.", "□ I checked permission to use the reference photo.", "□ I reviewed upload policies and AI-tool terms."])
    p.heading("Generation")
    p.bullets(["□ I selected one of the three templates."])
    finish(p)

    # 23
    p = new_page(c, 23)
    p.bullets(["□ I filled the bracketed variables for the situation.", "□ I selected a supported duration and aspect ratio.", "□ I checked the face, body, action, background and camera."])
    p.heading("Editing / delivery")
    p.bullets(["□ I selected the most natural clip.", "□ I organized the 9:16 timeline, captions and audio.", "□ I created a clean ending around seconds 12-15.", "□ I tested full-screen playback on a phone.", "□ I checked AI disclosure and copyright requirements."])
    p.box("Completion standard", "After the first video, apply the next template to create a second. Consistent improvement matters more than a perfect AI video.")
    p.label("STARTER 31 / NEXT STEP"); p.title("Separating the Starter Pack from the Creator Pack")
    p.text("The Starter Pack should be enough to complete your first 15-second video. The Creator Pack is a separate advanced learning product for the next set of goals.")
    p.table([["Completed in Starter Pack", "Planned for Creator Pack"], ["One 15-second video", "Planning a multi-video series"], ["Basic I2V / T2V", "Advanced multi-shot character consistency"], ["Three general-purpose prompts", "Deeper scene prompts and correction strategies"], ["Representative failure fixes", "Advanced categorization and repeat-quality control"], ["Simple vertical-short edit", "Managing multi-scene and multi-platform assets"]], [238,237])
    p.box("Principle of differentiation", "We do not remove something required to finish the first video merely to push an advanced product. The Creator Pack is a separate stage for buyers with new goals such as series, multi-shot and repeat production.", fill=LAV)
    p.text("Private internal character bibles, HARU master prompts and proprietary production workflows are not included.", size=7.4, color=MUTED)
    finish(p)

    # 24
    p = new_page(c, 24); p.label("STARTER 32 / TERMS"); p.title("Copyright, Usage Guide and References")
    p.text("This is a general educational guide. Features, pricing, terms and generated output of each AI service may change.")
    p.rule(); p.heading("Official references (checked November 2026)")
    refs = [
        '<link href="https://support.google.com/flow/answer/16353334?hl=en">Google Flow video creation</link>',
        '<link href="https://help.runwayml.com/hc/en-us/articles/48324313115155-Image-to-Video-Prompting-Guide">Runway Image-to-Video Prompting Guide</link>',
        '<link href="https://help.runwayml.com/hc/en-us/articles/42460036199443-Text-to-Video-Prompting-Guide">Runway Text-to-Video Prompting Guide</link>',
        '<link href="https://www.capcut.com/resource/vertical-format-in-videos">CapCut vertical video guidance</link>',
    ]
    p.bullets(refs, size=7.4)
    p.heading("Buyer usage scope")
    p.text("The buyer may adapt and apply the general example prompts to their own creative work. Reproduction, mass redistribution, resale or posting of the PDF text, structure, descriptions, tables or worksheets in a public repository requires separate written permission. Fees for other AI services are not included.")
    p.heading("Brand and performance notice")
    p.text("Google Flow, Runway and CapCut are trademarks of their respective companies. Their inclusion does not mean that FourFeetz officially partners with or guarantees them. Button labels and supported features can change, and AI-generated results are not guaranteed.")
    p.box("Updates and support", "Product access and error inquiries: fourfeetz.com/store/support<br/>For current service behavior, consult each tool’s official documentation.", fill=SAND)
    p.text("© 2026 FourFeetz Studios. All rights reserved.", size=8, color=MUTED)
    finish(p)

    c.save()
    data = OUT.read_bytes()
    print(f"created={OUT}")
    print(f"size={len(data)}")
    print(f"sha256={sha256(data).hexdigest()}")


if __name__ == "__main__":
    build()
