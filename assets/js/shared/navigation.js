const toolMenu = $("toolMenu");
const toolTrigger = toolMenu.querySelector("summary");
const menuToggle = $("menuToggle");
const mobileNav = matchMedia("(max-width: 760px)");
const header = document.querySelector("header");
let closeTimer;

function closeNavigation() {
  clearTimeout(closeTimer);
  toolMenu.open = false;
  menuToggle.setAttribute("aria-expanded", "false");
}
menuToggle.onclick = () => {
  if (menuToggle.getAttribute("aria-expanded") === "true") closeNavigation();
  else menuToggle.setAttribute("aria-expanded", "true");
};
mobileNav.addEventListener("change", closeNavigation);
function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 4);
}
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

toolMenu.onpointerenter = (event) => {
  if (mobileNav.matches || event.pointerType !== "mouse") return;
  clearTimeout(closeTimer);
  toolMenu.open = true;
};
toolMenu.onpointerleave = (event) => {
  if (mobileNav.matches || event.pointerType !== "mouse") return;
  closeTimer = setTimeout(() => {
    if (!toolMenu.querySelector(".tool-links").contains(document.activeElement)) toolMenu.open = false;
  }, 150);
};
toolTrigger.onclick = (event) => {
  if (!mobileNav.matches && event.pointerType === "mouse") {
    event.preventDefault();
    toolMenu.open = true;
  }
};
toolTrigger.onkeydown = (event) => {
  if (event.key !== "ArrowDown") return;
  event.preventDefault();
  toolMenu.open = true;
  $("passLink").focus();
};
for (const event of ["pointerdown", "focusin"]) {
  document.addEventListener(event, ({ target }) => {
    if (!toolMenu.contains(target)) toolMenu.open = false;
    if (!$("siteNav").contains(target) && !menuToggle.contains(target)) closeNavigation();
  });
}
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (toolMenu.open) {
    toolMenu.open = false;
    toolTrigger.focus();
  } else if (menuToggle.getAttribute("aria-expanded") === "true") {
    closeNavigation();
    menuToggle.focus();
  }
});
for (const link of $("siteNav").querySelectorAll("a")) link.onclick = closeNavigation;
window.addEventListener("pageshow", closeNavigation);
if (location.protocol === "file:") {
  for (const link of document.querySelectorAll('a[href^="tools/"], a[href="../tools/"]')) link.href = link.href.replace("/tools/", "/tools/index.html");
}

// Animate each section once without hiding content while scripts load.
if ("IntersectionObserver" in window && matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const entrances = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      entry.target.classList.add("enter-view");
      entry.target.addEventListener("animationend", () => entry.target.classList.remove("enter-view"), { once: true });
    }
  });
  document.querySelectorAll(".products, .home-section, .support, .home-footer, #directory section")
    .forEach(section => entrances.observe(section));
}
