'use strict';
/* Floating dock: the navigation on computer screens. A section's name shows on hover. */
(() => {
    /* one line icon for Home, then one for each entry in SECTIONS, in the same order */
    const ICONS = [
        'M3 11 12 4l9 7M6 10v10h12V10',
        'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20c1-4 4.5-5 8-5s7 1 8 5',
        'M13 2 4 14h7l-1 8 9-12h-7z',
        'M12 3 3 8l9 5 9-5zM3 13l9 5 9-5',
        'M4 8h16v12H4zM9 8V5h6v3M4 13h16',
        'M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5M22 9v6',
        'M12 20S4 15 4 9.5C4 6 8.5 4 12 8c3.5-4 8-2 8 1.5C20 15 12 20 12 20z',
        'M3 6h18v12H3zM3 7l9 7 9-7'
    ];
    $('.dock').innerHTML = ['Home', ...SECTIONS].map((n, i) => `<a href="#${slug(n)}" aria-label="${n}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[i]}"/></svg><span aria-hidden="true">${n}</span></a>`).join('');
})();
