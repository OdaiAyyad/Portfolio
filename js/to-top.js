'use strict';
/* Back-to-top button, bottom right: outlined normally, filled on hover or press. */
(() => {
    document.body.insertAdjacentHTML('beforeend', '<button type="button" class="to-top" aria-label="Back to top">↑</button>');
    const button = document.querySelector('.to-top');
    const update = () => button.classList.toggle('visible', scrollY > innerHeight * .6);
    button.addEventListener('click', () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
    addEventListener('scroll', update, { passive: true });
    update();
})();
