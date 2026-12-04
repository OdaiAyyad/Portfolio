'use strict';
/* Hero text: the slogan is typed once on opening, and the email icon copies the address. */
(() => {
    const pitch = document.querySelector('.pitch');
    const text = pitch.textContent;
    if (!still) {
        pitch.setAttribute('aria-label', text);
        pitch.innerHTML = '<span aria-hidden="true"></span><span class="rest" aria-hidden="true"></span>';
        const [typed, rest] = pitch.children;
        /* the untyped part stays in place but hidden, so nothing below moves while typing */
        const show = (n) => { typed.textContent = text.slice(0, n); rest.textContent = text.slice(n); };
        show(0);
        setTimeout(() => {
            let n = 0;
            pitch.classList.add('typing');
            const timer = setInterval(() => {
                show(++n);
                if (n < text.length) return;
                clearInterval(timer);
                setTimeout(() => pitch.classList.remove('typing'), 1800);
            }, 40);
        }, INTRO - 300);
    }

    const mail = document.querySelector('[data-email]');
    mail.addEventListener('click', () => {
        const done = () => { mail.classList.add('done'); setTimeout(() => mail.classList.remove('done'), 1600); };
        Promise.resolve(navigator.clipboard?.writeText(mail.dataset.email) ?? Promise.reject()).then(done, () => prompt('Copy this:', mail.dataset.email));
    });
})();
