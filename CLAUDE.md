# Portfolio: project instructions for Claude

Owner: Odai Ayyad. Static site on GitHub Pages (`main` is live). Plain HTML/CSS/JS, no build step.

**Read `PLAYBOOK.md`** before improving a project, editing the resume (resume sources and `RESUME_UPDATES.md` now live in the private Resumes-Hub repo, local folder `Resumes-Hub`) or adding QA Agents Platform details. This repo is public.

## Working rules
- No Claude co-author or "Generated with" line in commits of any repo except this one.
- **Do not commit or push.** After each edit, give Odai a commit title and the target branch; Odai commits and pushes.
- Answer point by point, in the order Odai raised them.
- Whenever any project is enhanced (GitHub or portfolio), add it to `RESUME_UPDATES.md` in the private Resumes-Hub repo (never in this public repo) in the same task. At the end of the editing round, apply all logged resume changes once, export the PDFs and copy the AI PDF to `assets/Odai_Ayyad_Resume.pdf`.
- Verify before declaring done (check the page, phone layout, performance).
- View every new photo before using it and ask approval before pushing new photos.
- No images with women anywhere (including art or screen thumbnails). Project photos must be real photos related to the project (Pexels is fine); the Projects viewer may also show a project's moving demo or diagram.
- Never publish documents that show a national ID number uncovered (e.g. the degree photo).
- Do not ask for data before the data phase. Never guess missing dates; ask.

## Metrics are the star (every project)
- For every project, measure and document real numbers (accuracy, speed, size, test counts, hardware) and use them in the resume, portfolio and GitHub README. Only real, reproducible numbers; never estimate. State the hardware next to any speed number and never compare speeds across different machines.
- Keep a `VERIFICATION.md`-style log per project: what was run, exact versions, results, honest limits (e.g. data leakage). Credit teammates accurately.
- Any new achievement or metric gets written down at the moment it is measured.
- Dev hygiene: one conda env per project from `requirements.txt` (conda-forge channel, Miniconda at `C:\Users\ODAI\miniconda3`), no system CUDA install (pip torch bundles it; only the NVIDIA driver is needed), delete envs of finished projects, occasionally run `pip cache purge` and `conda clean -a -y`. Remind Odai of this cleanup from time to time. Docker would replace the env for sharing/demos; it does not depend on it.

## Project record: YOLO11 driver monitoring + traffic signs (team project with Anas Kasasbeh)
- Odai trained TSD (YOLO11m, 15 classes); Anas trained DMS (YOLO11l, 5 classes) and built the alert app. Source: https://github.com/anaskasasbeh/yolo11-driver-monitoring-traffic-signs (models in its Releases).
- Everything lives in `E:\Graduation Project\` (moved 2026-12-10; nothing project-related kept in Downloads): project in `yolo11-driver-monitoring-traffic-signs\`, old documents in `documents\`. Env `yolo11` (Python 3.11, torch 2.14.1+cu126). Datasets in `TSD\Data-TSD` and `DMS\Data-DMS`; the project's `data/tsd` and `data/dms` are junctions to them (no copies).
- Demo (2026-12-10): `assets/projects/driver-monitoring/tsd-demo.webp`, from a CC0 Wikimedia video. Odai approved the confusion matrices; the old test video was downloaded, so it is not published.
- Re-run on 2026-12-09 (GTX 1650 4 GB): TSD test P .935 / R .931 / mAP50 .961 / mAP50-95 .822; DMS P .914 / R .853 / mAP50 .909 / mAP50-95 .676 (matches the README). Live TSD pipeline on a road video: 8.6 FPS end-to-end, 89.4 ms model time per frame. Full log: `my-verification/VERIFICATION.md` in that project folder.
- Honest limits to state: TSD test score is optimistic (GTSRB track leakage: 128 of 136 test tracks also in train); Red Light is the weakest TSD class (recall .681); Cigarette and Closed Eye recall about .74. Local dataset counts differ slightly from the README.
- 2026-12-09 DMS check: Cigarette 0.65 and Phone 0.87 on test images, correct; DMS pipeline 10.4 FPS on a 300-frame clip (GTX 1650). Portfolio entry in `js/projects-data.js` now uses the verified numbers (Signs 96.1/82.2, Driver 90.9/67.6, 8.6 FPS) and credits Odai with the traffic-sign model only. The old "94.7% mAP50 / 89.2% mAP50-95 / 14,800+ training images" in the portfolio and resume could not be traced to any real run of this project: confirm where they came from, and update the resume to match.
- Portfolio plan: project page in our identity (not a copy of Anas's site), metrics first, real frames/GIF as the "demo" (GitHub Pages is static), optional Dockerfile for tests/evaluation. Show Odai every image first (no women).

## Project record: n8n Jira Daily Summary
- Repo clone: `E:\n8n-JIRA-Daily-Summary` (https://github.com/OdaiAyyad/n8n-JIRA-Daily-Summary). Full log: its `VERIFICATION.md`. Tests: `python tests/run_tests.py` (needs Docker; real n8n 3.5.6 + fake Jira + local mail catcher).
- Verified 2026-12-10 (i5-10300H, Docker 29.10.1): scenarios 10/14 before fixes, 14/14 after; 5 bugs fixed; report time median 0.18 s (10 tickets), 0.51 s (60 tickets), 10 runs each, excluding real Jira/Gmail network delay.
- Honest limits: never tested against a live Jira or real Gmail; schedule and Saturday rule untested; very long ticket histories may be cut off.
- Never commit company or personal Jira values to that repo; the workflow ships with placeholders.

## Project record: QA Routing RAG Chatbot
- Repo: https://github.com/OdaiAyyad/QA-Routing-RAG-Chatbot, clone at `E:\Bitrix24-RAG-LLM-Chatbot` (local folder keeps the old name). Env `ragchat` (Python 3.11). Full log: its `VERIFICATION.md`. Tests: `python tests/evaluate.py` (needs `GROQ_API_KEY` in `.env`, never committed).
- Verified 2026-12-10, 38 held-out questions, `openai/gpt-oss-20b`: original as shipped 9/38; original logic with a working model 28/38 (73.7%); after fixes 37/38 (97.4%). Median 0.65 s per question including the Groq API.
- Honest limits: small self-written test set, sample knowledge base, no conversation memory.
- The knowledge base is sample data. Never add company content or names to it.

## Project record: RAG Question Answering & Exam Generator
- Repo clone: `E:\RAG-Question-Answering`. Env `ragqa` (Python 3.11). Full log: its `VERIFICATION.md`; each folder has `evaluate.py`. `unicorns.csv` is not committed (source copy under Desktop `Unihance\...\Text Embedding\`).
- Verified 2026-12-10 (`openai/gpt-oss-20b` on Groq, local MiniLM): search 1195-1197 of 1199; 30/30 answers; invented companies refused 30/30 by the code check; exams 10/10 well-formed, 19/20 answer keys confirmed by a second model call, off-document topics refused 5/5 (0/5 before).
- Honest limits: one company per question; answer keys not human-reviewed; one dataset, one document.

## Project record: Simple Chatbot over ChatGPT (history tutor)
- Repo clone: `E:\Simple-Chatbot-over-ChatGPT`. Env `tutor` (Python 3.11). Full log: its `VERIFICATION.md`; tests: `python evaluate.py`.
- Verified 2026-12-10 (`openai/gpt-oss-120b` on Groq): follow-ups 20/20 with memory vs 7/20 without; keeping the last 10 messages sends 62% fewer input tokens over a 30-question chat (14,267 vs 5,352).
- Honest limits: the model can invent details; only the last 5 exchanges are remembered.

## Project record: NLP to SQL
- Repo clone: `E:\NLP-to-SQL`. Env `nlsql` (Python 3.11). Full log: its `VERIFICATION.md`; tests: `python evaluate.py`. `data/sales_data_sample.csv` is not committed (source copy under Desktop `Unihance\...\NLP to SQL\`).
- Verified 2026-12-11 (`openai/gpt-oss-20b` on Groq, 20 unseen questions): first version as written 0/20; its prompt with the reply parsed properly 16/20; current 19/20. Dangerous SQL blocked 9/9; change requests refused 4/5; unanswerable refused 4/5. Median 0.38 s per question including the API.
- Honest limits: one table, small self-written test set, can answer a question it should refuse.

## Project record: YouTube Video Summary
- Repo clone: `E:\YouTube-Video-Summary`. Env `ytsum` (Python 3.11). Full log: its `VERIFICATION.md`; tests: `python evaluate.py`.
- Verified 2026-12-11 (`whisper-large-v3-turbo` + `openai/gpt-oss-120b` on Groq): word accuracy English 96.1%, Arabic 88.5% (30 FLEURS clips each); 18 min speech link-to-summary 33 s (one run). The first version's upload for that speech was 25.1 MB, over the 25 MB limit.
- Honest limits: clean read speech only; summary quality not scored and can blur details.

## Project record: Books Recommendation System
- Repo clone: `E:\Books-Recommendation-System`. Env `books` (Python 3.11). Full log: its `VERIFICATION.md`; tests: `python evaluate.py`. `data/books_dataset.csv` is not committed (source copy under Desktop `Unihance\...\Text Embedding\`).
- Verified 2026-12-11 (i5-10300H, GTX 1650), 1,639 held-out books: same author suggested 65.2% (first version, paid OpenAI: 68.3%; random 1.0%); same category 34.5% (35.8%; random 11.3%). 6,328 books searchable (was 3,000). Misspelled title starts found 200/200.
- Honest limits: stand-in measures, no human rating; slightly behind the paid model.

## Project record: QA Agents Platform (internal, portfolio text only)
- Added 2026-12-11: overview, simplified diagram (`assets/projects/qa-agents-platform/demo.svg`), how it works, limits. Follow the "QA Agents Platform" rules in `PLAYBOOK.md`: no product or feature names, ticket ids, URLs or screenshots.
- No numbers are published yet: they need Odai's confirmation that they are real and allowed to be public.

## Postman-Practicing is not a project
- Decided by Odai 2026-12-11: it is course work. Keep the repo as it is (no polishing) and keep it off the portfolio.

## Positioning and content
- AI person first, QA included. The AI resume (`assets/Odai_Ayyad_Resume.pdf`) is the source of truth for content and section order. Do not add "Fine Tuning" or "AI Recommendation Engine" (older resume).
- Odai is NOT presenting as a developer; no GitHub activity/contributions block.
- QA Agents Platform: simple, high-level details only (security, internal work tool).
- Volunteering dates follow the resume (end Feb 2026). Treasurer, Event Coordinator, Ambassador have no dates yet. Fab Lab internship stays on the portfolio only.
- Experience: list ALL skills per role (resume + live site).
- Education matters a lot: degree network, programs (Samsung SIC, Correlation One), course tiles, Programming Advices roadmap dots (course 5 in progress, 4 done; the unconfirmed "25+" total was removed from the site on 2026-12-27). Certificates live in `assets/certificates/`; the source folder is `C:\Users\ODAI\Downloads\Certificates` (device-local).
- "Odai Mohammad" on certificates is the official ID name; keep as is.
- Placeholders (certificate links `cert`, live demo `demo`, project screenshots) stay hidden until data exists.

## Design decisions (final)
- Keep it simple and calm; motion only in a few places. Hide the page scrollbar. "Download Resume" capitalised.
- Hero: side by side, neural sphere (tools on the surface, calm rotation .22 rad/s, tap-a-neuron ripple), name forming from dots on ONE line, title "AI & Data Science Graduate | Quality Assurance Officer", typed slogan "I build AI, then test it until I trust it.", two hero buttons, rounded-square social icons (email copies).
- Background: current network below the hero; no lines between sections.
- Colours: three only, 60/30/10 (UI feedback, 28 Dec 2026): violet-black base, violet for borders and secondary details, cyan for highlights, numbers and buttons. No pink, amber or per-group skill colours; tool logos keep their own. Skills row titles are cyan. Titles: Chakra Petch, numbered section titles. Name hover: floating labels. Tab icon: "OA" letters.
- Sections: About = highlighted summary only; Skills = "Skills file" (languages inside); Projects = playlist (see below), each with its own detail page (boxed GitHub + live demo buttons); Experience = open timeline (role stats are small plain text, never boxed like buttons); Education as above; Volunteering = role climb stairs, rise only; Contact = compact copy cards with boxed Copy/Open buttons (no languages, no resume button).
- Theme round (final, 9 Dec 2026): Electric Violet in dark and light (`:root[data-theme="light"]` block in `css/styles.css`), mode Auto (follows the device; the button saves the visitor's choice in localStorage `theme`, script `js/theme.js` loaded in `<head>`), switch = round button top right (left of the button on `project.html`). Font pair Chakra Petch + Inter (`--name-k` scales the name because Chakra Petch is narrower than Orbitron). Car/film/game colour families rejected (kept in `design-lab/history/palettes/`).
- Projects layout (28 Dec 2026, replaced the case tabs): list of all projects on the left (swipe row on phones), one viewer on the right with picture beside text at one fixed height for every project. Driver Monitoring is first and open by default. In `js/projects-data.js`: `line` = one-sentence description, `big` = the three numbers (else the first three `facts`, else the `how` steps), `inViewer` = show `showcase` in the viewer instead of the photo (`fit` shows it whole). Set `inViewer` when a project gets a moving demo. Stacking wide screenshots above the text was rejected (cut off, uneven height).
- Degree stays under Education, not inside Experience (28 Dec 2026).
- Hero visual: the neural sphere is FINAL. Five alternatives (circuit board, constellation, DNA helix, build-test-trust, radar) were rejected on 10 Dec 2026; do not propose other tool visuals unless asked.
- Navigation: floating dock (`js/dock.js`) on desktop above 900px, names on hover only, no grow effect. Phones still use the top bar (phone navigation is a later phase). `project.html` keeps its top bar.

## Visual identity (source of truth: CSS variables at the top of `css/styles.css`)
- Theme: dark "neural network" look, electric violet + cyan on a deep violet-black background. Calm, readable, minimal effects.
- Palette: `--bg #0b0718`, `--card #170f33`, `--card-deep #110b27`, `--node #1b123b`, `--cyan #22d3ee`, `--violet #a855f7`, `--text #f1f5f9`, `--sub #cbd5e1`, `--muted #94a3b8`; borders `--line` violet @ .32 alpha, `--line2` violet @ .45 alpha. Cyan = accent, about 10% (slogan, highlights, numbers); violet = secondary, about 30% (borders, QA highlight, in-progress marks).
- Fonts (Google Fonts, linked in `index.html`): Chakra Petch 500-700 for name, headings and logo (`--display`; replaced Orbitron); Inter 300-800 for body; JetBrains Mono for mono/code bits.
- Motifs: neurons/dots and links (sphere, name forming from dots, network background below hero, floating-label name hover, dock), rounded-square tiles/icons (tool tiles 40px, radius 12px; 28px on phones), boxed outlined buttons that fill on hover/press, outlined back-to-top button bottom right.
- Solid means ONE flat colour: no corner glows or auras. Backgrounds stay quiet; no blurry halos.
- Responsive: dock above 900px, top bar (58-64px) below; title/name wraps to two lines on phones.
- Reuse these variables for any new page or section; do not introduce new colours or fonts without asking.

## Structure
- `index.html`, `project.html`, `css/styles.css`, `js/*.js` (one file per section), `assets/`.
- `design-lab/` is a local-only style reference (excluded via `.git/info/exclude`); read its `README.md` before proposing styles. Layout: `theme-lab.*` (current round), `history/` (old drafts, trials, palettes), `inbox/` (data). It is NOT in git, so it will not exist on another device unless copied (it syncs only if OneDrive does).

## Phases
1. Behaviour and animation: done. 2. Colours/fonts: done. 3. Data phase (certificates, course names, volunteering dates, QA numbers, QA platform GitHub link): in progress. 4. Project detail pages and live demos (Odai builds demos; GitHub Pages is static, demos with secrets need a back end).
- Still missing: Unihance AI Agents & Transformers, LLMs & GPT, Deep Learning, Programming Advices 01, course 05 name, current QA numbers, volunteering dates, QA platform GitHub link, hero pitch line approval.
- Pending from the 28 Dec 2026 UI feedback: order certificates by date, newest first. Needs dates for AI Agents & Transformers, LLMs & GPT and IBM Python Basics, and Odai's check of the Correlation One end date (site says Jan 2025; the certificate says achieved 8 Mar 2025).
- Possible later cleanup: unused `assets/location-map.webp`.
