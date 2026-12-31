(() => {
  const distance = $("distance");
  const liters = $("liters");
  const tank = $("tank");
  const fields = [distance, liters, tank];
  const number = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });

  function display(value, unit = "") {
    if (!Number.isFinite(value)) return "—";
    return (value > 0 && value < 0.01 ? "<0.01" : number.format(value)) + unit;
  }

  let rate, quote, price;
  let fuelType = "regular";
  for (const type of ["regular", "diesel"]) {
    $(type).onclick = () => {
      $(fuelType).setAttribute("aria-pressed", "false");
      if (fuelType !== type) savedKey = null;
      fuelType = type;
      $(type).setAttribute("aria-pressed", "true");
      showQuote();
    };
  }

  function money(value) {
    if (!Number.isFinite(value)) return "—";
    return display(value, " KHR") + (rate ? " · " + display(value / rate, " USD") : "");
  }

  function showQuote() {
    const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Phnom_Penh" });
    const active = quote && quote.effective_from <= today && today < quote.effective_to;
    const value = active ? quote[fuelType] : null;
    price = Number.isFinite(value) && value > 0 ? value : NaN;
    updateFuel();
  }

  async function readFeed(url) {
    const response = await fetch(url, { referrerPolicy: "no-referrer", signal: AbortSignal.timeout(9000) });
    if (!response.ok) throw new Error("Feed unavailable");
    return response.json();
  }

  let checked = 0;
  async function refresh() {
    if ($("fuelPanel").inert || $("tools").hidden || document.hidden) return;
    if (quote && price && new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Phnom_Penh" }) >= quote.effective_to) {
      showQuote();
      checked = 0;
    }
    if (Date.now() - checked < (price && rate ? 900000 : 60000)) return;
    checked = Date.now();
    const [fuel, fx] = await Promise.allSettled([
      readFeed("https://apigasoline.cambodroid.top/"),
      readFeed("https://open.er-api.com/v6/latest/USD"),
    ]);
    quote = fuel.value?.data?.moc_gov;
    const exchange = fx.value;
    rate = exchange?.base_code === "USD" && exchange.rates?.KHR > 0 &&
      Math.abs(Date.now() - exchange.time_last_update_unix * 1000) < 3 * 86400000
      ? exchange.rates.KHR : null;
    $("fuelRate").textContent = rate ? "1 USD ≈ " + display(rate, " KHR") : "Unavailable";
    showQuote();
  }

  new MutationObserver(refresh).observe($("fuelPanel"), { attributes: true, attributeFilter: ["inert"] });
  new MutationObserver(refresh).observe($("tools"), { attributes: true, attributeFilter: ["hidden"] });
  document.addEventListener("visibilitychange", refresh);
  setInterval(refresh, 60000);
  function updateFuel() {
    let error = "";
    for (const field of fields) {
      const invalid = !field.validity.valid || field.valueAsNumber === 0;
      field.setAttribute("aria-invalid", String(invalid));
      if (invalid && !error) {
        error = field.labels[0].textContent + " must be greater than zero.";
      }
    }

    const km = distance.valueAsNumber;
    const volume = liters.valueAsNumber;
    const efficiency = km / volume;
    const consumption = (volume / km) * 100;
    const range = efficiency * tank.valueAsNumber;
    const cost = price / efficiency;
    if (!error && distance.value && liters.value &&
        (![efficiency, consumption].every(Number.isFinite) ||
          (tank.value && !Number.isFinite(range)) || (price && !Number.isFinite(cost)))) {
      error = "Check the size of the numbers entered.";
    }
    $("fuelError").textContent = error;
    $("saveTrip").disabled = Boolean(error || !km || !volume || savedKey);
    $("saveTrip").textContent = savedKey ? "Trip saved" : "Save trip";
    $("efficiency").textContent = error ? "—" : display(efficiency, " km/L");
    $("consumption").textContent = error ? "—" : display(consumption, " L/100 km");
    $("fuelCost").textContent = error || !km || !volume ? "—" : checked && Number.isNaN(price) ? "Unavailable" : money(cost);
    $("range").textContent = error ? "—" : display(range, " km");
  }

  const prefix = "everyday.fuel.trip.";
  let savedKey;
  let trips = [];

  function loadTrips() {
    try {
      trips = Object.keys(localStorage)
        .filter(key => key.startsWith(prefix))
        .map(key => ({ ...JSON.parse(localStorage.getItem(key)), key }))
        .filter(t => Number.isFinite(t.km) && t.km > 0 && Number.isFinite(t.liters) && t.liters > 0)
        .sort((a, b) => b.date - a.date);
    } catch {
      $("saveHint").textContent = "Saved trips unavailable. Check browser storage permissions.";
      return;
    }
    if (!trips.some(t => t.key === savedKey)) savedKey = null;
    const km = trips.reduce((sum, t) => sum + t.km, 0);
    const volume = trips.reduce((sum, t) => sum + t.liters, 0);
    $("tripSummary").hidden = !trips.length;
    $("tripAverage").textContent = display(km / volume, " km/L");
    $("tripCount").textContent = trips.length + (trips.length === 1 ? " saved trip" : " saved trips")
      + " · " + display(km, " km") + " · " + display(volume, " L");
    renderTrips();
    updateFuel();
  }

  function renderTrips() {
    const list = $("tripList");
    list.replaceChildren();
    if (!$("tripHistory").open) return;
    for (const trip of trips) {
      const row = document.createElement("div");
      row.className = "row";
      const info = document.createElement("div");
      const label = document.createElement("small");
      label.textContent = new Date(trip.date).toLocaleDateString() +
        (trip.type === "diesel" ? " · Diesel" : " · Regular 92");
      info.append(label, document.createElement("br"),
        display(trip.km, " km") + " / " + display(trip.liters, " L") +
        " · " + display(trip.km / trip.liters, " km/L"));
      const remove = document.createElement("button");
      remove.className = "link";
      remove.textContent = "Delete";
      remove.onclick = () => {
        try {
          localStorage.removeItem(trip.key);
          loadTrips();
        } catch {
          toast("Could not delete trip.");
        }
      };
      row.append(info, remove);
      list.append(row);
    }
  }

  $("tripHistory").ontoggle = renderTrips;
  $("saveTrip").onclick = () => {
    const trip = {
      date: Date.now(), type: fuelType, km: distance.valueAsNumber,
      liters: liters.valueAsNumber, tank: tank.valueAsNumber,
      priceKHR: price, exchangeRate: rate,
    };
    try {
      const key = prefix + trip.date + "." + Math.random().toString(36).slice(2);
      localStorage.setItem(key, JSON.stringify(trip));
      savedKey = key;
    } catch {
      toast("Could not save trip. Check browser storage.");
      return;
    }
    loadTrips();
    toast("Trip saved");
  };
  window.addEventListener("storage", event => {
    if (!event.key || event.key.startsWith(prefix)) loadTrips();
  });
  loadTrips();

  $("fuelPanel").oninput = () => {
    savedKey = null;
    updateFuel();
  };
  $("fuelExample").onclick = () => {
    savedKey = null;
    for (const field of fields) field.value = field.placeholder;
    updateFuel();
  };
  $("fuelReset").onclick = () => {
    savedKey = null;
    for (const field of fields) field.value = "";
    updateFuel();
    distance.focus();
  };
})();
