// Only the absolutely positioned underline travels between tabs.
const indicator = document.createElement("span");
indicator.className = "indicator";
indicator.setAttribute("aria-hidden", "true");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let slide;
reducedMotion.addEventListener("change", () => slide?.cancel());

function moveIndicator(tab) {
  if (indicator.parentElement === tab) return;
  const previous = indicator.getBoundingClientRect();
  slide?.cancel();
  tab.append(indicator);
  if (!previous.width || reducedMotion.matches || !indicator.animate) return;
  const next = indicator.getBoundingClientRect();
  if (!next.width) return;
  slide = indicator.animate(
    [
      {
        transform: `translateX(${previous.left - next.left}px) scaleX(${previous.width / next.width})`,
      },
      { transform: "none" },
    ],
    { duration: 300, easing: "cubic-bezier(.35, 0, .2, 1)" },
  );
}

let sugarActive = false;
function selectTool(sweet) {
  toast("");
  sugarActive = sweet;
  $("passIntro").inert = $("passwordPanel").inert = sweet;
  $("sugarIntro").inert = $("sugarPanel").inert = !sweet;
  $(sweet ? "sugarLink" : "passLink").setAttribute("aria-current", "page");
  $(sweet ? "passLink" : "sugarLink").removeAttribute("aria-current");
  moveIndicator($(sweet ? "sugarLink" : "passLink"));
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
