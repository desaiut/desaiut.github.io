'use strict';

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

/** Static hero terminal line (no typing cycle). */
export function initTerminal() {
    const cmdEl = document.getElementById('terminalCmd');
    const outEl = document.getElementById('terminalOut');
    if (!cmdEl) return;
    cmdEl.textContent = TERMINAL_COMMANDS[0].cmd;
    if (outEl) outEl.textContent = TERMINAL_COMMANDS[0].out;
}
