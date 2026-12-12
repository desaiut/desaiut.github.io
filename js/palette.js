'use strict';

import { softNavigate } from './motion.js?v=20261212dgi22';

/** Prefix for in-site paths when this page lives under /work/. */
function rootPrefix() {
    return document.body.dataset.root || '';
}

function buildCmdItems() {
    const root = rootPrefix();
    const home = root ? root + 'index.html' : '';
    return [
        { label: 'home', href: home || '#home', hint: 'Back to home' },
        { label: 'about', href: home + '#about', hint: 'About me' },
        { label: 'work', href: home + '#projects', hint: 'Selected work' },
        { label: 'experience', href: home + '#experience', hint: 'Work history' },
        { label: 'credentials', href: home + '#stack', hint: 'Certifications & recognition' },
        { label: 'contact', href: home + '#contact', hint: 'Get in touch' },
        { label: 'resume', href: root + 'resume.html', hint: 'Printable résumé' },
        { label: 'resume pdf', href: root + 'Utkarsh-Desai-Resume.pdf', hint: 'Download PDF' },
        { label: 'helm case', href: root + 'work/helm-release-secret.html', hint: 'Case study · Helm secret' },
        { label: 'github', href: 'https://github.com/desaiut', hint: 'Open GitHub' },
        { label: 'linkedin', href: 'https://www.linkedin.com/in/utkarshhdesai', hint: 'Open LinkedIn' },
        { label: 'x', href: 'https://x.com/utkarshdesai', hint: 'Open X' }
    ];
}

/** ⌘K / Ctrl+K command palette. */
export function initPalette() {
    const cmdOverlay = document.getElementById('cmdOverlay');
    const cmdInput = document.getElementById('cmdInput');
    const cmdList = document.getElementById('cmdList');
    const cmdTrigger = document.getElementById('cmdTrigger');
    if (!cmdOverlay) return;

    const CMD_ITEMS = buildCmdItems();
    let cmdSelected = 0;
    let cmdFiltered = [...CMD_ITEMS];

    function renderCmdList() {
        if (!cmdList) return;
        cmdList.innerHTML = cmdFiltered.map((item, i) =>
            '<li class="cmd-item' + (i === cmdSelected ? ' selected' : '') + '" data-href="' + item.href + '">' +
                item.label + ' <span style="color:var(--text-dim)">' + item.hint + '</span>' +
            '</li>'
        ).join('');
    }

    function openCmdPalette() {
        cmdFiltered = [...CMD_ITEMS];
        cmdSelected = 0;
        renderCmdList();
        cmdOverlay.classList.add('open');
        cmdOverlay.setAttribute('aria-hidden', 'false');
        if (cmdInput) { cmdInput.value = ''; cmdInput.focus(); }
    }

    function closeCmdPalette() {
        cmdOverlay.classList.remove('open');
        cmdOverlay.setAttribute('aria-hidden', 'true');
    }

    function navigateCmd(href) {
        closeCmdPalette();
        if (href.startsWith('#')) {
            const target = document.querySelector(href);
            if (target) {
                softNavigate(() => {
                    target.scrollIntoView({ behavior: 'auto', block: 'start' });
                    history.pushState(null, '', href);
                });
            }
        } else if (href.startsWith('http')) {
            window.open(href, '_blank', 'noopener,noreferrer');
        } else {
            softNavigate(() => { window.location.href = href; });
        }
    }

    if (cmdTrigger) cmdTrigger.addEventListener('click', openCmdPalette);

    cmdOverlay.addEventListener('click', e => {
        if (e.target === cmdOverlay) closeCmdPalette();
    });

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
            cmdOverlay.classList.contains('open') ? closeCmdPalette() : openCmdPalette();
        }
        if (e.key === 'Escape') closeCmdPalette();
    });
}
