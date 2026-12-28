'use strict';
/* Projects section, shown as a playlist: pick on the left, watch on the right. Content lives in projects-data.js. */
(() => {
    const { ALL, page, links, tools } = Projects;

    /* `inViewer` projects show their demo or diagram here; the rest show their photo until a moving demo is recorded */
    const media = (p) => `<a class="p-media" href="${page(p)}" aria-label="${p.name}: project details"><img class="p-photo${p.fit ? ' fit' : ''}" src="${p.inViewer ? p.showcase.src : p.photo}" alt="${p.inViewer ? p.showcase.alt : ''}"></a>`;
    /* numbers where they are published, otherwise the steps */
    const nums = (p) => {
        const list = p.big || (p.facts && p.facts.slice(0, 3));
        return list ? `<ul class="p-nums">${list.map(([value, label]) => `<li><b>${value}</b>${label}</li>`).join('')}</ul>` : `<ol class="p-flow">${p.how.map(([step]) => `<li>${step}</li>`).join('')}</ol>`;
    };
    const stage = (p) => `${media(p)}<div class="p-info"><small>${p.kind}</small><h3><a href="${page(p)}">${p.name}</a></h3><p class="p-line">${p.line}</p>${nums(p)}${tools(p)}<div class="p-actions"><a class="p-btn main" href="${page(p)}">Project details →</a>${links(p)}</div></div>`;
    const item = (p, i) => `<button type="button" data-project="${i}" aria-pressed="${!i}"><img src="${p.photo}" alt="" loading="lazy"><span><b>${p.short || p.name}</b>${p.kind}</span></button>`;

    const body = document.querySelector('#projectsBody');
    body.innerHTML = `<div class="p-play"><div class="p-list">${ALL.map(item).join('')}</div><article class="p-stage"></article></div>`;
    const view = body.querySelector('.p-stage');
    const show = (p) => { view.innerHTML = stage(p); };
    show(ALL[0]);
    body.addEventListener('click', (e) => {
        const b = e.target.closest('[data-project]');
        if (!b) return;
        body.querySelectorAll('[data-project]').forEach((el) => el.setAttribute('aria-pressed', el === b));
        show(ALL[b.dataset.project]);
    });
})();
