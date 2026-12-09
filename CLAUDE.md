# Portfolio: project instructions for Claude

Owner: Odai Ayyad. Static site on GitHub Pages (`main` is live). Plain HTML/CSS/JS, no build step.

## Working rules
- **Do not commit or push.** After each edit, give Odai a commit title and the target branch; Odai commits and pushes.
- Answer point by point, in the order Odai raised them.
- Verify before declaring done (check the page, phone layout, performance).
- View every new photo before using it and ask approval before pushing new photos.
- No images with women anywhere (including art or screen thumbnails). Project images must be real photos related to the project (Pexels is fine).
- Never publish documents that show a national ID number uncovered (e.g. the degree photo).
- Do not ask for data before the data phase. Never guess missing dates; ask.

## Positioning and content
- AI person first, QA included. The AI resume (`assets/Odai_Ayyad_Resume.pdf`) is the source of truth for content and section order. Do not add "Fine Tuning" or "AI Recommendation Engine" (older resume).
- Odai is NOT presenting as a developer; no GitHub activity/contributions block.
- QA Agents Platform: simple, high-level details only (security, internal work tool).
- Volunteering dates follow the resume (end Feb 2026). Treasurer, Event Coordinator, Ambassador have no dates yet. Fab Lab internship stays on the portfolio only.
- Experience: list ALL skills per role (resume + live site).
- Education matters a lot: degree network, programs (Samsung SIC, Correlation One), course tiles, Programming Advices roadmap dots (course 5 in progress, 4 done, "25+" unconfirmed). Certificates live in `assets/certificates/`; the source folder is `C:\Users\3oday\Downloads\Certificates` (device-local).
- "Odai Mohammad" on certificates is the official ID name; keep as is.
- Placeholders (certificate links `cert`, live demo `demo`, project screenshots) stay hidden until data exists.

## Design decisions (final)
- Keep it simple and calm; motion only in a few places. Hide the page scrollbar. "Download Resume" capitalised.
- Hero: side by side, neural sphere (tools on the surface, calm rotation .22 rad/s, tap-a-neuron ripple), name forming from dots on ONE line, title "AI & Data Science Graduate | Quality Assurance Officer", typed slogan "I build AI, then test it until I trust it.", two hero buttons, rounded-square social icons (email copies).
- Background: current network below the hero; no lines between sections.
- Colours: electric violet. Titles: Orbitron, numbered section titles. Name hover: floating labels. Tab icon: "OA" letters.
- Sections: About = highlighted summary only; Skills = "Skills file" (languages inside); Projects = case tabs with their own detail page (boxed GitHub + live demo buttons); Experience = open timeline; Education as above; Volunteering = role climb stairs, rise only; Contact = compact copy cards with boxed Copy/Open buttons (no languages, no resume button).
- Navigation: floating dock (`js/dock.js`) on desktop above 900px, names on hover only, no grow effect. Phones still use the top bar (phone navigation is a later phase). `project.html` keeps its top bar.

## Visual identity (source of truth: CSS variables at the top of `css/styles.css`)
- Theme: dark "neural network" look, electric violet + cyan on a deep violet-black background. Calm, readable, minimal effects.
- Palette: `--bg #0b0718`, `--card #170f33`, `--card-deep #110b27`, `--node #1b123b`, `--cyan #22d3ee`, `--violet #a855f7`, `--text #f1f5f9`, `--sub #cbd5e1`, `--muted #94a3b8`; borders `--line` cyan @ .24 alpha, `--line2` violet @ .30 alpha. Cyan = main accent (slogan, highlights); violet = secondary.
- Fonts (Google Fonts, linked in `index.html`): Orbitron 700/900 for name, headings and logo (`--display`); Inter 300-800 for body; JetBrains Mono for mono/code bits.
- Motifs: neurons/dots and links (sphere, name forming from dots, network background below hero, floating-label name hover, dock), rounded-square tiles/icons (tool tiles 40px, radius 12px; 28px on phones), boxed outlined buttons that fill on hover/press, outlined back-to-top button bottom right.
- Solid means ONE flat colour: no corner glows or auras. Backgrounds stay quiet; no blurry halos.
- Responsive: dock above 900px, top bar (58-64px) below; title/name wraps to two lines on phones.
- Reuse these variables for any new page or section; do not introduce new colours or fonts without asking.

## Structure
- `index.html`, `project.html`, `css/styles.css`, `js/*.js` (one file per section), `assets/`.
- `design-lab/` is a local-only style reference (excluded via `.git/info/exclude`); read its `README.md` before proposing styles. It is NOT in git, so it will not exist on another device unless copied (it syncs only if OneDrive does).

## Phases
1. Behaviour and animation: done. 2. Colours/fonts: done. 3. Data phase (certificates, course names, volunteering dates, QA numbers, QA platform GitHub link): in progress. 4. Project detail pages and live demos (Odai builds demos; GitHub Pages is static, demos with secrets need a back end).
- Still missing: Unihance AI Agents & Transformers, LLMs & GPT, Deep Learning, Programming Advices 01, course 05 name, current QA numbers, volunteering dates, QA platform GitHub link, hero pitch line approval.
- Possible later cleanup: unused `assets/location-map.webp`.
