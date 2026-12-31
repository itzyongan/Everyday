const tabs = { home: document.querySelector(".brand"), password: $("passLink"), sugar: $("sugarLink"), fuel: $("fuelLink") };
let currentView;
function showView(view, focus = false) {
  closeNavigation();
  if (view === currentView) return;
  if (currentView === "password") clearPassword();
  currentView = view;
  toast("");
  const home = view === "home";
  $("home").hidden = !home;
  $("tools").hidden = home;
  for (const [name, tab] of Object.entries(tabs)) {
    if (view === name) tab.setAttribute("aria-current", "page");
    else tab.removeAttribute("aria-current");
  }
  if (!home) {
    for (const name of ["password", "sugar", "fuel"]) {
      $(name + "Intro").inert = $(name + "Panel").inert = view !== name;
    }
    const notes = {
      password: "Your password stays on this device",
      sugar: "Daily limits apply to added sugar only",
      fuel: "Refill to the same level each time",
    };
    $("note").innerHTML =
      "<i>" + icon(view === "password" ? "shield-check" : "info") + "</i>" + notes[view];
  }
  if (focus) $(home ? "home" : "tools").focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "instant" });
}

// Preserve clean URLs and keep Back/Forward useful without storing user input.
function navigate(view, focus) {
  if (currentView !== view) history.pushState({ view }, "");
  showView(view, focus);
}
for (const [name, tab] of Object.entries(tabs)) tab.onclick = () => {
  navigate(name, true);
  if (name === "home") window.scrollTo(0, 0);
  else $("tools").focus({ preventScroll: true });
};
for (const link of document.querySelectorAll(".product, .tool-shortcuts a")) {
  link.onclick = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(link.hash.slice(1), true);
  };
}

// Section links must reveal the homepage before scrolling from a tool view.
for (const link of document.querySelectorAll('#siteNav a[href="#products"], #siteNav a[href="#faq"]')) {
  link.addEventListener("click", (event) => {
    if (currentView === "home" || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.pushState({ view: "home" }, "", link.hash);
    showView("home");
    document.querySelector(link.hash).scrollIntoView();
  });
}

function openShortcut() {
  const hash = location.hash.slice(1);
  if (Object.hasOwn(tabs, hash)) {
    history.replaceState({ view: hash }, "", location.href.split("#")[0]);
    showView(hash);
  } else {
    showView(Object.hasOwn(tabs, history.state?.view) ? history.state.view : "home");
  }
}
window.addEventListener("popstate", openShortcut);
window.addEventListener("hashchange", openShortcut);
openShortcut();

const dialog = document.querySelector("dialog");
$("help").onclick = () => {
  $("details").innerHTML =
    currentView === "fuel"
      ? "<p>Fill your motorcycle’s tank and reset the trip meter. At the next fill, refill to the same level. Enter the trip distance and the liters shown on the pump.</p><p>Divide kilometers by liters for km/L. Divide liters by kilometers and multiply by 100 for L/100 km.</p><p>Choose Regular 92 or Diesel. We divide the selected fuel’s Ministry price from Fuelog by km/L to calculate cost per kilometer. USD estimates use <a href='https://www.exchangerate-api.com/' target='_blank' rel='noreferrer'>ExchangeRate-API</a>. Tank size times km/L estimates full tank range. Actual range varies with riding conditions.</p><p>Save trips in this browser to see your overall average. We divide total kilometers by total liters across all saved trips. Reset clears only the current inputs.</p>"
      : currentView === "sugar"
      ? '<p>Multiply the sugar per 100 ml or 100 g by your serving size and divide by 100. One teaspoon is roughly 4 g.</p><p>For the daily comparison, enter added sugar only. Total sugar may include naturally occurring sugars. The percentages compare this serving alone with the <a href="https://www.heart.org/en/healthy-living/healthy-eating/eat-smart/sugar/how-much-sugar-is-too-much/" target="_blank" rel="noreferrer">American Heart Association guidelines</a> for adults.</p>'
      : "<p>The checker uses zxcvbn on your device to recognize common words, repeats and predictable patterns. It estimates crack time at 10 billion guesses per second. Actual times vary widely.</p><p>Try a sample instead of a real password. The generator creates 20 random characters. Use a unique password for each account.</p><p>Passwords are never saved by this page. Copying places the password on your clipboard.</p>";
  dialog.showModal();
};
$("close").onclick = () => dialog.close();
