const $ = (id) => document.getElementById(id);
const icons = {
  heart: '<path d="M12 21 3.5 12.5C-2 6.5 6 0 12 6c6-6 14 0.5 8.5 6.5Z"/>',
  home: '<path d="M3 10 12 2l9 8v10a1 1 0 0 1-1 1h-5v-8H9v8H4a1 1 0 0 1-1-1Z"/>',
  arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  external: '<path d="M6 18 18 6M7 6h11v11"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
  pump: '<path d="M3 21h13M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M5 10h10m0 3h1a2 2 0 0 1 2 2v2a1.5 1.5 0 0 0 3 0V8l-3-3"/>',
  cube: '<path d="m12 2 10 5.5v10L12 23 2 17.5v-10Zm0 21V12L2 7.5M12 12l10-4.5M7 5l10 5"/>',
  moon: '<path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/>',
  eye: '<path d="M2 12Q12 -4 22 12 12 28 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  shuffle:
    '<path d="M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2q2 0 4-3m6-7q1-2 3-2h3m-3-3 3 3-3 3"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5a2 2 0 0 0-2-2H6a3 3 0 0 0-3 3v7q0 2 2 2"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  shield: '<path d="M12 2 3 6q0 12 9 16 9-4 9-16Zm-4 10 3 3 5-6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.3"/>',
  drink: '<path d="M4 7h16l-2 14H6Zm8 0 2-5h5M5 11h14"/>',
  food: '<path d="M12 8C-2 1 3 24 11 21h2c8 3 13-20-1-13Zm0-1q0-5 5-5"/>',
  reset: '<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>',
};
icons.hide = icons.eye + '<path d="M3 3l18 18"/>';
const icon = (name) =>
  '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
  icons[name] +
  "</svg>";
document.querySelectorAll("i").forEach((i) => (i.innerHTML = icon(i.dataset.i)));
let timer;
function toast(message) {
  clearTimeout(timer);
  $("toast").textContent = message;
  if (message) timer = setTimeout(() => ($("toast").textContent = ""), 2800);
}
