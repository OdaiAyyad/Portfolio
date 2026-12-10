# Resume updates (pending)

Apply these when the resume is next edited (see `PLAYBOOK.md`). Numbers come from real runs; each project's `VERIFICATION.md` is the source.

## 1. YOLOv11 Driver Monitoring & Traffic Sign Detection

Current resume text (could not be traced to any real run of this project):
> Trained YOLOv11 models on 14,800+ images across two datasets for driver-behavior monitoring and traffic-sign detection, with text-to-speech alerts for real-time use. Reported 94.7% mAP50 and 89.2% mAP50-95. Ranked top 7 of 125 interns on technical performance (Unihance).

Problems:
- 94.7% / 89.2% do not match the verified test scores (traffic signs 96.1 / 82.2, driver monitoring 90.9 / 67.6). Find out where they came from before reusing them.
- "14,800+" is the total image count of both datasets, not training images (about 9,450 for training).
- The resume says "trained YOLOv11 models" (both). Odai trained the traffic-sign model; Anas Kasasbeh trained the driver-monitoring model and built the alert app.

Proposed replacement:
> Co-built a two-model YOLOv11 road-safety system with text-to-speech alerts; trained the traffic-sign detector (96.1% mAP50, 82.2% mAP50-95 on a held-out test set) and reproduced the full results independently, running the pipeline at 8.6 FPS on a laptop GPU. Ranked top 7 of 125 interns on technical performance (Unihance).

Shorter option (if space is tight):
> Trained the traffic-sign detector of a two-model YOLOv11 road-safety system with voice alerts: 96.1% mAP50 / 82.2% mAP50-95 on a held-out test set. Top 7 of 125 interns (Unihance).

## 2. Skills line
"YOLOv11" is correct and can stay. "Docker" is listed under skills: Odai runs the Jira workflow in Docker, so check which Docker claim fits.

## 3. Interview facts (do not put on the resume)
- The traffic-sign test score is optimistic: 128 of 136 test sign tracks also appear in training (GTSRB video frames). A clean split by physical sign would score lower.
- Weakest classes: Red Light (recall 0.68), Closed Eye and Cigarette (recall about 0.74).
- Speed is only comparable on the same hardware: 8.6 FPS full pipeline (traffic signs) and 10.4 FPS (driver clip) on a GTX 1650; the README's T4 and i5 numbers are from other machines.

## 4. Make everything match: resume, portfolio, GitHub, LinkedIn (added 2026-12-10)
Apply when Odai adds the old resume-working Claude MD file. Everything is open to change; nothing below is decided yet.

| Item | Resume now | Portfolio / GitHub now | To decide |
|---|---|---|---|
| Headline | "AI & Data Science Graduate" + "LLM Applications \| AI Agents \| Applied Machine Learning" | "AI & Data Science Graduate \| Quality Assurance Officer" | One headline for all four |
| YOLO scores | 94.7% mAP50 / 89.2% mAP50-95 | Signs 96.1 / 82.2, driver 90.9 / 67.6 (verified) | Replace in resume (section 1) |
| YOLO credit | "Trained YOLOv11 models" (both) | Odai trained the traffic-sign model only | Fix resume wording. The summary ("trained a YOLOv11 detection model") is already correct |
| Skills | No Vector Databases or testing skills; Playwright and Jest only under Projects | Skills list has Vector Databases, Playwright, Jest, REST APIs, API / Manual / Regression / Exploratory testing | One skills list |
| QA role bullets | 3 bullets | 4 bullets (adds manual, regression, exploratory testing and retesting fixes) | One set of bullets |
| QA numbers | 390+ bugs, 680+ work items | Same | Update with current numbers |
| Fab Lab internship | Not listed | Portfolio only (earlier decision) | Keep as is, or add |
| Courses | "Python for Data Science (edX)" | "Python Basics for Data Science (IBM · edX)"; also AWS Machine Learning Foundations 2022 (Udacity), Unihance AI learning path, Programming Advices roadmap | Same names and same list |
| Volunteering roles | Vice-Chairman, Secretary, Treasurer, Head of Logistics, Event Coordinator, Ambassador | Also Mentor, Volunteer, Member, with dates and events | Same role list |

LinkedIn: not reviewed yet. Needs the current headline, About and experience text from Odai.

## 5. YouTube AI Agent (rebuilt 2026-12-10)

The old description (LangChain multi-tool agent with memory, OpenAI) no longer matches the code. Proposed:
> Built a YouTube content agent (Python, Claude) that turns a video into chapters, titles, a thumbnail and Shorts ideas, then verifies every quote and timestamp against the captions and corrects itself: 48/54 checks passed on the first draft, 54/54 after correction, across 6 real videos.

Skills: this project no longer shows LangChain, LangGraph or the OpenAI API. The RAG exam generator still shows LangChain and OpenAI.

## 6. Other verified numbers that can be used

| Project | Resume-ready fact |
|---|---|
| n8n Jira Daily Summary | Fixed 5 bugs; passing test scenarios went from 10/14 to 14/14 |
| QA Routing RAG Chatbot | Correct handling of 37 of 38 unseen questions (97.4%), up from 9 of 38 |
| RAG Q&A and Exam Generator | 30/30 questions answered and 30/30 invented companies refused; 19/20 answer keys confirmed by a second model |
| History tutor chatbot | Follow-up questions 20/20 with memory (7/20 without), using 62% fewer input tokens |
| NLP to SQL | 19 of 20 unseen questions answered correctly; 9/9 dangerous queries blocked |
| YouTube Video Summary | 96.1% word accuracy in English, 88.5% in Arabic; 18 minute speech summarized in 33 s |
| Books Recommendation System | Made 6,328 books searchable (up from 3,000); suggested a book by the same author for 65.2% of 1,639 held-out books (random: 1.0%; first version on a paid OpenAI model: 68.3%) |

## 7. AI-Assisted QA Agents Platform (portfolio page expanded 2026-12-11)

Internal tool: keep the wording generic (no product names, features or ticket ids).

Proposed:
> Built a workspace of AI agents (Claude Code, Node.js, Playwright, Jest, Docker) that turns requirements into traceable test cases, runs API and UI checks, and drafts bug reports for review.

Shorter option:
> Built AI agents that turn requirements into test cases, run API and UI checks and draft bug reports (Claude Code, Node.js, Playwright).

No numbers yet: add them only after Odai confirms they can be public.
