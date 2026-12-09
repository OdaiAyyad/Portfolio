'use strict';
/* Used by both pages. */
const logo = (name) => `<img src="assets/icons/tech/${name}.svg" alt="" draggable="false">`;

/* Theme colours for the canvases (CSS variables cannot colour canvas pixels). Read again whenever the theme changes. */
const NET = {};
function readTheme() {
    const s = getComputedStyle(document.documentElement), v = (n) => s.getPropertyValue(n).trim();
    ['cyan', 'violet', 'sky', 'cyan-rgb', 'violet-rgb', 'net-link', 'net-edge', 'net-hot', 'net-sig', 'net-sigdot', 'glow-core', 'glow-mid', 'glow-edge'].forEach((n) => { NET[n] = v('--' + n); });
    document.dispatchEvent(new Event('themechange'));
}
readTheme();
