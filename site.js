// "On this page" starts folded on a phone, where it would come before the page.
addEventListener('DOMContentLoaded', () => {
    if (matchMedia('(max-width: 1100px)').matches) document.querySelector('details.on-this-page')?.removeAttribute('open');
});

// Search (LEARN-PLAN §7): Pagefind's own UI, from this site's build (nothing third-party), in a plain <dialog>.
// The header's button, Ctrl+K / ⌘K, and / (when not typing) open it.
addEventListener('DOMContentLoaded', () => {
    const dialog = document.querySelector('dialog.search');
    if (!dialog) return;
    let ui = null;
    const open = () => {
        if (!ui && window.PagefindUI) ui = new window.PagefindUI({ element: '#search-ui', showSubResults: true, showImages: false, resetStyles: false });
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

// Take the tour (Tour of the screen pages): Juel's guide round the screen picture's hotspots (juel-image-map's tour()).
addEventListener('DOMContentLoaded', () => {
    for (const button of document.querySelectorAll('[data-tour]')) {
        const map = document.getElementById(button.dataset.tour);
        if (!map || !customElements.get('juel-image-map')) { button.hidden = true; continue; }
        button.addEventListener('click', () => map.tour());
    }
});
