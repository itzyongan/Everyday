// Keep Apple touch artwork in sync with the OS, not the page toggle.
const deviceTheme = matchMedia("(prefers-color-scheme: dark)");
const iconRoot = new URL("../../icons/", document.currentScript.src);
function syncIcons() {
  const folder = new URL(deviceTheme.matches ? "dark" : "light", iconRoot).href;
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

const themeColor = document.querySelector('meta[name="theme-color"]');
let button;
function applyTheme() {
  const dark = preference !== "light";
  document.documentElement.classList.toggle("dark", dark);
  // Match --bg even before the stylesheet loads.
  themeColor.content = dark ? "#000000" : "#f6f7fa";
  if (button) {
    button.firstElementChild.innerHTML = icon(dark ? "sun" : "moon");
    button.ariaLabel = dark ? "Light mode" : "Dark mode";
  }
}

// Run in the head so the first paint already has the right colors.
applyTheme();

document.addEventListener("DOMContentLoaded", () => {
  button = document.getElementById("theme");
  applyTheme();
  // Match the mobile header breakpoint. Keep the live canvas and safe areas
  // animating together, and notify browser chrome in the tap handler itself.
  const mobile = matchMedia("(max-width: 860px), (pointer: coarse)");
  let transitionTimer;
  let activeTransition;
  button.onclick = () => {
    const root = document.documentElement;
    preference = preference === "light" ? "dark" : "light";
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      activeTransition?.skipTransition();
      applyTheme();
    } else if (!mobile.matches && document.startViewTransition) {
      const transition = document.startViewTransition(() => {
        root.classList.add("theme-changing", "snapshot");
        applyTheme();
      });
      activeTransition = transition;
      transition.finished.then(() => {
        if (activeTransition !== transition) return;
        activeTransition = null;
        root.classList.remove("theme-changing", "snapshot");
      });
    } else {
      root.classList.add("theme-changing");
      clearTimeout(transitionTimer);
      transitionTimer = setTimeout(() => root.classList.remove("theme-changing"), 600);
      applyTheme();
    }
    try {
      localStorage.setItem(preferenceKey, preference);
    } catch {}
  };
});
