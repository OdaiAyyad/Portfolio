# Playbook: how this portfolio is improved

For Claude on any laptop. Read `CLAUDE.md` first (rules, design, project records), then this file.

**This repository is public.** Everything committed here can be read by anyone, including these notes. Never add keys, passwords, phone numbers beyond what the site already shows, ID numbers, or anything internal to an employer.

## Starting on another laptop

```bash
git clone https://github.com/OdaiAyyad/Portfolio.git   # first time
git pull                                               # every time after
```

Commit or stash local changes before pulling. Push when done, so the other laptop stays in step.

Not in git, so it will not be on the other laptop: `design-lab/`, Claude's memory, API keys in `.env` files, conda environments, project clones and datasets.

## Improving a project (the pattern)

1. **Read first.** Clone the repo, read all of it, scan the whole git history for keys. If a key is found, tell Odai to revoke it, without printing it.
2. **Run the original** and write down what breaks and why. Do not trust old numbers.
3. **Decide how to measure before changing anything.** Write the test questions or cases first. Keep some unseen until the end. Include a baseline: the original, scored fairly (if it only fails on something trivial such as parsing, also score it with that fixed).
4. **Fix with as little code as possible.** One small module for the logic, a simple app, a test script.
5. **Measure.** Real runs only. Report the weak results too.
6. **Check your own test script** when a number looks surprising.
7. **Write** `README.md` (picture, results table, how it works, what changed, how to run, limits), `VERIFICATION.md` (date, machine, versions, results, limits), `requirements.txt`, `.gitignore`, `.env.example`. Do not commit datasets or `.env`.
8. **Make one real demo picture** from the running project. No women, no personal data. Show it to Odai and get approval before it is pushed.
9. **Update the portfolio** entry in `js/projects-data.js` (`metrics`, `facts`, `showcase`, `how`, `limits`; copy the shape of a finished project), image in `assets/projects/<id>/demo.webp`. Check the page on desktop and at phone width (390 px).
10. **Record it** in `CLAUDE.md` under a "Project record" heading.
11. **Hand over.** Odai commits and pushes: give a commit title and the commands. No Claude co-author line in any repo except this one. Afterwards check the push and the live page, then delete the project's conda environment if Odai agrees.

Course exercises are not portfolio projects (`Postman-Practicing` was removed for this reason).

## Writing style on the site

Short, plain sentences. Lead with a number. Say what the project does before how. Always include honest limits. Credit teammates.

## QA Agents Platform (portfolio text only)

It is an internal work tool with no public repo. Its entry is `qa-agents-platform` in `js/projects-data.js`.

- Can add: what kind of QA work it helps with, general steps (for example test design, review, bug drafting), public tool names, Odai's own role, and rough impact numbers **only if Odai confirms they are real and allowed to be public**.
- Never add: source code, screenshots of the tool or of company systems, internal URLs, ticket text or ids, customer or colleague names, security details, architecture of company systems.
- When unsure, leave it out and ask Odai. Odai should confirm the company is fine with the text before it is pushed.

## Resume

- The published file is `assets/Odai_Ayyad_Resume.pdf`. It is the source of truth for content and section order.
- Resume sources and the pending-changes file (`RESUME_UPDATES.md`) live only in the private Resumes-Hub repo (local folder `Resumes-Hub`, github.com/OdaiAyyad/Resumes-Hub). Apply the pending changes there, then delete the finished items from that file.
- After a new AI resume PDF is exported in Resumes-Hub: copy it here, replace the file under the same name, and make the site match it (headline, skills, experience bullets, numbers).
- Keep editable resume sources and instruction files out of this repo if they contain private details.
