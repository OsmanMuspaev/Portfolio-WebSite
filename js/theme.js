export function bindTheme() {
    const control = document.querySelector('[data-theme-select]');
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    let preference = 'site';
    try {
        const stored = localStorage.getItem('portfolio-theme');
        if (['system', 'dark', 'light'].includes(stored)) preference = stored;
    } catch { /* The current theme still works without storage. */ }

    const apply = () => {
        let dark = preference === 'system' ? media.matches : preference === 'dark';
        if (preference === 'site') {
            dark = true;
            try { dark = localStorage.getItem('osman_site_theme') !== 'sakura'; } catch { /* Default to Eclipse. */ }
        }
        document.documentElement.dataset.theme = dark ? 'dark' : 'light';
        document.querySelector('meta[name="theme-color"]')
            ?.setAttribute('content', dark ? '#080a0f' : '#faf8fc');
    };

    if (control) {
        control.value = preference;
        control.addEventListener('change', () => {
            preference = control.value;
            try { localStorage.setItem('portfolio-theme', preference); } catch { /* Storage is optional. */ }
            apply();
        });
    }
    window.addEventListener('storage', event => {
        if (preference === 'site' && event.key === 'osman_site_theme') apply();
    });
    media.addEventListener('change', apply);
    apply();
}
