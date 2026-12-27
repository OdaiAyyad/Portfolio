'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const TAU = Math.PI * 2;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t) => 1 - Math.pow(1 - t, 3);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const phone = matchMedia('(max-width: 900px)');
const INTRO = 1600;

const SECTIONS = ['About', 'Skills', 'Projects', 'Experience', 'Education', 'Volunteering', 'Contact'];

/* Real tools from the resume, most AI-related first (phones show the first 16). */
const BLUE = 'var(--cyan)', PURPLE = 'var(--violet)', SKY = 'var(--sky)', PINK = 'var(--pink)';
const TOOLS = [
    ['python', 'Python', SKY], ['openai', 'OpenAI API', BLUE], ['langchain', 'LangChain', BLUE], ['langgraph', 'LangGraph', BLUE],
    ['claude', 'Claude Code', BLUE], ['tensorflow', 'TensorFlow', PURPLE], ['opencv', 'OpenCV', PURPLE], ['ultralytics', 'YOLOv11', PURPLE],
    ['huggingface', 'Transformers', BLUE], ['scikitlearn', 'Scikit-learn', PURPLE], ['docker', 'Docker', SKY], ['fastapi', 'FastAPI', SKY],
    ['postman', 'Postman', PINK], ['playwright', 'Playwright', PINK], ['n8n', 'n8n', PINK], ['github', 'GitHub', SKY],
    ['keras', 'Keras', PURPLE], ['jira', 'Jira', PINK], ['jest', 'Jest', PINK], ['git', 'Git', SKY],
    ['cplusplus', 'C++', SKY]
];

/* Agreed for the hero: an agent picks tools, calm rotation. */
const SPEED = .22;

/* ---------- navigation ---------- */
const slug = (s) => s.toLowerCase();
$('.links').innerHTML = SECTIONS.map((n) => `<a href="#${slug(n)}">${n}</a>`).join('');

const bar = $('.top');
const burger = $('.burger');
const setMenu = (open) => { bar.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.addEventListener('click', () => setMenu(!bar.classList.contains('open')));
$('.links').addEventListener('click', () => setMenu(false));

const field = $('#field');
function onScroll() {
    let current = 'home';
    for (const s of $$('main > section')) if (s.getBoundingClientRect().top <= innerHeight * .2) current = s.id;
    /* the last sections cannot reach the top: at the page end, keep the one that was clicked */
    if (scrollY >= document.documentElement.scrollHeight - innerHeight - 2) {
        const picked = $$('main > section').find((s) => `#${s.id}` === location.hash && s.getBoundingClientRect().top >= 0);
        current = picked ? picked.id : 'contact';
    }
    for (const a of $$('.links a, .dock a')) a.classList.toggle('on', a.hash === `#${current}`);
    const p = clamp(scrollY / (document.documentElement.scrollHeight - innerHeight || 1));
    $('.signal').style.width = `${p * 100}%`;
    $('.signal').style.opacity = p > .005 ? 1 : 0;
    const shown = clamp(scrollY / innerHeight - .3);
    field.style.opacity = shown * .5;
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('hashchange', onScroll);

/* ---------- about: the resume summary, word for word ---------- */
const SUMMARY = 'AI and Data Science graduate with hands-on project experience in LLM applications, AI agents, machine learning, and computer vision. Built agent workflows and AI-assisted tools with Python, LangChain, LangGraph, and LLM APIs, and trained a YOLOv11 detection model. Currently a Quality Assurance Officer, applying software testing and REST API validation to AI-assisted QA automation.';
/* [term, is it a QA term] */
const TERMS = [
    ['LLM applications'], ['AI agents'], ['machine learning'], ['computer vision'],
    ['LangChain, LangGraph, and LLM APIs'], ['YOLOv11 detection model'],
    ['software testing and REST API validation', true], ['AI-assisted QA automation', true]
];
const marked = TERMS.reduce((text, [term, qa]) => text.replace(term, `<span${qa ? ' class="qa"' : ''}>${term}</span>`), SUMMARY);
$('#aboutBody').innerHTML = `<p class="summary">${marked}</p><div class="key"><span>AI &amp; ML</span><span class="qa">Quality assurance</span></div>`;

/* ---------- sphere ---------- */
const orb = $('.orb');
const canvas = $('#sphere');
const ctx = canvas.getContext('2d');
const tip = $('#tip');
const readout = $('#readout');
let size = 0, nodes = [], edges = [], signals = [], tools = [];
let yaw = 0, pitch = 0, spin = 0, cursor = 0, drag = null, hovered = null;
let introStart = 0, visible = true, picked = null, nextPick = 0;

const fibonacci = (count, i) => {
    const y = 1 - ((i + .5) / count) * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996;
    return [Math.cos(a) * r, y, Math.sin(a) * r];
};
const distance = (a, b) => Math.hypot(a.v[0] - b.v[0], a.v[1] - b.v[1], a.v[2] - b.v[2]);

function build() {
    const small = phone.matches, count = small ? 80 : 110, reach = small ? .5 : .42;
    nodes = Array.from({ length: count }, (_, i) => ({ v: fibonacci(count, i), violet: i % 3 === 0, flashAt: 0, from: [0, 0], links: [] }));
    edges = [];
    nodes.forEach((a, i) => nodes.forEach((b, j) => {
        if (j > i && distance(a, b) < reach) { edges.push([i, j]); a.links.push(j); b.links.push(i); }
    }));
    signals = Array.from({ length: small ? 14 : 26 }, () => newSignal(Math.floor(Math.random() * count)));

    /* Each tool sits on its own neuron, spread evenly over the surface. */
    const list = TOOLS.slice(0, small ? 16 : TOOLS.length);
    const taken = new Set();
    $('#tools').innerHTML = list.map(([id, name]) => `<span class="tool" title="${name}">${logo(id)}</span>`).join('');
    tools = $$('.tool').map((el, i) => {
        const at = { v: fibonacci(list.length, (i * 7) % list.length) };
        let node = 0, best = Infinity;
        nodes.forEach((n, j) => { const d = distance(n, at); if (d < best && !taken.has(j)) { best = d; node = j; } });
        taken.add(node);
        el.style.setProperty('--c', list[i][2]);
        return { el, node, name: list[i][1], w: el.offsetWidth, h: el.offsetHeight };
    });
    tools.forEach((t) => { t.w = t.el.offsetWidth; t.h = t.el.offsetHeight; });
    picked = hovered = null;
}

function newSignal(from) {
    const links = nodes[from].links;
    return { from, to: links[Math.floor(Math.random() * links.length)], t: Math.random(), speed: .8 + Math.random() };
}

function resize() {
    size = canvas.clientWidth;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = canvas.height = Math.round(size * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

/* Flat projection like H7: the outline stays a clean circle and tools stay on its surface. */
function project([x, y, z]) {
    const R = size * .43;
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cx = Math.cos(pitch), sx = Math.sin(pitch);
    const px = x * cy - z * sy, pz = x * sy + z * cy;
    const py = y * cx - pz * sx, depth = pz * cx + y * sx;
    return { x: size / 2 + px * R, y: size / 2 + py * R, z: depth };
}

/* A ripple that spreads from one neuron through its connections. */
function pulse(start, maxSteps = Infinity) {
    const steps = new Map([[start, 0]]), queue = [start];
    for (let i = 0; i < queue.length; i++) {
        if (steps.get(queue[i]) >= maxSteps) continue;
        for (const n of nodes[queue[i]].links) {
            if (!steps.has(n)) { steps.set(n, steps.get(queue[i]) + 1); queue.push(n); }
        }
    }
    const now = performance.now();
    steps.forEach((s, n) => { nodes[n].flashAt = now + s * 70; });
}

function pick(tool, now, hold, steps) {
    picked = { tool, until: now + hold };
    pulse(tool.node, steps);
}

function playIntro() {
    introStart = performance.now();
    nextPick = introStart + INTRO + 700;
    picked = null;
    nodes.forEach((n) => { n.flashAt = 0; n.from = [(Math.random() - .5) * 1.1, (Math.random() - .5) * 1.1]; });
    formName();
}

const makeSprite = () => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, `rgba(${NET['glow-core']},1)`);
    r.addColorStop(.2, `rgba(${NET['glow-mid']},.8)`);
    r.addColorStop(1, `rgba(${NET['glow-edge']},0)`);
    g.fillStyle = r;
    g.fillRect(0, 0, 64, 64);
    return c;
};
let sprite = makeSprite();
document.addEventListener('themechange', () => { sprite = makeSprite(); });

function render(now, dt) {
    if (!size) return;
    const p = still ? 1 : clamp((now - introStart) / INTRO);
    const m = ease(clamp(p / .9));
    if (!drag && !still) {
        const slow = hovered ? .15 : 1;
        yaw += (SPEED + cursor * .32) * slow * dt + spin * dt;
        spin *= .94;
    }
    const k = size / 480;

    /* Denoise: neurons start scattered and settle onto the sphere. */
    const shown = nodes.map((n) => {
        const q = project(n.v);
        if (m < 1) {
            q.x = (size / 2 + n.from[0] * size) * (1 - m) + q.x * m;
            q.y = (size / 2 + n.from[1] * size) * (1 - m) + q.y * m;
        }
        const since = now - (n.flashAt || Infinity);
        q.flash = since > 0 && since < 700 ? 1 - since / 700 : 0;
        return q;
    });
    const wired = clamp((p - .5) / .5);

    ctx.clearRect(0, 0, size, size);
    ctx.lineWidth = 1;
    for (const [i, j] of edges) {
        const a = shown[i], b = shown[j], z = (a.z + b.z) / 2, hot = Math.max(a.flash, b.flash);
        ctx.strokeStyle = hot ? `rgba(${NET['net-hot']},${hot * .85})` : `rgba(${NET['net-edge']},${(.08 + (z + 1) * .16) * wired})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
    }

    /* Signals: neurons talking to each other. */
    if (wired > .5 && !still) {
        signals.forEach((s, i) => {
            s.t += s.speed * dt * 1.4;
            if (s.t >= 1) { signals[i] = { ...newSignal(s.to), t: 0 }; return; }
            const a = shown[s.from], b = shown[s.to], depth = (a.z + b.z + 2) / 4;
            const x = a.x + (b.x - a.x) * s.t, y = a.y + (b.y - a.y) * s.t, tail = Math.max(0, s.t - .35);
            ctx.strokeStyle = `rgba(${NET['net-sig']},${.2 + depth * .6})`;
            ctx.beginPath();
            ctx.moveTo(a.x + (b.x - a.x) * tail, a.y + (b.y - a.y) * tail);
            ctx.lineTo(x, y);
            ctx.stroke();
            ctx.fillStyle = `rgba(${NET['net-sigdot']},${.35 + depth * .65})`;
            ctx.fillRect(x - 1.5 * k, y - 1.5 * k, 3 * k, 3 * k);
        });
    }

    shown.forEach((q, i) => {
        ctx.fillStyle = `rgba(${nodes[i].violet ? NET['violet-rgb'] : NET['cyan-rgb']},${.35 + (q.z + 1) * .32})`;
        ctx.beginPath();
        ctx.arc(q.x, q.y, (1.8 + (q.z + 1) + q.flash * 2.5) * k, 0, TAU);
        ctx.fill();
        if (q.flash) {
            const r = (8 + q.flash * 14) * k;
            ctx.globalAlpha = q.flash;
            ctx.drawImage(sprite, q.x - r, q.y - r, r * 2, r * 2);
            ctx.globalAlpha = 1;
        }
    });

    /* The agent chooses a tool that is facing the visitor and "calls" it. */
    if (!still && now > nextPick && !drag && !hovered) {
        const front = tools.filter((t) => shown[t.node].z > .55 && t !== picked?.tool);
        if (front.length) pick(front[Math.floor(Math.random() * front.length)], now, 1500, 3);
        nextPick = now + 1900;
    }
    if (picked && now > picked.until && picked.tool !== hovered) picked = null;

    tools.forEach((t) => {
        const q = shown[t.node], front = q.z > 0, hot = picked?.tool === t || hovered === t;
        const scale = (.7 + (q.z + 1) * .22) * (hot ? 1.3 : 1);
        t.el.style.transform = `translate(${q.x - t.w / 2}px, ${q.y - t.h / 2}px) scale(${scale})`;
        t.el.style.opacity = (hot ? 1 : .22 + (q.z + 1) * .39) * clamp((p - .6) / .4);
        t.el.style.zIndex = hot ? 10 : front ? 3 : 0;
        t.el.style.pointerEvents = q.z > -.15 ? 'auto' : 'none';
        t.el.classList.toggle('hot', hot);
    });

    const active = hovered || picked?.tool;
    tip.classList.toggle('show', Boolean(active));
    if (active) {
        const q = shown[active.node];
        tip.textContent = active.name;
        tip.style.transform = `translate(${clamp(q.x - tip.offsetWidth / 2, 0, size - tip.offsetWidth)}px, ${q.y - active.h * .9 - 26}px)`;
    }

    if (p < 1) readout.textContent = `denoising · ${Math.round(p * 100)}%`;
    else if (picked) readout.textContent = `agent → using ${picked.tool.name}`;
    else readout.textContent = '';
}

/* Drag to turn. Tap a neuron or a tool to send a signal from it. */
const toolAt = (el) => tools.find((t) => t.el === el.closest?.('.tool'));
orb.addEventListener('pointerdown', (e) => {
    drag = { x: e.clientX, y: e.clientY, moved: 0, tool: toolAt(e.target) };
    orb.setPointerCapture(e.pointerId);
});
orb.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    yaw -= dx * .008;
    pitch = clamp(pitch - dy * .006, -.9, .9);
    spin = -dx * .12;
    drag.moved += Math.abs(dx) + Math.abs(dy);
    drag.x = e.clientX;
    drag.y = e.clientY;
});
orb.addEventListener('pointerup', (e) => {
    if (drag && drag.moved < 8) {
        const now = performance.now();
        if (drag.tool) pick(drag.tool, now, 2400);
        else {
            const box = canvas.getBoundingClientRect(), x = e.clientX - box.left, y = e.clientY - box.top;
            let best = 0, score = Infinity;
            nodes.forEach((n, i) => { const q = project(n.v); const s = Math.hypot(q.x - x, q.y - y) - q.z * 15; if (s < score) { score = s; best = i; } });
            pulse(best);
        }
        nextPick = now + 3500;
    }
    drag = null;
});
orb.addEventListener('pointercancel', () => { drag = null; });
$('#tools').addEventListener('pointerover', (e) => { if (e.pointerType === 'mouse' && !drag) hovered = toolAt(e.target) || null; });
$('#tools').addEventListener('pointerout', () => { hovered = null; });
addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') cursor = e.clientX / innerWidth - .5; });

/* ---------- name formed from dots ---------- */
const nameBox = $('.name');
let nameRun = 0;
function formName() {
    const run = ++nameRun;
    nameBox.classList.remove('forming');
    if (still) return;
    nameBox.classList.add('forming');
    document.fonts.load('700 90px "Chakra Petch"').finally(() => {
        if (run !== nameRun) return;
        const h1 = $('h1', nameBox), cv = $('#dots'), g = cv.getContext('2d');
        const w = h1.offsetWidth + 40, h = h1.offsetHeight + 40;
        const style = getComputedStyle(h1);
        cv.width = w;
        cv.height = h;
        g.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
        g.letterSpacing = style.letterSpacing;
        g.textBaseline = 'middle';
        const lh = parseFloat(style.lineHeight);
        g.fillText(h1.textContent, 20, 20 + lh / 2);
        const data = g.getImageData(0, 0, w, h).data, step = phone.matches ? 2 : 4, points = [];
        for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step) if (data[(y * w + x) * 4 + 3] > 128) points.push([x, y, Math.random() * w, Math.random() * h]);
        const t0 = performance.now();
        const tick = (now) => {
            if (run !== nameRun) return;
            const t = clamp((now - t0) / INTRO), m = ease(t);
            g.clearRect(0, 0, w, h);
            for (const [x, y, sx, sy] of points) {
                g.fillStyle = x < w * .5 ? NET.cyan : NET.violet;
                g.fillRect(sx + (x - sx) * m, sy + (y - sy) * m, 2.3, 2.3);
            }
            if (t < 1) requestAnimationFrame(tick);
            else nameBox.classList.remove('forming');
        };
        requestAnimationFrame(tick);
    });
}

/* ---------- loop: only draws what is on screen ---------- */
new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(orb);
let last = performance.now(), fieldTime = 0;
function loop(now) {
    const dt = Math.min((now - last) / 1000, .05);
    last = now;
    if (visible) render(now, dt);
    fieldTime += dt;
    if (fieldTime > 1 / 30) {
        if (!still && Number(field.style.opacity) > 0) drawField(fieldTime);
        fieldTime = 0;
    }
    requestAnimationFrame(loop);
}

