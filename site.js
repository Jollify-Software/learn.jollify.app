// "On this page" starts folded on a phone, where it would come before the page.
addEventListener('DOMContentLoaded', () => {
    if (matchMedia('(max-width: 1100px)').matches) document.querySelector('details.on-this-page')?.removeAttribute('open');
});

// Search (LEARN-PLAN §7): Pagefind's own UI, from this site's build (nothing third-party), in a plain <dialog>.
// The header's button, Ctrl+K / ⌘K, and / (when not typing) open it.
addEventListener('DOMContentLoaded', () => {
    // Every word typed must be on a page, so "put my website online" found nothing: the small words don't count (learn panel, 2026-12-18).
    const SmallWords = new Set('a an and the my your our me i we you it its is are be do does can could how what where when to of in on for from with into at or this that some want make get please'.split(' '));
    const withoutSmallWords = term => term.split(/\s+/).filter(w => !SmallWords.has(w.toLowerCase().replace(/[?!.,’']/g, ''))).join(' ') || term;
    const dialog = document.querySelector('dialog.search');
    if (!dialog) return;
    let ui = null;
    const open = () => {
        if (!ui && window.PagefindUI) ui = new window.PagefindUI({ element: '#search-ui', showSubResults: true, showImages: false, resetStyles: false, processTerm: withoutSmallWords });
        if (!dialog.open) dialog.showModal();
        dialog.querySelector('input')?.focus();
    };
    document.querySelectorAll('.search-open').forEach(b => b.addEventListener('click', () => { b.closest('details')?.removeAttribute('open'); open(); }));
    addEventListener('keydown', e => {
        const typing = e.target instanceof HTMLElement && (e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName));
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); open(); }
        else if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); open(); }
    });
});

// An example wider than the page scrolls sideways: it takes the keyboard's focus, so arrow keys can scroll it too (WCAG 2.1.1).
addEventListener('DOMContentLoaded', () => {
    for (const pre of document.querySelectorAll('.doc pre')) {
        if (pre.scrollWidth > pre.clientWidth + 1 && !pre.hasAttribute('tabindex')) {
            pre.tabIndex = 0;
            pre.setAttribute('role', 'region');
            pre.setAttribute('aria-label', 'Example, scrolls sideways');
        }
    }
});

// The written steps are folded under their step-through: a printed page has them open (the step-through isn't printed).
addEventListener('beforeprint', () => {
    for (const d of document.querySelectorAll('details.written-steps:not([open])')) { d.open = true; d.dataset.printed = ''; }
});
addEventListener('afterprint', () => {
    for (const d of document.querySelectorAll('details.written-steps[data-printed]')) { d.open = false; delete d.dataset.printed; }
});

// Take the tour (Tour of the screen pages): Juel's guide round the screen picture's hotspots (juel-image-map's tour()).
addEventListener('DOMContentLoaded', () => {
    for (const button of document.querySelectorAll('[data-tour]')) {
        const map = document.getElementById(button.dataset.tour);
        if (!map || !customElements.get('juel-image-map')) { button.hidden = true; continue; }
        button.addEventListener('click', () => map.tour());
    }
});

// The course's progress (SITES-PLAN §5.0, QUESTIONS §105 Q12): Mark as done on each lesson, kept in this browser only,
// ticks every link to a lesson done, and Carry on goes to the first lesson not done. Nothing leaves the browser.
addEventListener('DOMContentLoaded', () => {
    const key = 'learn.course.done';
    const read = () => { try { return new Set(JSON.parse(localStorage.getItem(key) ?? '[]')); } catch { return new Set(); } };
    const write = done => { try { localStorage.setItem(key, JSON.stringify([...done])); } catch { /* private window: nothing kept */ } };
    const paint = () => {
        const done = read();
        for (const a of document.querySelectorAll('a[data-lesson]')) {
            const is = done.has(a.dataset.lesson);
            a.classList.toggle('done', is);
            a.closest('.lesson-list > li')?.classList.toggle('done', is);
            a.title = is ? 'Done' : '';
        }
        for (const b of document.querySelectorAll('.lesson-done')) {
            const is = done.has(b.dataset.lesson);
            b.setAttribute('aria-pressed', String(is));
            b.textContent = is ? 'Done' : 'Mark as done';
        }
    };
    for (const b of document.querySelectorAll('.lesson-done')) b.addEventListener('click', () => {
        const done = read();
        if (done.has(b.dataset.lesson)) done.delete(b.dataset.lesson); else done.add(b.dataset.lesson);
        write(done);
        paint();
    });
    paint();
    for (const box of document.querySelectorAll('.carry-on[data-lessons]')) {
        const done = read();
        if (!done.size) continue;
        fetch(box.dataset.lessons).then(r => r.json()).then(list => {
            const next = list.find(l => !done.has(l.route));
            const words = box.querySelector('.carry-on-words'), link = box.querySelector('a');
            if (!next) { words.textContent = `You've done all ${list.length} lessons so far.`; link.textContent = 'Back to the course'; link.href = `${box.dataset.root}course/`; return; }
            words.textContent = `Carry on: lesson ${next.n}, ${next.title}`;
            link.textContent = 'Carry on';
            link.href = `${box.dataset.root}${next.route}`;
        }).catch(() => {});
    }
});
