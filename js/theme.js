'use strict';
/* Light / dark theme. Loaded in <head> so the page never flashes the wrong colours.
   Default is Auto (follows the device). The button top right saves the visitor's own choice; switching back to the device's theme clears it, so the site is Auto again. */
(() => {
    const KEY = 'oa-theme', root = document.documentElement, media = matchMedia('(prefers-color-scheme: light)');
    const saved = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
    const current = () => { const s = saved(); return s === 'light' || s === 'dark' ? s : (media.matches ? 'light' : 'dark'); };
    const SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/></svg>';
    const MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>';

    function apply(fade) {
        const mode = current();
        if (fade) { root.classList.add('fading'); setTimeout(() => root.classList.remove('fading'), 400); }
        root.dataset.theme = mode;
        const btn = document.querySelector('.theme-switch');
        if (btn) {
            btn.innerHTML = mode === 'dark' ? SUN : MOON;
            btn.setAttribute('aria-label', mode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
        }
        const bg = getComputedStyle(root).getPropertyValue('--bg').trim();
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', bg);
        if (typeof readTheme === 'function') readTheme();   /* canvases read the new colours */
    }

    apply(false);
    media.addEventListener('change', () => { if (!saved()) apply(true); });
    document.addEventListener('DOMContentLoaded', () => {
        document.body.insertAdjacentHTML('beforeend', '<button type="button" class="theme-switch"></button>');
        apply(false);
        document.querySelector('.theme-switch').addEventListener('click', () => {
            try { const next = current() === 'dark' ? 'light' : 'dark', device = media.matches ? 'light' : 'dark';
                if (next === device) localStorage.removeItem(KEY); else localStorage.setItem(KEY, next); } catch { /* private mode: still switches */ }
            apply(true);
        });
    });
})();
