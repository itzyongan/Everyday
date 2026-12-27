// Keep browser and installation artwork in sync with the OS, not the page toggle.
const deviceTheme = matchMedia("(prefers-color-scheme: dark)");
const safariVersion = navigator.userAgent.match(/Version\/(\d+).*Safari\//);
const appleMobile =
  /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const legacyApple = appleMobile && safariVersion && Number(safariVersion[1]) < 26;

function syncIcons() {
  const folder = deviceTheme.matches ? "assets/icons/dark" : "assets/icons/light";
  document.getElementById("pngIcon").href = `${folder}/favicon.png`;
  document.getElementById("tabIcon").href = `${folder}/favicon.svg`;
  document.getElementById("appManifest").href = `${folder}/manifest.webmanifest?v=12`;

  // Older Safari needs an explicit PNG. Newer versions can use the manifest SVG.
  if (legacyApple) {
    const touch =
      document.querySelector('link[rel="apple-touch-icon"]') || document.createElement("link");
    touch.rel = "apple-touch-icon";
    touch.sizes = "180x180";
    touch.href = `${folder}/apple-touch-icon.png?v=12`;
    if (!touch.isConnected) document.head.append(touch);
  }
}
syncIcons();
deviceTheme.addEventListener("change", syncIcons);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) syncIcons();
});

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
