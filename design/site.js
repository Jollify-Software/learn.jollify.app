// The Jollify site design's two moving parts (SITES-PLAN §4, §5.4), no libraries:
//  - tabs: <div class="tabs" role="tablist"> with <button role="tab" aria-controls="id">; arrow keys move between them.
//  - the step-through: <section class="stepper" data-steps="…/steps.json"> holding .stepper-frame > img,
//    .stepper-caption (.n, p, .stepper-controls with [data-act=back|play|next]) and .stepper-dots.
//    steps.json is the picture factory's (jollify tools/checks/how-to-steps-record.mjs): steps[] of
//    { n, say, image, small?, width, height, ring { x, y, w, h, point? } }. The ring becomes a button: pressing it is
//    Next. In a <juel-image-map> (Juel's dist/site/image-map.js) it is a named <juel-hotspot>, pulsing; on a plain
//    <img> (no Juel on the page) a button of our own. A frame may hold both: the <img> shows until the map is defined.
(function () {
    function tabs(list) {
        const all = [...list.querySelectorAll('[role=tab]')];
        const pick = (tab, focus) => {
            for (const t of all) {
                const on = t === tab;
                t.setAttribute('aria-selected', on);
                t.tabIndex = on ? 0 : -1;
                const panel = document.getElementById(t.getAttribute('aria-controls'));
                if (panel) panel.hidden = !on;
            }
            if (focus) tab.focus();
            list.dispatchEvent(new CustomEvent('tab-change', { detail: tab, bubbles: true }));
        };
        all.forEach(t => t.addEventListener('click', () => pick(t)));
        list.addEventListener('keydown', e => {
            const i = all.indexOf(document.activeElement);
            if (i < 0) return;
            const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
            if (k) { e.preventDefault(); pick(all[(i + k + all.length) % all.length], true); }
            if (e.key === 'Home') { e.preventDefault(); pick(all[0], true); }
            if (e.key === 'End') { e.preventDefault(); pick(all[all.length - 1], true); }
        });
        pick(all.find(t => t.getAttribute('aria-selected') === 'true') || all[0]);
    }

    async function stepper(el) {
        const url = el.dataset.steps;
        let data;
        try { data = await (await fetch(url)).json(); } catch { return; }
        if (!data.steps?.length) return;
        const base = new URL('.', new URL(url, location.href)).href;
        const frame = el.querySelector('.stepper-frame');
        const map = customElements.get('juel-image-map') ? frame.querySelector('juel-image-map') : null;
        const img = map ? null : frame.querySelector('img');
        if (map) { frame.classList.add('has-map'); map.addEventListener('hotspot-activate', () => { stop(); show(at + 1, true); }); }
        const words = el.querySelector('.stepper-caption p'), n = el.querySelector('.stepper-caption .n');
        const dots = el.querySelector('.stepper-dots');
        const back = el.querySelector('[data-act=back]'), next = el.querySelector('[data-act=next]'), play = el.querySelector('[data-act=play]');
        const live = document.createElement('div');
        live.className = 'visually-hidden'; live.setAttribute('aria-live', 'polite');
        el.appendChild(live);
        if (dots) dots.innerHTML = data.steps.map(() => '<i></i>').join('');
        // Load every picture up front: they are small, and the next press then shows at once.
        data.steps.forEach(s => { const p = new Image(); p.src = base + s.image; });
        let at = 0, timer = 0;
        const count = data.steps.length;
        const show = (i, say) => {
            at = Math.max(0, Math.min(count - 1, i));
            const s = data.steps[at];
            words.textContent = s.say; if (n) n.textContent = s.n;
            if (map) {
                Object.assign(map, { src: base + s.image, srcset: s.small ? `${base}${s.small} 800w, ${base}${s.image} ${s.width}w` : '',
                    sizes: '(max-width: 900px) 100vw, 760px', alt: s.say, width: s.width, height: s.height });
                map.replaceChildren();
                if (s.ring && at < count - 1) {
                    // A point the factory couldn't measure (inside the slide's preview) is a circle round it.
                    const r = s.ring.point ? (() => { const d = Math.round(s.width * .07); return { x: s.ring.x + s.ring.w / 2 - d / 2, y: s.ring.y + s.ring.h / 2 - d / 2, w: d, h: d }; })() : s.ring;
                    const spot = document.createElement('juel-hotspot');
                    Object.assign(spot, { x: r.x, y: r.y, w: r.w, h: r.h, shape: s.ring.point ? 'circle' : 'rect', active: true,
                        label: `Press here, then: ${data.steps[at + 1].say}` });
                    map.append(spot);
                }
            } else {
                img.removeAttribute('srcset'); img.removeAttribute('sizes');
                img.src = base + s.image; img.alt = s.say; img.width = s.width; img.height = s.height;
                frame.querySelectorAll('.stepper-spot').forEach(b => b.remove());
            }
            if (!map && s.ring && at < count - 1) {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'stepper-spot' + (s.ring.point ? ' point' : '');
                b.setAttribute('aria-label', `Press here, then: ${data.steps[at + 1].say}`);
                Object.assign(b.style, {
                    left: `${s.ring.x / s.width * 100}%`, top: `${s.ring.y / s.height * 100}%`,
                    width: `${s.ring.w / s.width * 100}%`, height: `${s.ring.h / s.height * 100}%`,
                });
                b.addEventListener('click', () => show(at + 1, true));
                frame.appendChild(b);
            }
            if (dots) [...dots.children].forEach((d, k) => d.classList.toggle('on', k <= at));
            if (back) back.disabled = at === 0;
            if (next) next.textContent = at === count - 1 ? 'Start again' : 'Next';
            if (say) live.textContent = `Step ${s.n} of ${count}: ${s.say}`;
        };
        const stop = () => { clearInterval(timer); timer = 0; if (play) play.textContent = 'Play'; };
        back?.addEventListener('click', () => { stop(); show(at - 1, true); });
        next?.addEventListener('click', () => { stop(); show(at === count - 1 ? 0 : at + 1, true); });
        play?.addEventListener('click', () => {
            if (timer) return stop();
            if (at === count - 1) show(0, true);
            play.textContent = 'Pause';
            timer = setInterval(() => (at >= count - 1 ? stop() : show(at + 1, true)), 3500);
        });
        el.addEventListener('keydown', e => {
            if (e.target.closest('[role=tablist]')) return;
            if (e.key === 'ArrowRight') { e.preventDefault(); stop(); show(at + 1, true); }
            if (e.key === 'ArrowLeft') { e.preventDefault(); stop(); show(at - 1, true); }
        });
        show(0);
    }

    // Videos that behave like GIFs (§5.2): muted loops that play only while on screen and not for reduced motion.
    function loops() {
        const vids = document.querySelectorAll('video[data-loop]');
        if (!vids.length) return;
        const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
        const io = new IntersectionObserver(es => es.forEach(e => {
            const v = e.target;
            if (e.isIntersecting && !still && !v.dataset.paused) v.play().catch(() => {}); else v.pause();
        }), { threshold: .25 });
        vids.forEach(v => { v.muted = true; v.loop = true; v.playsInline = true; io.observe(v); });
    }

    function start() {
        document.querySelectorAll('.tabs[role=tablist]').forEach(tabs);
        document.querySelectorAll('.stepper[data-steps]').forEach(stepper);
        loops();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
