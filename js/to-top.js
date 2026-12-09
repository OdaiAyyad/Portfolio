'use strict';
/* Back-to-top button, bottom right: outlined normally, filled on hover or press. On phones it only shows while scrolling up. */
(() => {
    document.body.insertAdjacentHTML('beforeend', '<button type="button" class="to-top" aria-label="Back to top">↑</button>');
    const button = document.querySelector('.to-top');
    let last = scrollY;
    const update = () => {
        button.classList.toggle('visible', scrollY > innerHeight * .6);
        if (Math.abs(scrollY - last) > 2) button.classList.toggle('hide-down', scrollY > last);   /* phones: hidden while reading downwards */
        last = scrollY;
    };
    button.addEventListener('click', () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
    addEventListener('scroll', update, { passive: true });
    update();
})();
