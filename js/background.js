'use strict';
/* Background below the hero: drifting neural network, about 30 frames a second, fewer neurons on phones.
   Uses `field`, `phone` and `NET` from shared.js. */
const fx = field.getContext('2d');
let drifters = [];
function sizeField() {
    field.width = innerWidth;
    field.height = innerHeight;
    drifters = Array.from({ length: phone.matches ? 22 : 55 }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, vx: (Math.random() - .5) * 18, vy: (Math.random() - .5) * 18 }));
    drawField(0);
}
function drawField(dt) {
    fx.clearRect(0, 0, field.width, field.height);
    fx.fillStyle = NET.sky;
    fx.strokeStyle = NET['net-link'];
    drifters.forEach((a, i) => {
        a.x = (a.x + a.vx * dt + field.width) % field.width;
        a.y = (a.y + a.vy * dt + field.height) % field.height;
        fx.globalAlpha = .7;
        fx.fillRect(a.x, a.y, 2, 2);
        for (let j = i + 1; j < drifters.length; j++) {
            const b = drifters[j], d = Math.hypot(a.x - b.x, a.y - b.y);
            if (d < 130) { fx.globalAlpha = (1 - d / 130) * .5; fx.beginPath(); fx.moveTo(a.x, a.y); fx.lineTo(b.x, b.y); fx.stroke(); }
        }
    });
}
