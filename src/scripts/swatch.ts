const CAREER_START = new Date('2013-01-01T00:00:00');

function getBeats(): string {
  const now = new Date();
  const biel = new Date(now.getTime() + now.getTimezoneOffset() * 60000 + 3600000);
  const secs =
    biel.getHours() * 3600 +
    biel.getMinutes() * 60 +
    biel.getSeconds() +
    biel.getMilliseconds() / 1000;
  const beats = (secs / 86.4) % 1000;
  return beats.toFixed(2).padStart(6, '0');
}

function updateSwatch(): void {
  const v = getBeats();
  const navEl = document.querySelector('.sw-val');
  const ftEl = document.getElementById('footerSwatch');
  if (navEl) navEl.textContent = v;
  if (ftEl) ftEl.textContent = v;
}

function formatUptime(): { short: string; long: string } {
  const now = new Date();
  const diff = now.getTime() - CAREER_START.getTime();
  const days = Math.floor(diff / 86400000);
  const years = Math.floor(days / 365);
  const months = Math.floor((days % 365) / 30);
  return { short: years + 'y+', long: years + 'y ' + months + 'mo' };
}

function updateUptime(): void {
  const { short, long } = formatUptime();
  const hero = document.getElementById('heroUptime');
  const foot = document.getElementById('footerUptime');
  if (hero) hero.textContent = short;
  if (foot) foot.textContent = 'uptime --since=2013-01-01: ' + long;
}

/** Swatch Internet Time, career uptime, and copyright year. */
export function initSwatch(): void {
  updateSwatch();
  setInterval(updateSwatch, 100);
  updateUptime();

  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}
