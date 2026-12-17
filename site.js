// "On this page" starts folded on a phone, where it would come before the page.
addEventListener('DOMContentLoaded', () => {
    if (matchMedia('(max-width: 52rem)').matches) document.querySelector('details.on-this-page')?.removeAttribute('open');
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
    document.querySelector('.search-open')?.addEventListener('click', open);
    addEventListener('keydown', e => {
        const typing = e.target instanceof HTMLElement && (e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName));
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); open(); }
        else if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); open(); }
    });
});
