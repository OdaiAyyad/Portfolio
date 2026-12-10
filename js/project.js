'use strict';
/* One page for every project: project.html?p=<id>. */

(() => {
    const { ALL, page, links, tools } = Projects;
    const id = new URLSearchParams(location.search).get('p');
    const at = Math.max(0, ALL.findIndex((p) => p.id === id));
    const p = ALL[at];
    const next = ALL[(at + 1) % ALL.length];

    const metrics = () => `<section><h2>Results</h2><div class="d-bars">${p.metrics.map(([name, value]) => `<div><span>${name}</span><i><b style="width:${value}%"></b></i><strong>${value}%</strong></div>`).join('')}</div><ul class="d-facts">${p.facts.map(([value, label]) => `<li><b>${value}</b>${label}</li>`).join('')}</ul></section>`;

    const showcase = () => `<section><h2>${p.showcase.title || 'Demo'}</h2><figure class="d-fig${p.showcase.wide ? ' wide' : ''}"><img src="${p.showcase.src}" alt="${p.showcase.alt}" loading="lazy"><figcaption>${p.showcase.caption}</figcaption></figure></section>`;
    const how = () => `<section><h2>How it works</h2><ol class="d-steps">${p.how.map(([title, text]) => `<li><b>${title}</b>${text}</li>`).join('')}</ol></section>`;
    const figures = () => `<section><h2>Evidence</h2><div class="d-figs">${p.figures.map(([src, caption]) => `<figure class="d-fig"><img src="${src}" alt="${caption}" loading="lazy"><figcaption>${caption}</figcaption></figure>`).join('')}</div></section>`;
    const limits = () => `<section><h2>Honest limits</h2><ul class="d-limits">${p.limits.map((text) => `<li>${text}</li>`).join('')}</ul></section>`;

    document.title = `${p.name} · Odai Ayyad`;
    document.querySelector('#detail').innerHTML = `
        <p class="kicker">${p.kind}</p>
        <h1>${p.name}</h1>
        <div class="p-actions">${links(p)}</div>
        <img class="d-cover" src="${p.photo}" alt="">
        <section><h2>Overview</h2><p>${p.what}</p></section>
        <section><h2>Built with</h2>${tools(p)}</section>
        ${p.metrics ? metrics() : ''}
        ${p.showcase ? showcase() : ''}
        ${p.how ? how() : ''}
        ${p.figures ? figures() : ''}
        ${p.limits ? limits() : ''}
        <a class="d-next" href="${page(next)}"><span>Next project</span><b>${next.name} →</b></a>`;
})();
