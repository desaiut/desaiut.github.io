'use strict';

import { prefersReducedMotion } from './motion.js?v=20261212nofloat';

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

/** Typed terminal cycling in the hero (static first line if reduced motion). */
export function initTerminal() {
    const cmdEl = document.getElementById('terminalCmd');
    const outEl = document.getElementById('terminalOut');
    if (!cmdEl) return;

    if (prefersReducedMotion()) {
        cmdEl.textContent = TERMINAL_COMMANDS[0].cmd;
        if (outEl) outEl.textContent = TERMINAL_COMMANDS[0].out;
        return;
    }

    let termIdx = 0;
    let charIdx = 0;
    let typing = true;

    function typeTerminal() {
        const entry = TERMINAL_COMMANDS[termIdx];

        if (typing) {
            if (charIdx <= entry.cmd.length) {
                cmdEl.textContent = entry.cmd.slice(0, charIdx);
                charIdx++;
                setTimeout(typeTerminal, 35 + Math.random() * 25);
            } else {
                typing = false;
                if (outEl) outEl.textContent = entry.out;
                setTimeout(() => {
                    charIdx = 0;
                    typing = true;
                    termIdx = (termIdx + 1) % TERMINAL_COMMANDS.length;
                    if (outEl) outEl.textContent = '';
                    cmdEl.textContent = '';
                    typeTerminal();
                }, 3200);
            }
        }
    }

    typeTerminal();
}
