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
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const card = document.querySelector("article");
const nav = document.querySelector("nav");
let switchEffects = [];

function finishSwitch() {
  for (const effect of switchEffects) effect.cancel();
  switchEffects = [];
}

reduceMotion.addEventListener("change", finishSwitch);

function switchTool(sweet) {
  if (sweet === sugarActive) return;
  if (reduceMotion.matches || !card.animate) {
    selectTool(sweet);
    return;
  }

  // Measure the visible card even if a previous switch is still in flight.
  const height = card.getBoundingClientRect().height;
  const previous = nav.querySelector("[aria-current]").getBoundingClientRect();
  finishSwitch();
  selectTool(sweet);

  const timing = { duration: 260, easing: "cubic-bezier(.22, 1, .36, 1)" };
  const current = nav.querySelector("[aria-current]");
  const next = current.getBoundingClientRect();
  const offset = previous.left - next.left;
  const scale = previous.width / next.width;
  switchEffects.push(
    card.animate([{ height: height + "px" }, { height: card.offsetHeight + "px" }], timing),
    current
      .querySelector(".indicator")
      .animate(
        [{ transform: `translateX(${offset}px) scaleX(${scale})` }, { transform: "none" }],
        timing,
      ),
  );

  // Animate only the incoming content. Never retain an outgoing password view.
  for (const element of document.querySelectorAll("#intro, article > :not([hidden]), #note")) {
    switchEffects.push(
      element.animate(
        [
          { opacity: 0, transform: `translateX(${sweet ? 10 : -10}px)` },
          { opacity: 1, transform: "none" },
        ],
        { ...timing, duration: 220 },
      ),
    );
  }
}

$("passLink").onclick = document.querySelector(".brand").onclick = () => switchTool(false);
$("sugarLink").onclick = () => switchTool(true);

// Accept existing bookmarks and installed app shortcuts without keeping the fragment.
function openShortcut() {
  finishSwitch();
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
