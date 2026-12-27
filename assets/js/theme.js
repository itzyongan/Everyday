// Select installation artwork by device appearance, independently of the page theme.
const deviceTheme = matchMedia("(prefers-color-scheme: dark)");
function syncIcons() {
  const light = !deviceTheme.matches;
  const variant = light ? "light" : "dark";
  document.getElementById("touchIcon").href = `assets/icons/${variant}/apple-touch-icon.png?v=8`;
  document
    .getElementById("pngIcon")
    .setAttribute(
      "href",
      light ? "assets/icons/light/icon-192.png?v=6" : "assets/icons/dark/icon-192.png?v=6",
    );
  document
    .getElementById("appManifest")
    .setAttribute("href", light ? "manifest-light.webmanifest?v=6" : "manifest.webmanifest?v=6");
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

function syncDevice() {
  applyTheme();
  syncIcons();
}

// Run in the head so the first paint already has the right colors.
syncDevice();
deviceTheme.addEventListener("change", syncDevice);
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
