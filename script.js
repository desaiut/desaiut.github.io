'use strict';

// ── EMAIL OBFUSCATION ──────────────────────────────────────────────────────
(function () {
    const card    = document.getElementById('emailCard');
    const cta     = document.getElementById('emailCta');
    const display = document.getElementById('emailDisplay');
    const addr    = ['utkarshdesai', 'hotmail.com'].join('@');
    if (card)    card.href = 'mailto:' + addr;
    if (cta)     cta.href  = 'mailto:' + addr;
    if (display) display.textContent = addr;
})();

// ── SWATCH INTERNET TIME ───────────────────────────────────────────────────
function getBeats() {
    const now  = new Date();
    const biel = new Date(now.getTime() + now.getTimezoneOffset() * 60000 + 3600000);
    const secs = biel.getHours() * 3600 + biel.getMinutes() * 60
        + biel.getSeconds() + biel.getMilliseconds() / 1000;
    const beats = (secs / 86.4) % 1000;
    return beats.toFixed(2).padStart(6, '0');
}
function updateSwatch() {
    const v     = getBeats();
    const navEl = document.querySelector('.sw-val');
    const ftEl  = document.getElementById('footerSwatch');
    if (navEl) navEl.textContent = v;
    if (ftEl)  ftEl.textContent  = v;
}
updateSwatch();
setInterval(updateSwatch, 100);

// ── UPTIME (since 2013-01-01) ──────────────────────────────────────────────
const CAREER_START = new Date('2013-01-01T00:00:00');

function formatUptime() {
    const now  = new Date();
    const diff = now - CAREER_START;
    const days = Math.floor(diff / 86400000);
    const years  = Math.floor(days / 365);
    const months = Math.floor((days % 365) / 30);
    return { short: years + 'y+', long: years + 'y ' + months + 'mo' };
}

function updateUptime() {
    const { short, long } = formatUptime();
    const hero = document.getElementById('heroUptime');
    const foot = document.getElementById('footerUptime');
    if (hero) hero.textContent = short;
    if (foot) foot.textContent = 'uptime --since=2013-01-01: ' + long;
}
updateUptime();

// ── COPYRIGHT YEAR ─────────────────────────────────────────────────────────
const yearEl = document.getElementById('currentYear');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ── SCROLL PROGRESS + STAGE LABELS ────────────────────────────────────────
const scrollBar    = document.getElementById('scrollProgress');
const stageLabels  = document.querySelectorAll('.stage-label');
const heroSection  = document.getElementById('home');

window.addEventListener('scroll', () => {
    const docH   = document.documentElement.scrollHeight - window.innerHeight;
    const pct    = docH > 0 ? (window.scrollY / docH) * 100 : 0;
    if (scrollBar) scrollBar.style.width = pct + '%';

    document.body.classList.toggle('scrolled-past-hero',
        heroSection && window.scrollY > heroSection.offsetHeight * 0.5);

    const stages = ['init', 'build', 'deploy', 'live'];
    const idx    = Math.min(Math.floor(pct / 25), 3);
    stageLabels.forEach((el, i) => el.classList.toggle('active', i === idx));
}, { passive: true });

// ── NAVBAR: SCROLL STATE + ACTIVE LINK ────────────────────────────────────
const navbar   = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nl');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 10);

    let current = '';
    sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 140) current = s.id;
    });
    navLinks.forEach(l => {
        l.classList.toggle('active', l.getAttribute('href') === '#' + current);
    });
}, { passive: true });

// ── MOBILE MENU ────────────────────────────────────────────────────────────
const toggle = document.getElementById('navToggle');
const mMenu  = document.getElementById('mobileMenu');
if (toggle && mMenu) {
    toggle.addEventListener('click', () => mMenu.classList.toggle('open'));
    mMenu.querySelectorAll('.ml').forEach(l => {
        l.addEventListener('click', () => mMenu.classList.remove('open'));
    });
}

// ── SMOOTH SCROLL ──────────────────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ── SCROLL REVEAL ─────────────────────────────────────────────────────────
const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const siblings = [...entry.target.parentElement.children]
            .filter(el => el.classList.contains('reveal') || el.classList.contains('exp-item'));
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => {
            entry.target.classList.add('visible');
        }, Math.min(idx * 90, 400));
        revealObs.unobserve(entry.target);
    });
}, { threshold: 0.07, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal, .exp-item').forEach(el => {
    revealObs.observe(el);
});

// ── METRIC COUNTERS ───────────────────────────────────────────────────────
const counterObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el      = entry.target;
        const target  = parseInt(el.dataset.count, 10);
        const suffix  = el.dataset.suffix || '';
        const duration = 1200;
        const start   = performance.now();

        function tick(now) {
            const elapsed  = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased    = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(target * eased) + suffix;
            if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        counterObs.unobserve(el);
    });
}, { threshold: 0.5 });

document.querySelectorAll('.hm-num[data-count]').forEach(el => {
    counterObs.observe(el);
});

// ── TERMINAL CYCLING ──────────────────────────────────────────────────────
const TERMINAL_COMMANDS = [
    {
        cmd: 'az pipelines run --name helm-microservice-deploy',
        out: 'Run ID 48291 → Succeeded · 10m → 47s with env values files'
    },
    {
        cmd: 'oc get pods -n dia-prod | grep -v Running',
        out: '(no output — all pods Running)'
    },
    {
        cmd: 'ansible-playbook daily-health-check.yml',
        out: 'PLAY RECAP → ok=12 changed=0 · 30–45m → <2m'
    },
    {
        cmd: 'az monitor metrics list --resource $ADF --interval PT1H',
        out: 'CMTS JWT failures → 0 after NSG rule applied'
    },
    {
        cmd: 'helm status wmas -n dia-prod',
        out: 'STATUS: deployed · revision 84 · secrets under 1MiB'
    }
];

const cmdEl  = document.getElementById('terminalCmd');
const outEl  = document.getElementById('terminalOut');
let termIdx  = 0;
let charIdx  = 0;
let typing   = true;
let pauseTimer;

function typeTerminal() {
    if (!cmdEl) return;
    const entry = TERMINAL_COMMANDS[termIdx];

    if (typing) {
        if (charIdx <= entry.cmd.length) {
            cmdEl.textContent = entry.cmd.slice(0, charIdx);
            charIdx++;
            setTimeout(typeTerminal, 35 + Math.random() * 25);
        } else {
            typing = false;
            if (outEl) outEl.textContent = entry.out;
            pauseTimer = setTimeout(() => {
                charIdx = 0;
                typing  = true;
                termIdx = (termIdx + 1) % TERMINAL_COMMANDS.length;
                if (outEl) outEl.textContent = '';
                cmdEl.textContent = '';
                typeTerminal();
            }, 3200);
        }
    }
}

if (cmdEl && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    typeTerminal();
} else if (cmdEl) {
    cmdEl.textContent = TERMINAL_COMMANDS[0].cmd;
    if (outEl) outEl.textContent = TERMINAL_COMMANDS[0].out;
}

// ── COMMAND PALETTE ───────────────────────────────────────────────────────
const CMD_ITEMS = [
    { label: 'about',       href: '#about',       hint: 'About me' },
    { label: 'experience',  href: '#experience',  hint: 'Work history' },
    { label: 'projects',    href: '#projects',    hint: 'Automation projects' },
    { label: 'stack',       href: '#stack',       hint: 'Tools & credentials' },
    { label: 'contact',     href: '#contact',     hint: 'Get in touch' },
    { label: 'github',      href: 'https://github.com/desaiut', hint: 'Open GitHub' },
    { label: 'linkedin',    href: 'https://www.linkedin.com/in/utkarshhdesai', hint: 'Open LinkedIn' }
];

const cmdOverlay = document.getElementById('cmdOverlay');
const cmdInput   = document.getElementById('cmdInput');
const cmdList    = document.getElementById('cmdList');
const cmdTrigger = document.getElementById('cmdTrigger');
let cmdSelected  = 0;
let cmdFiltered  = [...CMD_ITEMS];

function renderCmdList() {
    if (!cmdList) return;
    cmdList.innerHTML = cmdFiltered.map((item, i) =>
        '<li class="cmd-item' + (i === cmdSelected ? ' selected' : '') + '" data-href="' + item.href + '">' +
            item.label + ' <span style="color:var(--text-dim)">' + item.hint + '</span>' +
        '</li>'
    ).join('');
}

function openCmdPalette() {
    if (!cmdOverlay) return;
    cmdFiltered  = [...CMD_ITEMS];
    cmdSelected  = 0;
    renderCmdList();
    cmdOverlay.classList.add('open');
    cmdOverlay.setAttribute('aria-hidden', 'false');
    if (cmdInput) { cmdInput.value = ''; cmdInput.focus(); }
}

function closeCmdPalette() {
    if (!cmdOverlay) return;
    cmdOverlay.classList.remove('open');
    cmdOverlay.setAttribute('aria-hidden', 'true');
}

function navigateCmd(href) {
    closeCmdPalette();
    if (href.startsWith('#')) {
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (href.startsWith('http')) {
        window.open(href, '_blank', 'noopener,noreferrer');
    } else {
        window.location.href = href;
    }
}

if (cmdTrigger) cmdTrigger.addEventListener('click', openCmdPalette);

if (cmdOverlay) {
    cmdOverlay.addEventListener('click', e => {
        if (e.target === cmdOverlay) closeCmdPalette();
    });
}

if (cmdInput) {
    cmdInput.addEventListener('input', () => {
        const q = cmdInput.value.toLowerCase().trim();
        cmdFiltered = CMD_ITEMS.filter(item =>
            item.label.includes(q) || item.hint.toLowerCase().includes(q)
        );
        cmdSelected = 0;
        renderCmdList();
    });

    cmdInput.addEventListener('keydown', e => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            cmdSelected = Math.min(cmdSelected + 1, cmdFiltered.length - 1);
            renderCmdList();
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            cmdSelected = Math.max(cmdSelected - 1, 0);
            renderCmdList();
        } else if (e.key === 'Enter' && cmdFiltered[cmdSelected]) {
            e.preventDefault();
            navigateCmd(cmdFiltered[cmdSelected].href);
        } else if (e.key === 'Escape') {
            closeCmdPalette();
        }
    });
}

if (cmdList) {
    cmdList.addEventListener('click', e => {
        const item = e.target.closest('.cmd-item');
        if (item) navigateCmd(item.dataset.href);
    });
}

document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        cmdOverlay && cmdOverlay.classList.contains('open') ? closeCmdPalette() : openCmdPalette();
    }
    if (e.key === 'Escape') closeCmdPalette();
});

// ── CAREER PIPELINE HIGHLIGHT ON SCROLL ───────────────────────────────────
const pipelineStages = document.querySelectorAll('.pipeline-stage');
const expItems       = document.querySelectorAll('.exp-item');

if (pipelineStages.length && expItems.length) {
    const pipelineObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const idx = [...expItems].indexOf(entry.target);
            if (idx >= 0) {
                pipelineStages.forEach((s, i) => s.classList.toggle('active', i === (3 - idx)));
            }
        });
    }, { threshold: 0.4, rootMargin: '-10% 0px -40% 0px' });

    expItems.forEach(el => pipelineObs.observe(el));
}

// ── SPARKLINE CARDS: subtle parallax ─────────────────────────────────────
const floatCards = document.querySelectorAll('.float-card');
if (floatCards.length && window.innerWidth > 900 &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.addEventListener('mousemove', (e) => {
        const cx = window.innerWidth  / 2;
        const cy = window.innerHeight / 2;
        const dx = (e.clientX - cx) / cx;
        const dy = (e.clientY - cy) / cy;

        floatCards.forEach((card, i) => {
            const depth = (i + 1) * 3;
            card.style.transform = 'translate(' + (dx * depth) + 'px,' + (dy * depth) + 'px)';
        });
    }, { passive: true });
}
