'use strict';
/* Volunteering section: a staircase of roles. Impact numbers from the resume; role dates and events from the live site. */
(() => {
    const IMPACT = [['10+', 'major congresses coordinated'], ['~95%', 'attendee satisfaction'], ['100+', 'volunteers mentored'], ['2,500+', 'attendees engaged']];
    const UNDATED = ['Treasurer', 'Event Coordinator', 'Ambassador'];
    /* ev: [event or activity, number or short word, what the number counts] */
    const ROLES = [
        { role: 'Vice-Chairman', org: 'IEEE Young Professionals Jordan Affinity Group', short: 'YP Jordan', dates: 'Mar 2024 - Feb 2026', ev: [['YP Mentoring-Meet 2024', '60+', 'attendees'], ['Xpand Conference 2024', '1,000+', 'engaged'], ['Volunteers recruited', '30+', 'onboarded']] },
        { role: 'Head of Logistics', org: 'IEEE MESYP Congress', short: 'MESYP', dates: 'Jul 2023 - Mar 2024', ev: [['MESYP Congress 2023', '250+', 'attendees'], ['Volunteer sub-teams', '40+', 'volunteers coordinated'], ['International guests', '10+', 'hosted']] },
        { role: 'Mentor', org: 'IEEE TTU Student Branch', short: 'TTU Branch', dates: 'Aug 2022 - Dec 2024', ev: [['IEEE fundamentals workshops', '30+', 'committee members']] },
        { role: 'Volunteer', org: 'IEEE Young Professionals Jordan', short: 'YP Jordan', dates: 'Jun 2022 - Dec 2023', ev: [['Xpand 2023', '1,200+', 'engaged'], ['Section Annual Meeting 2023', '100+', 'attendees'], ['YP Gathering 2022', '60+', 'attendees']] },
        { role: 'Secretary', org: 'IEEE Robotics and Automation Jordan Chapter', short: 'RAS Jordan', dates: 'Jun 2022 - Jul 2023', ev: [['Chapter sessions and meetings', '80+', 'members'], ['IEEE Day 2021', '250+', 'participants']] },
        { role: 'Secretary', org: 'IEEE TTU Student Branch and RAS TTU', short: 'TTU Branch', dates: 'Aug 2021 - Dec 2022', ev: [['Drones Workshop', null, 'logistics and execution'], ['AHU-ATE', null, 'chapter booth']] },
        { role: 'Member', org: 'IEEE TTU Student Branch', short: 'TTU Branch', dates: 'Feb 2021 - Feb 2026', ev: [['RAS &amp; WIE Opening and DeCAIR TTU', '250+', 'participants'], ['IEEE TTU Gathering 2022', '200+', 'attendees'], ['Ambassador at 6+ events', '500+', 'reached']] }
    ];
    const impact = () => `<div class="v-impact">${IMPACT.map(([n, t]) => `<div><b>${n}</b><span>${t}</span></div>`).join('')}</div>`;
    const events = (r) => `<ul class="v-events">${r.ev.map(([name, n, t]) => `<li>${name}<span>${n ? `<b>${n}</b> ` : ''}${t}</span></li>`).join('')}</ul>`;
    const also = () => `<p class="v-also">Also served as ${UNDATED.map((u) => `<span>${u}</span>`).join('')}</p>`;
    const card = (r) => `<article class="v-card"><header><h3>${r.role}</h3><span class="x-dates mono">${r.dates}</span></header><p class="x-place">${r.org}</p>${events(r)}</article>`;

    /* Oldest role first, ending at the latest. */
    const CLIMB = [...ROLES].reverse();
    const TOP = CLIMB.length - 1;
    const step = (r, i) => `<button type="button" data-step="${i}" class="${i === TOP ? 'on peak' : ''}" style="--h:${i}"><i></i><b>${r.role}</b><span>${r.short}</span><small class="mono">${r.dates.split(' ')[1]}</small></button>`;

    const body = document.querySelector('#volunteeringBody');
    body.innerHTML = `${impact()}<div class="v-climb anim">${CLIMB.map(step).join('')}</div><div class="v-detail">${card(CLIMB[TOP])}</div>${also()}`;

    body.addEventListener('click', (e) => {
        const pick = e.target.closest('[data-step]');
        if (!pick) return;
        body.querySelectorAll('[data-step]').forEach((b) => b.classList.toggle('on', b === pick));
        body.querySelector('.v-detail').innerHTML = card(CLIMB[pick.dataset.step]);
    });

    /* The stairs rise once, when they come into view. */
    const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { e.target.classList.add('play'); seen.disconnect(); } }, { threshold: .6 });
    seen.observe(body.querySelector('.v-climb'));
})();
