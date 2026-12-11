# Resume updates (pending)

Apply these when the resume is next edited (see `PLAYBOOK.md`). Numbers come from real runs; each project's `VERIFICATION.md` is the source.

## 2. Skills line
"YOLOv11" is correct and can stay. "Docker" is listed under skills: Odai runs the Jira workflow in Docker, so check which Docker claim fits.

## 3. Interview facts (do not put on the resume)
- The traffic-sign test score is optimistic: 128 of 136 test sign tracks also appear in training (GTSRB video frames). A clean split by physical sign would score lower.
- Weakest classes: Red Light (recall 0.68), Closed Eye and Cigarette (recall about 0.74).
- Speed is only comparable on the same hardware: 8.6 FPS full pipeline (traffic signs) and 10.4 FPS (driver clip) on a GTX 1650; the README's T4 and i5 numbers are from other machines.

## 4. Make everything match
Done 2026-12-11: AI resume now matches the portfolio (headline, skills, QA bullets, course names). Still open: paste the new text into LinkedIn; refresh the QA numbers.

## 6. Other verified numbers that can be used

| Project | Resume-ready fact |
|---|---|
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
