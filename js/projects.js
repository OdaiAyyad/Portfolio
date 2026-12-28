'use strict';
/* Projects section, shown as case tabs. Content lives in projects-data.js. */
(() => {
    const { FEATURED, MORE, page, links, tools } = Projects;
    /* real demo picture of each project; tall frames and diagrams are shown whole */
    const cover = (p) => `<img class="p-photo${p.fit ? ' fit' : ''}" src="${p.showcase.src}" alt="${p.showcase.alt}" loading="lazy">`;
    const open = (p) => `<a class="p-cover" href="${page(p)}" aria-label="${p.name}: project details">${cover(p)}</a>`;
    const actions = (p) => `<div class="p-actions"><a class="p-btn main" href="${page(p)}">Project details →</a>${links(p)}</div>`;

    /* numbers where they are published, otherwise the steps */
    const nums = (p) => (p.big ? `<ul class="p-nums">${p.big.map(([value, label]) => `<li><b>${value}</b>${label}</li>`).join('')}</ul>` : `<ol class="p-flow">${p.how.map(([step]) => `<li>${step}</li>`).join('')}</ol>`);
    const detail = (p) => `${open(p)}<div><small>${p.kind}</small><h3><a href="${page(p)}">${p.name}</a></h3><p class="p-line">${p.line}</p>${nums(p)}${tools(p)}${actions(p)}</div>`;
    const card = (p) => `<article class="p-card">${open(p)}<div><h3><a href="${page(p)}">${p.name}</a></h3><p>${p.line}</p><p class="p-num"><b>${p.facts[0][0]}</b>${p.facts[0][1]}</p><div class="p-actions small">${links(p)}</div></div></article>`;
    const rest = () => `<div class="p-grid">${MORE.map(card).join('')}</div>`;

    const body = document.querySelector('#projectsBody');
    body.innerHTML = `<div class="p-tabs"><div role="tablist">${FEATURED.map((p, i) => `<button type="button" role="tab" data-tab="${i}" class="${i ? '' : 'on'}">${p.short}</button>`).join('')}</div><article class="p-panel">${detail(FEATURED[0])}</article></div>${rest()}`;
    body.addEventListener('click', (e) => {
        const tab = e.target.closest('[data-tab]');
        if (!tab) return;
        body.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('on', b === tab));
        body.querySelector('.p-panel').innerHTML = detail(FEATURED[tab.dataset.tab]);
    });
})();
