// Select installation artwork by device appearance, independently of the page theme.
const deviceTheme = matchMedia("(prefers-color-scheme: dark)");
const iconFolder = deviceTheme.matches ? "assets/icons/dark" : "assets/icons/light";
// Browser chrome follows the OS even when the page has a manual theme.
function updateFavicon() {
  const folder = deviceTheme.matches ? "assets/icons/dark" : "assets/icons/light";
  document.getElementById("pngIcon").href = `${folder}/favicon.png`;
  document.getElementById("tabIcon").href = `${folder}/favicon.svg`;
}
updateFavicon();
deviceTheme.addEventListener("change", updateFavicon);
document.getElementById("appManifest").href = `${iconFolder}/manifest.webmanifest?v=10`;

// An Apple touch link overrides manifest icons. Only supply it to legacy Safari.
const safariVersion = navigator.userAgent.match(/Version\/(\d+).*Safari\//);
const appleMobile =
  /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
if (appleMobile && safariVersion && Number(safariVersion[1]) < 26) {
  const touch = document.createElement("link");
  touch.rel = "apple-touch-icon";
  touch.sizes = "180x180";
  touch.href = `${iconFolder}/apple-touch-icon.png?v=8`;
  document.head.append(touch);
}

// Earlier versions stored automatic choices too. Only explicit toggles use this key.
const preferenceKey = "everyday-theme-manual";
let preference = null;
try {
  const saved = localStorage.getItem(preferenceKey);
  if (saved === "dark" || saved === "light") preference = saved;
} catch {}

let button;
function applyTheme() {
  const dark = preference ? preference === "dark" : deviceTheme.matches;
  document.documentElement.classList.toggle("dark", dark);
  if (button) {
    button.firstElementChild.innerHTML = icon(dark ? "sun" : "moon");
    button.ariaLabel = dark ? "Light mode" : "Dark mode";
  }
}

// Run in the head so the first paint already has the right colors.
applyTheme();
deviceTheme.addEventListener("change", applyTheme);
document.addEventListener("DOMContentLoaded", () => {
  button = document.getElementById("theme");
  applyTheme();
  button.onclick = () => {
    preference = document.documentElement.classList.contains("dark") ? "light" : "dark";
    applyTheme();
    try {
      localStorage.setItem(preferenceKey, preference);
    } catch {}
  };
});
