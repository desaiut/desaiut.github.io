'use strict';

const THEME_KEY = 'ud-theme';

function systemTheme() {
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function readStoredTheme() {
    try {
        const v = localStorage.getItem(THEME_KEY);
        if (v === 'light' || v === 'dark') return v;
    } catch (_) { /* private mode */ }
    return null;
}

function resolveTheme() {
    return readStoredTheme() || systemTheme();
}

function updateToggle(btn, theme) {
    if (!btn) return;
    const next = theme === 'dark' ? 'light' : 'dark';
    btn.setAttribute('aria-label', 'Switch to ' + next + ' theme');
    btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    btn.dataset.theme = theme;
}

function updateThemeColor(theme) {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) return;
    meta.setAttribute('content', theme === 'light' ? '#f7f6f3' : '#0a0e12');
}

/** Apply theme to <html> and sync toggle + theme-color. */
export function applyTheme(theme) {
    const t = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', t);
    document.documentElement.style.colorScheme = t;
    updateThemeColor(t);
    updateToggle(document.getElementById('themeToggle'), t);
}

/** Theme toggle + persistence (defaults to system preference). */
export function initTheme() {
    applyTheme(resolveTheme());

    const btn = document.getElementById('themeToggle');
    if (btn) {
        btn.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme') === 'light'
                ? 'light' : 'dark';
            const next = current === 'dark' ? 'light' : 'dark';
            try { localStorage.setItem(THEME_KEY, next); } catch (_) { /* ignore */ }
            applyTheme(next);
        });
    }

    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const onChange = () => {
        if (!readStoredTheme()) applyTheme(systemTheme());
    };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else if (mq.addListener) mq.addListener(onChange);
}
