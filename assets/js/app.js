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
setTheme(preference ? preference === "dark" : matchMedia("(prefers-color-scheme: dark)").matches);
$("theme").onclick = () => setTheme(!document.body.classList.contains("dark"));
let sugarActive = false;
function selectTool(sweet) {
  toast("");
  sugarActive = sweet;
  document.body.classList.toggle("sweet", sweet);
  for (const id of ["passwordPanel", "strength", "actions", "sugarPanel", "total"]) {
    $(id).toggleAttribute(
      "hidden",
      sweet === ["passwordPanel", "strength", "actions"].includes(id),
    );
  }

  $(sweet ? "sugarLink" : "passLink").setAttribute("aria-current", "page");
  $(sweet ? "passLink" : "sugarLink").removeAttribute("aria-current");
  document.querySelector("h1").textContent = sweet
    ? "Sugar calculator"
    : "Password strength checker";
  document.querySelector("#intro p").textContent = sweet
    ? "Calculate sugar per serving using the nutrition label."
    : "Check your password strength and estimated crack time.";
  document.title = (sweet ? "Sugar calculator" : "Password strength checker") + " · Everyday";
  $("note").innerHTML =
    "<i>" +
    icon(sweet ? "info" : "shield") +
    "</i>" +
    (sweet ? "Daily limits apply to added sugar only" : "Your password stays on this device");
  if (sweet) {
    clearPassword();
  }
  calculate();
  window.scrollTo(0, 0);
}
$("passLink").onclick = document.querySelector(".brand").onclick = () => selectTool(false);
$("sugarLink").onclick = () => selectTool(true);

// Accept existing bookmarks and installed app shortcuts without keeping the fragment.
function openShortcut() {
  const hash = location.hash;
  if (hash === "#sugar" || hash === "#password") {
    history.replaceState(null, "", location.href.split("#")[0]);
  }
  selectTool(hash === "#sugar");
}
window.addEventListener("hashchange", openShortcut);
openShortcut();
const dialog = document.querySelector("dialog");
$("help").onclick = () => {
  $("details").innerHTML = sugarActive
    ? '<p>Multiply the sugar per 100 ml or 100 g by your serving size and divide by 100. One teaspoon is roughly 4 g.</p><p>For the daily comparison, enter added sugar only. Total sugar may include naturally occurring sugars. The percentages compare this serving alone with the <a href="https://www.heart.org/en/healthy-living/healthy-eating/eat-smart/sugar/how-much-sugar-is-too-much/" target="_blank" rel="noreferrer">American Heart Association guidelines</a> for adults.</p>'
    : "<p>The checker uses zxcvbn on your device to recognize common words, repeats and predictable patterns. It estimates crack time at 10 billion guesses per second. Actual times vary widely.</p><p>Try a sample instead of a real password. The generator creates 20 random characters. Use a unique password for each account.</p><p>Passwords are never saved by this page. Copying places the password on your clipboard.</p>";
  dialog.showModal();
};
$("close").onclick = () => dialog.close();
