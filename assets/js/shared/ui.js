const $ = (id) => document.getElementById(id);
function icon(name) {
  if (!Object.hasOwn(lucideIcons, name)) throw new Error("Unknown Lucide icon: " + name);
  return lucideIcons[name];
}

for (const element of document.querySelectorAll("[data-lucide]")) {
  element.innerHTML = icon(element.dataset.lucide);
}

let timer;
function toast(message) {
  clearTimeout(timer);
  $("toast").textContent = message;
  if (message) timer = setTimeout(() => ($("toast").textContent = ""), 2800);
}
