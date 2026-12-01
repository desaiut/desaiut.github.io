import { softNavigate } from './motion';

export type CmdItem = {
  label: string;
  href: string;
  hint: string;
};

function buildCmdItems(): CmdItem[] {
  return [
    { label: 'home', href: '/#home', hint: 'Back to home' },
    { label: 'about', href: '/#about', hint: 'About me' },
    { label: 'work', href: '/#projects', hint: 'Selected work' },
    { label: 'experience', href: '/#experience', hint: 'Work history' },
    { label: 'stack', href: '/#stack', hint: 'Tools & credentials' },
    { label: 'contact', href: '/#contact', hint: 'Get in touch' },
    { label: 'resume', href: '/resume.html', hint: 'Printable résumé' },
    { label: 'resume pdf', href: '/Utkarsh-Desai-Resume.pdf', hint: 'Download PDF' },
    {
      label: 'helm case',
      href: '/work/helm-release-secret.html',
      hint: 'Case study · Helm secret',
    },
    { label: 'github', href: 'https://github.com/desaiut', hint: 'Open GitHub' },
    {
      label: 'linkedin',
      href: 'https://www.linkedin.com/in/utkarshhdesai',
      hint: 'Open LinkedIn',
    },
  ];
}

/** ⌘K / Ctrl+K command palette. */
export function initPalette(): void {
  const cmdOverlay = document.getElementById('cmdOverlay');
  const cmdInput = document.getElementById('cmdInput') as HTMLInputElement | null;
  const cmdList = document.getElementById('cmdList');
  const cmdTrigger = document.getElementById('cmdTrigger');
  if (!cmdOverlay) return;

  const CMD_ITEMS = buildCmdItems();
  let cmdSelected = 0;
  let cmdFiltered = [...CMD_ITEMS];

  function renderCmdList() {
    if (!cmdList) return;
    cmdList.innerHTML = cmdFiltered
      .map(
        (item, i) =>
          `<li class="cmd-item${i === cmdSelected ? ' selected' : ''}" data-href="${item.href}">` +
          `${item.label} <span style="color:var(--text-dim)">${item.hint}</span>` +
          `</li>`,
      )
      .join('');
  }

  function openCmdPalette() {
    cmdFiltered = [...CMD_ITEMS];
    cmdSelected = 0;
    renderCmdList();
    cmdOverlay!.classList.add('open');
    cmdOverlay!.setAttribute('aria-hidden', 'false');
    if (cmdInput) {
      cmdInput.value = '';
      cmdInput.focus();
    }
  }

  function closeCmdPalette() {
    cmdOverlay!.classList.remove('open');
    cmdOverlay!.setAttribute('aria-hidden', 'true');
  }

  function navigateCmd(href: string) {
    closeCmdPalette();
    if (href.includes('#')) {
      const [path, hash] = href.split('#');
      const onHome =
        window.location.pathname === '/' ||
        window.location.pathname === '/index.html' ||
        window.location.pathname.endsWith('/');
      if ((!path || path === '/') && onHome) {
        const target = document.querySelector('#' + hash);
        if (target) {
          softNavigate(() => {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            history.pushState(null, '', '#' + hash);
          });
          return;
        }
      }
      softNavigate(() => {
        window.location.href = href;
      });
    } else if (href.startsWith('http')) {
      window.open(href, '_blank', 'noopener,noreferrer');
    } else {
      softNavigate(() => {
        window.location.href = href;
      });
    }
  }

  if (cmdTrigger) cmdTrigger.addEventListener('click', openCmdPalette);

  cmdOverlay.addEventListener('click', (e) => {
    if (e.target === cmdOverlay) closeCmdPalette();
  });

  if (cmdInput) {
    cmdInput.addEventListener('input', () => {
      const q = cmdInput.value.toLowerCase().trim();
      cmdFiltered = CMD_ITEMS.filter(
        (item) => item.label.includes(q) || item.hint.toLowerCase().includes(q),
      );
      cmdSelected = 0;
      renderCmdList();
    });

    cmdInput.addEventListener('keydown', (e) => {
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
    cmdList.addEventListener('click', (e) => {
      const item = (e.target as HTMLElement).closest('.cmd-item') as HTMLElement | null;
      if (item?.dataset.href) navigateCmd(item.dataset.href);
    });
  }

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      cmdOverlay.classList.contains('open') ? closeCmdPalette() : openCmdPalette();
    }
    if (e.key === 'Escape') closeCmdPalette();
  });
}
