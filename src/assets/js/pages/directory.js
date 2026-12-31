for (const [selector, hash] of Object.entries({
  ".brand": "",
  "#passLink": "#password",
  "#sugarLink": "#sugar",
  "#fuelLink": "#fuel",
})) {
  document.querySelector(selector).onclick = () => location.assign("../index.html" + hash);
}

const search = $("toolSearch");
function filterTools() {
  const query = search.value.trim().toLowerCase();
  let count = 0;
  for (const section of document.querySelectorAll("#directory section")) {
    const category = section.querySelector("h2").textContent.toLowerCase();
    let visible = false;
    for (const entry of section.querySelectorAll(".entries a")) {
      const text = category + " " + entry.textContent.toLowerCase();
      entry.hidden = !query.split(/\s+/).every(word => text.includes(word));
      if (!entry.hidden) {
        visible = true;
        count++;
      }
    }
    section.hidden = !visible;
  }
  $("matches").textContent = !query ? "" : count
    ? count + (count === 1 ? " tool found" : " tools found")
    : "No tools found. Try another search.";
}
search.addEventListener("input", filterTools);
window.addEventListener("pageshow", filterTools);
