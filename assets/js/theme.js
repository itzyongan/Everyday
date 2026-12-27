// Shortcut artwork follows the device, independently of the in-page theme.
const deviceTheme = matchMedia("(prefers-color-scheme: dark)");
function syncIcons() {
  const light = !deviceTheme.matches;
  $("touchIcon").setAttribute(
    "href",
    light ? "assets/icons/light/apple-touch-icon.png" : "assets/icons/dark/apple-touch-icon.png",
  );
  $("pngIcon").setAttribute(
    "href",
    light ? "assets/icons/light/icon-192.png" : "assets/icons/dark/icon-192.png",
  );
  $("appManifest").setAttribute(
    "href",
    light ? "manifest-light.webmanifest" : "manifest.webmanifest",
  );
}
syncIcons();
deviceTheme.addEventListener("change", syncIcons);

function setTheme(dark) {
  document.body.classList.toggle("dark", dark);
  $("theme").firstElementChild.innerHTML = icon(dark ? "sun" : "moon");
  $("theme").ariaLabel = dark ? "Light mode" : "Dark mode";
  try {
    localStorage.setItem("everyday-theme", dark ? "dark" : "light");
  } catch {}
}
let preference;
try {
  preference = localStorage.getItem("everyday-theme");
} catch {}
setTheme(preference ? preference === "dark" : deviceTheme.matches);
$("theme").onclick = () => setTheme(!document.body.classList.contains("dark"));
