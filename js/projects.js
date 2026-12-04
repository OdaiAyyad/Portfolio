'use strict';
/* Projects section, shown as case tabs. Content lives in projects-data.js. */
(() => {
    const { FEATURED, MORE, page, links, tools } = Projects;
    const cover = (p) => `<img class="p-photo" src="${p.photo}" alt="" loading="lazy">`;
    const open = (p, inner, cls) => `<a class="${cls}" href="${page(p)}" aria-label="${p.name}: project details">${inner}</a>`;
    const actions = (p) => `<div class="p-actions"><a class="p-btn main" href="${page(p)}">Project details →</a>${links(p)}</div>`;

    const detail = (p) => `${open(p, cover(p), 'p-cover')}<div><small>${p.kind}</small><h3><a href="${page(p)}">${p.name}</a></h3><dl><dt>What it does</dt><dd>${p.what}</dd><dt>Built with</dt><dd>${tools(p)}</dd><dt>Highlight</dt><dd><b class="p-result">${p.result}</b> ${p.note}</dd></dl>${actions(p)}</div>`;
    const row = (p) => `<article class="p-row">${open(p, cover(p), 'p-thumb')}<div><a href="${page(p)}"><b>${p.name}</b><p>${p.line}</p></a><div class="p-actions small">${links(p)}</div></div></article>`;
    const rest = () => `<details class="p-more"><summary>More projects (${MORE.length})</summary><div class="p-list">${MORE.map(row).join('')}</div></details>`;

    const body = document.querySelector('#projectsBody');
    body.innerHTML = `<div class="p-tabs"><div role="tablist">${FEATURED.map((p, i) => `<button type="button" role="tab" data-tab="${i}" class="${i ? '' : 'on'}">${p.short}</button>`).join('')}</div><article class="p-panel">${detail(FEATURED[0])}</article></div>${rest()}`;
    body.addEventListener('click', (e) => {
        const tab = e.target.closest('[data-tab]');
        if (!tab) return;
        body.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('on', b === tab));
        body.querySelector('.p-panel').innerHTML = detail(FEATURED[tab.dataset.tab]);
    });
})();
