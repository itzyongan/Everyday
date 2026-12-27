// Keep Apple touch artwork in sync with the OS, not the page toggle.
const deviceTheme = matchMedia("(prefers-color-scheme: dark)");
function syncIcons() {
  const folder = deviceTheme.matches ? "assets/icons/dark" : "assets/icons/light";
  for (const [id, file] of [
    ["pngIcon", "tab.png"],
    ["tabIcon", "tab.svg"],
  ]) {
    const link = document.getElementById(id);
    const href = `${folder}/${file}`;
    if (link.getAttribute("href") !== href) link.href = href;
  }
  // Safari prioritizes this explicit icon over the web app manifest.
  const touch = document.getElementById("touchIcon");
  const artwork = `${folder}/apple-touch-icon.png?v=14`;
  if (touch.getAttribute("href") !== artwork) touch.href = artwork;
}
syncIcons();
deviceTheme.addEventListener("change", syncIcons);
window.addEventListener("pageshow", syncIcons);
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
