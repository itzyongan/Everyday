const toolMenu = $("toolMenu");
const toolTrigger = toolMenu.querySelector("summary");
const menuToggle = $("menuToggle");
const mobileNav = matchMedia("(max-width: 860px)");
const header = document.querySelector("header");
const navigation = $("siteNav");
const toolLinks = toolMenu.querySelector(".tool-links");
const hoverNav = matchMedia("(hover: hover) and (pointer: fine)");
let closeTimer;
let mousePress = false;

function closeNavigation() {
  clearTimeout(closeTimer);
  toolMenu.open = false;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Menu");
}
menuToggle.onclick = () => {
  if (menuToggle.getAttribute("aria-expanded") === "true") closeNavigation();
  else {
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close menu");
    toolMenu.open = true;
    navigation.scrollTop = 0;
  }
};
mobileNav.addEventListener("change", closeNavigation);
function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 4);
}
window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

for (const area of [toolTrigger, toolLinks]) {
  area.onpointerenter = (event) => {
    if (mobileNav.matches || !hoverNav.matches || event.pointerType !== "mouse") return;
    clearTimeout(closeTimer);
    toolMenu.open = true;
  };
  area.onpointerleave = (event) => {
    if (mobileNav.matches || !hoverNav.matches || event.pointerType !== "mouse") return;
    clearTimeout(closeTimer);
    closeTimer = setTimeout(() => {
      if (!toolLinks.matches(":focus-within")) toolMenu.open = false;
    }, 140);
  };
}
toolTrigger.onpointerdown = (event) => { mousePress = event.pointerType === "mouse"; };
toolTrigger.onclick = (event) => {
  clearTimeout(closeTimer);
  if (mousePress && event.detail) {
    event.preventDefault();
    toolMenu.open = true;
  }
  mousePress = false;
};
toolTrigger.onkeydown = (event) => {
  if (event.key !== "ArrowDown") return;
  event.preventDefault();
  clearTimeout(closeTimer);
  toolMenu.open = true;
  toolLinks.querySelector("a").focus();
};
for (const event of ["pointerdown", "focusin"]) {
  document.addEventListener(event, ({ target }) => {
    if (mobileNav.matches ? !navigation.contains(target) && !menuToggle.contains(target)
                          : !toolMenu.contains(target)) closeNavigation();
  });
}
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !toolMenu.open) return;
  closeNavigation();
  (mobileNav.matches ? menuToggle : toolTrigger).focus();
});
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a, button")) closeNavigation();
});

// Carry a single FAQ request across pages without adding a fragment to the URL.
const faq = $("faq");
const faqRequest = "everyday-open-faq";
function showFaq() {
  faq.focus({ preventScroll: true });
  faq.scrollIntoView({ block: "start" });
}
if (faq) {
  window.addEventListener("pageshow", () => {
    try {
      if (!sessionStorage.getItem(faqRequest)) return;
      sessionStorage.removeItem(faqRequest);
    } catch { return; }
    requestAnimationFrame(showFaq);
  });
}

let previewScroll;
function scrollToPreviews() {
  previewScroll?.abort();
  const previews = $("tool-previews");
  previews.focus({ preventScroll: true });
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    previews.scrollIntoView({ behavior: "instant" });
    return;
  }

  // Use layout coordinates so the cards' entrance animation can't shift the target.
  const start = window.scrollY;
  const margin = parseFloat(getComputedStyle(previews).scrollMarginTop);
  const distance = previews.offsetTop - margin - start;
  const duration = Math.min(480, 270 + Math.abs(distance) * 0.3);
  const controller = new AbortController();
  previewScroll = controller;
  const cancel = () => controller.abort();
  for (const type of ["wheel", "touchstart", "pointerdown", "keydown", "pagehide"]) {
    window.addEventListener(type, cancel, { passive: true, signal: controller.signal });
  }
  const started = performance.now();
  function step(now) {
    if (controller.signal.aborted) return;
    const progress = Math.min(1, Math.max(0, (now - started) / duration));
    const eased = (1 - Math.cos(Math.PI * progress)) / 2;
    window.scrollTo({ top: start + distance * eased, behavior: "instant" });
    if (progress < 1) requestAnimationFrame(step);
    else cancel();
  }
  requestAnimationFrame(step);
}

document.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || event.defaultPrevented ||
      event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  if (link.getAttribute("href") === "#tool-previews") {
    event.preventDefault();
    scrollToPreviews();
    return;
  }
  if (link.hasAttribute("data-faq")) {
    if (faq) {
      event.preventDefault();
      showFaq();
    } else {
      try { sessionStorage.setItem(faqRequest, "1"); } catch {}
    }
    return;
  }
  // Keep entered values when the current page is selected again.
  if (link.href === location.href) {
    event.preventDefault();
    window.scrollTo(0, 0);
  }
});
window.addEventListener("pageshow", closeNavigation);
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
  document.querySelectorAll(".tool-grid, .home-section, .support, .home-footer, #directory section")
    .forEach(section => entrances.observe(section));
}
