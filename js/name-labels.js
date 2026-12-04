'use strict';
/* Labels that fly out around the name: hover with a mouse, tap on a phone. */
(() => {
    /* [text, x %, y %] around the name */
    const LABELS = [['AI', 12, 4], ['RAG', 78, 2], ['QA', 96, 50], ['Computer Vision', 28, 98], ['Automation', 80, 96]];
    const box = document.querySelector('.name');
    box.insertAdjacentHTML('beforeend', `<div class="name-fx" aria-hidden="true">${LABELS.map(([text, x, y]) => `<span style="left:${x}%;top:${y}%;--x:${50 - x};--y:${50 - y}">${text}</span>`).join('')}</div>`);
    box.addEventListener('click', () => box.classList.toggle('active'));
    box.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') box.classList.remove('active'); });
    addEventListener('scroll', () => box.classList.remove('active'), { passive: true });
})();
