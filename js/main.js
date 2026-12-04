'use strict';
addEventListener('resize', () => { resize(); if (innerWidth !== field.width) sizeField(); onScroll(); });
phone.addEventListener('change', () => { build(); sizeField(); });
onScroll();
build();
resize();
sizeField();
playIntro();
requestAnimationFrame(loop);
