'use strict';
/* Education: degree, then programs, then courses, then learning in progress. Core and course names come from the resume.
   Each `certs` entry is [button text, link]; an empty list shows no button. */
(() => {
    const DEGREE = { title: 'B.Sc. in Artificial Intelligence and Data Science', place: 'Tafila Technical University · Jordan', dates: 'Oct 2020 - Oct 2024' };
    const FILE = (name) => `assets/certificates/${name}.pdf`;
    const PROGRAMS = [
        { title: 'AI/ML Program', place: 'Samsung Innovation Campus · Remote', dates: 'Aug 2025 - Oct 2025', certs: [['Certificate', FILE('samsung-innovation-campus-ai')]] },
        { title: 'Professional Development for Tech Roles', place: 'Correlation One · Remote', dates: 'Oct 2024 - Jan 2025', note: '100+ hours · Top 20% Honors', certs: [['Certificate', FILE('correlation-one-professional-development')]] }
    ];
    const COURSES = [
        { by: 'Unihance', title: 'AI Agents &amp; Transformers' },
        { by: 'Unihance', title: 'Machine &amp; Deep Learning', certs: [['ML Part 1', FILE('unihance-machine-learning-1')], ['ML Part 2', FILE('unihance-machine-learning-2')]] },
        { by: 'Unihance', title: 'LLMs &amp; GPT' },
        { by: 'Unihance', title: 'Statistics &amp; Data Modeling', certs: [['Statistics', FILE('unihance-statistics')], ['Modeling', FILE('unihance-modelling')]] },
        { by: 'IBM · edX', title: 'Python Basics for Data Science', certs: [['Verify', 'https://courses.edx.org/certificates/259f3e05c6454cb0bb258d0568c24201']] },
        { by: 'Qafza', title: 'Power BI', certs: [['Certificate', FILE('qafza-power-bi')]] },
        { by: 'AWS · Udacity', title: 'AWS Machine Learning Foundations 2022', certs: [['Certificate', FILE('udacity-aws-machine-learning-foundations')]] }
    ];
    const PATH = {
        by: 'Unihance learning path · Dec 2024', title: 'Artificial Intelligence, from zero to professional',
        certs: [['Path certificate', FILE('unihance-ai-learning-path')], ['Introduction to AI', FILE('unihance-introduction-to-ai')], ['Python for Data Science 1', FILE('unihance-python-for-data-science-1')], ['Python for Data Science 2', FILE('unihance-python-for-data-science-2')]]
    };
    /* current = the course being studied now; every course before it is finished. */
    const ROADMAP = {
        title: 'Programming Advices roadmap', by: 'Certificate for each finished course', current: 5,
        certs: [['02 · Algorithms L1', FILE('programming-advices-02-algorithms-level-1')], ['03 · C++ L1', FILE('programming-advices-03-cpp-level-1')], ['04 · Algorithms L1 Solutions', FILE('programming-advices-04-algorithms-level-1-solutions')]]
    };

    const ICONS = {
        degree: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 3 9 3 12 0v-5M22 9v6"/>',
        training: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/>'
    };
    const icon = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;
    const certs = (c) => (c.certs ? `<div class="e-certs">${c.certs.map(([label, href]) => `<a class="p-btn" href="${href}" target="_blank" rel="noopener" aria-label="${label}: certificate for ${c.title}">${label} ↗</a>`).join('')}</div>` : '');
    const course = (c, cls = '') => `<article class="${cls}"><small>${c.by}</small><b>${c.title}</b>${certs(c)}</article>`;
    const title = (text) => `<h4 class="e-title">${text}</h4>`;
    const head = (e, kind, name) => `${icon(name)}<small>${kind}</small><h3>${e.title}</h3><p>${e.place}</p>`;
    const dates = (e) => `<span class="x-dates mono">${e.dates}</span>`;
    const program = (e) => `<article class="e-core">${head(e, 'Program', 'training')}${dates(e)}${e.note ? `<b class="e-badge">${e.note}</b>` : ''}${certs(e)}</article>`;

    /* Degree: AI and Data Science feeding a small network that ends at the degree. */
    const network = () => {
        const layers = [[[104, 46], [104, 104]], [[172, 20], [172, 57], [172, 93], [172, 130]], [[234, 20], [234, 57], [234, 93], [234, 130]], [[308, 75]]];
        const edges = layers.slice(1).map((layer, l) => layers[l].map((a) => layer.map((b) => `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" pathLength="1" style="--l:${l}"/>`).join('')).join('')).join('');
        const nodes = layers.slice(0, 3).map((layer, l) => layer.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" style="--l:${l}"/>`).join('')).join('');
        return `<svg class="e-net" viewBox="0 0 340 150" role="img" aria-label="AI and Data Science leading to a B.Sc. in 2024">${edges}${nodes}<circle class="out" cx="308" cy="75" r="26" style="--l:3"/><text x="308" y="79" text-anchor="middle">B.Sc.</text><text x="308" y="118" text-anchor="middle">2024</text><text x="90" y="50" text-anchor="end">AI</text><text x="90" y="102" text-anchor="end">Data</text><text x="90" y="115" text-anchor="end">Science</text></svg>`;
    };
    const degree = () => `<article class="e-core degree anim with-net"><div>${head(DEGREE, 'Degree', 'degree')}${dates(DEGREE)}</div>${network()}</article>`;

    const dot = (i) => (i < ROADMAP.current - 1 ? 'done' : i === ROADMAP.current - 1 ? 'now' : '');
    const roadmap = () => `<div class="e-road"><header><div><b>${ROADMAP.title}</b><span>${ROADMAP.by}</span></div><i>In progress</i></header><div class="e-dots" role="img" aria-label="On course ${ROADMAP.current}">${Array.from({ length: ROADMAP.current }, (_, i) => `<u class="${dot(i)}"></u>`).join('')}</div><p><b>${ROADMAP.current - 1}</b> finished · course <b>${ROADMAP.current}</b> in progress</p>${certs(ROADMAP)}</div>`;

    const body = document.querySelector('#educationBody');
    const seen = new IntersectionObserver((list) => list.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('play'); seen.unobserve(e.target); } }), { threshold: .5 });

    body.innerHTML = `<div class="e-banner">${degree()}${PROGRAMS.map(program).join('')}</div><button type="button" class="x-toggle e-toggle" aria-expanded="false">Courses &amp; certificates (${COURSES.length + 1}) <b>▾</b></button><div class="e-tiles">${COURSES.map((c) => course(c)).join('')}${course(PATH, 'wide')}</div>${title('Learning in progress')}${roadmap()}`;
    body.querySelector('.e-toggle').addEventListener('click', (ev) => { const b = ev.currentTarget; b.setAttribute('aria-expanded', b.nextElementSibling.classList.toggle('open')); });
    body.querySelectorAll('.anim').forEach((el) => seen.observe(el));
})();
