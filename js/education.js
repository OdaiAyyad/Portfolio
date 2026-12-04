'use strict';
/* Education: degree, then programs, then courses, then learning in progress. Core and course names come from the resume.
   Set `cert` to a link to show a Certificate button on that course. */
(() => {
    const DEGREE = { title: 'B.Sc. in Artificial Intelligence and Data Science', place: 'Tafila Technical University · Jordan', dates: 'Oct 2020 - Oct 2024' };
    const PROGRAMS = [
        { title: 'AI/ML Program', place: 'Samsung Innovation Campus · Remote', dates: 'Aug 2025 - Oct 2025' },
        { title: 'Professional Development for Tech Roles', place: 'Correlation One · Remote', dates: 'Oct 2024 - Jan 2025', note: '100+ hours · Top 20% Honors' }
    ];
    const COURSES = [
        ['Unihance', 'AI Agents &amp; Transformers'], ['Unihance', 'Machine &amp; Deep Learning'], ['Unihance', 'LLMs &amp; GPT'], ['Unihance', 'Statistics &amp; Data Modeling'],
        ['edX', 'Python for Data Science'], ['Qafza', 'Power BI']
    ].map(([by, title]) => ({ by, title, cert: null }));
    /* current = the course being studied now; every course before it is finished. */
    const ROADMAP = { title: 'Programming Advices roadmap', by: 'Certificate for each finished course', current: 5, total: 25 };

    const ICONS = {
        degree: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 3 9 3 12 0v-5M22 9v6"/>',
        training: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/>'
    };
    const icon = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;
    const cert = (c) => (c.cert ? `<a class="p-btn" href="${c.cert}" target="_blank" rel="noopener">Certificate ↗</a>` : '');
    const title = (text) => `<h4 class="e-title">${text}</h4>`;
    const head = (e, kind, name) => `${icon(name)}<small>${kind}</small><h3>${e.title}</h3><p>${e.place}</p>`;
    const dates = (e) => `<span class="x-dates mono">${e.dates}</span>`;
    const program = (e) => `<article class="e-core">${head(e, 'Program', 'training')}${dates(e)}${e.note ? `<b class="e-badge">${e.note}</b>` : ''}</article>`;

    /* Degree: AI and Data Science feeding a small network that ends at the degree. */
    const network = () => {
        const layers = [[[104, 46], [104, 104]], [[172, 20], [172, 57], [172, 93], [172, 130]], [[234, 20], [234, 57], [234, 93], [234, 130]], [[308, 75]]];
        const edges = layers.slice(1).map((layer, l) => layers[l].map((a) => layer.map((b) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" pathLength="1" style="--l:${l}"/>`).join('')).join('')).join('');
        const nodes = layers.slice(0, 3).map((layer, l) => layer.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" style="--l:${l}"/>`).join('')).join('');
        return `<svg class="e-net" viewBox="0 0 340 150" role="img" aria-label="AI and Data Science leading to a B.Sc. in 2024">${edges}${nodes}<circle class="out" cx="308" cy="75" r="26" style="--l:3"/><text x="308" y="79" text-anchor="middle">B.Sc.</text><text x="308" y="118" text-anchor="middle">2024</text><text x="90" y="50" text-anchor="end">AI</text><text x="90" y="102" text-anchor="end">Data</text><text x="90" y="115" text-anchor="end">Science</text></svg>`;
    };
    const degree = () => `<article class="e-core degree anim with-net"><div>${head(DEGREE, 'Degree', 'degree')}${dates(DEGREE)}</div>${network()}</article>`;

    const dot = (i) => (i < ROADMAP.current - 1 ? 'done' : i === ROADMAP.current - 1 ? 'now' : '');
    const roadmap = () => `<div class="e-road"><header><div><b>${ROADMAP.title}</b><span>${ROADMAP.by}</span></div><i>In progress</i></header><div class="e-dots" role="img" aria-label="On course ${ROADMAP.current} of more than ${ROADMAP.total}">${Array.from({ length: ROADMAP.total }, (_, i) => `<u class="${dot(i)}"></u>`).join('')}</div><p><b>${ROADMAP.current - 1}</b> finished · course <b>${ROADMAP.current}</b> in progress · ${ROADMAP.total}+ in the roadmap</p></div>`;

    const body = document.querySelector('#educationBody');
    const seen = new IntersectionObserver((list) => list.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('play'); seen.unobserve(e.target); } }), { threshold: .5 });

    body.innerHTML = `<div class="e-banner">${degree()}${PROGRAMS.map(program).join('')}</div>${title(`Courses &amp; certificates <span>${COURSES.length}</span>`)}<div class="e-tiles">${COURSES.map((c) => `<article><small>${c.by}</small><b>${c.title}</b>${cert(c)}</article>`).join('')}</div>${title('Learning in progress')}${roadmap()}`;
    body.querySelectorAll('.anim').forEach((el) => seen.observe(el));
})();
