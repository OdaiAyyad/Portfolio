'use strict';
/* Experience section: open timeline. Facts from the resume (resume order) and the live site. */
(() => {
    /* skills: [group, [[icon, name]]]. A null icon gives a text-only chip. */
    const ROLES = [
        {
            role: 'Quality Assurance Officer', place: 'JO Academy · Jordan', dates: 'Jan 2026 - Present', mark: 'manual',
            stats: [['430+', 'bugs reported'], ['700+', 'work items tested'], ['2M+', 'students on the platform']],
            points: ['Reported 430+ bugs and tested 700+ work items in Jira across the web application, admin platform and backend APIs of an ed-tech platform serving 2M+ students, with reproduction steps, expected and actual results, and evidence.', 'Validate REST APIs in Postman, covering responses, edge cases, permissions, error handling and status codes.', 'Run manual, regression and exploratory testing on web and admin features, and retest fixes returned by developers.', 'Use Claude Code and custom automation to speed up test design, execution evidence and bug drafting.'],
            skills: [
                ['Testing', [['manual', 'Manual testing'], ['regression', 'Regression testing'], ['exploratory', 'Exploratory testing'], ['apitest', 'API testing']]],
                ['API &amp; tracking', [['postman', 'Postman'], ['restapi', 'REST APIs'], ['jira', 'Jira']]],
                ['AI &amp; automation', [['claude', 'Claude Code'], ['playwright', 'Playwright'], ['jest', 'Jest'], ['docker', 'Docker']]]
            ]
        },
        {
            role: 'AI Intern', place: 'Unihance · Jordan', dates: 'Nov 2024 - Jun 2025', mark: 'ml',
            stats: [['Top 7', 'of 125 interns on technical performance']],
            points: ['Trained regression, classification and clustering models, plus ANNs, CNNs and RNNs, with Pandas, NumPy and Scikit-learn.', 'Built LLM prototypes and agentic workflows using Transformers, RAG, prompt engineering, LangChain, LangGraph and the OpenAI API.', 'Ranked top 7 of 125 interns on technical performance with a YOLOv11 driver-monitoring and traffic-sign project.'],
            skills: [
                ['Data', [['python', 'Python'], ['pandas', 'Pandas'], ['numpy', 'NumPy'], ['scikitlearn', 'Scikit-learn']]],
                ['Models', [[null, 'Regression'], [null, 'Classification'], [null, 'Clustering'], [null, 'ANN'], [null, 'CNN'], [null, 'RNN']]],
                ['LLMs &amp; agents', [['huggingface', 'Transformers'], ['rag', 'RAG'], ['prompt', 'Prompt engineering'], ['langchain', 'LangChain'], ['langgraph', 'LangGraph'], ['openai', 'OpenAI API']]]
            ]
        },
        {
            role: 'Data Annotator', place: 'Alignerr (Labelbox) · Remote', dates: 'Jan 2025 - Oct 2025', mark: 'annotation',
            stats: [],
            points: ['Annotated real-time video streams, such as product and nutrition-facts identification, and segmented voice transcripts with millisecond-level timestamps for model training data.', 'Compared and rated LLM responses against structured rubrics for quality, relevance and instruction adherence.'],
            skills: [
                ['Annotation', [['annotation', 'Video annotation'], ['tts', 'Voice transcript segmentation'], ['dataquality', 'Data quality']]],
                ['Evaluation', [['evaluation', 'LLM response evaluation'], [null, 'Rubric-based rating']]]
            ]
        },
        {
            role: 'Digital Fabrication Intern', place: 'The Makerspace, Crown Prince Foundation · Jordan', dates: 'Mar 2025 - Nov 2025', mark: 'printing3d',
            stats: [['20+', '2D and 3D designs']],
            points: ['Designed and modeled 20+ complex 2D and 3D projects using Fusion 360.', 'Operated laser cutters, vinyl cutters, CNC machines and 3D printers.', 'Applied digital fabrication techniques for rapid prototyping and manufacturing.'],
            skills: [
                ['Design', [['fusion360', 'Fusion 360'], [null, '3D modeling'], [null, 'Rapid prototyping']]],
                ['Machines', [['printing3d', '3D printing'], ['laser', 'Laser cutting'], ['cnc', 'CNC'], [null, 'Vinyl cutting']]]
            ]
        }
    ];

    const stats = (r) => (r.stats.length ? `<ul class="x-stats">${r.stats.map(([n, t]) => `<li><b>${n}</b>${t}</li>`).join('')}</ul>` : '');
    const points = (r) => `<ul class="x-points">${r.points.map((p) => `<li>${p}</li>`).join('')}</ul>`;
    const chip = ([id, name]) => `<li>${id ? logo(id) : ''}${name}</li>`;
    const skills = (r) => `<button type="button" class="x-toggle" aria-expanded="false">Skills used (${r.skills.reduce((n, [, list]) => n + list.length, 0)}) <b>▾</b></button><div class="x-skills">${r.skills.map(([group, list]) => `<div><span>${group}</span><ul class="p-tools">${list.map(chip).join('')}</ul></div>`).join('')}</div>`;
    const role = (r) => `<article><i class="x-mark">${logo(r.mark)}</i><header><h3>${r.role}</h3><span class="x-dates mono">${r.dates}</span></header><p class="x-place">${r.place}</p>${stats(r)}${points(r)}${skills(r)}</article>`;

    document.querySelector('#experienceBody').innerHTML = `<div class="x-trail">${ROLES.map(role).join('')}</div>`;
    /* each role's skills sit behind a button */
    document.querySelector('#experienceBody').addEventListener('click', (ev) => {
        const b = ev.target.closest('.x-toggle');
        if (b) b.setAttribute('aria-expanded', b.nextElementSibling.classList.toggle('open'));
    });
})();
