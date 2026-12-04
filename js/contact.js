'use strict';
/* Contact section: small cards. Email and phone have a Copy button; LinkedIn and GitHub an Open button. */
(() => {
    const ICONS = {
        mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/>',
        phone: '<path d="M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
        linkedin: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 11v6M8 7.5v.01M12 17v-6M12 13.5c0-3.5 5-3.5 5 0V17"/>',
        github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.4 6.4-1.5 6.4-7A5.4 5.4 0 0 0 20 4.8 5 5 0 0 0 19.9 1S18.7.6 16 2.5a13.4 13.4 0 0 0-7 0C6.3.6 5.1 1 5.1 1A5 5 0 0 0 5 4.8a5.4 5.4 0 0 0-1.5 3.8c0 5.4 3.3 6.6 6.4 7A3.4 3.4 0 0 0 9 18.1V22"/>'
    };
    const icon = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;
    const card = (id, name, text, action) => `<article class="c-card">${icon(id)}<div><b>${name}</b><small>${text}</small></div>${action}</article>`;
    const copy = (id, name, text, value) => card(id, name, text, `<button type="button" class="p-btn main" data-copy="${value}">Copy</button>`);
    const link = (id, name, text, href) => card(id, name, text, `<a class="p-btn main" href="${href}" target="_blank" rel="noopener">Open ↗</a>`);

    const body = document.querySelector('#contactBody');
    body.innerHTML = `<div class="c-cards">${[
        copy('mail', 'Email', 'odai.ayyad.work@gmail.com', 'odai.ayyad.work@gmail.com'),
        copy('phone', 'Phone', '+962 782 923 077', '+962782923077'),
        link('linkedin', 'LinkedIn', 'linkedin.com/in/odai-ayyad', 'https://linkedin.com/in/odai-ayyad'),
        link('github', 'GitHub', 'github.com/OdaiAyyad', 'https://github.com/OdaiAyyad')
    ].join('')}</div><footer class="c-foot">Odai Ayyad · Amman, Jordan</footer>`;

    body.addEventListener('click', (e) => {
        const button = e.target.closest('[data-copy]');
        if (!button) return;
        const done = () => { button.textContent = 'Copied ✓'; setTimeout(() => { button.textContent = 'Copy'; }, 1500); };
        Promise.resolve(navigator.clipboard?.writeText(button.dataset.copy) ?? Promise.reject()).then(done, () => prompt('Copy this:', button.dataset.copy));
    });
})();
