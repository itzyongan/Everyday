let food = false;
const grams = $("grams"),
  amount = $("amount");
const format = (x) => (x > 0 && x < 0.1 ? "<0.1" : Number(x.toFixed(1)).toLocaleString("en-US"));
function calculate() {
  const invalid =
    [grams, amount].some((el) => !el.validity.valid) || (food && grams.valueAsNumber > 100);
  const value = (grams.valueAsNumber * amount.valueAsNumber) / 100;
  const valid = !invalid && Number.isFinite(value) && value <= 1e12;
  const total = valid ? Number(value.toPrecision(14)) : 0;
  $("error").textContent = invalid
    ? "Use non-negative numbers" + (food ? " and at most 100 g of sugar per 100 g." : ".")
    : !valid && grams.value && amount.value
      ? "Enter smaller amounts."
      : "";
  $("result").textContent = valid ? format(total) + " g" : "—";
  $("spoons").textContent = valid ? "≈ " + format(total / 4) + " teaspoons" : "";
  $("limits").innerHTML = "";
  for (const [name, limit] of [
    ["Women", 25],
    ["Men", 36],
  ]) {
    const line = document.createElement("div");
    line.className = "row" + (valid && total > limit ? " over" : "");
    const diff = Number(Math.abs(total - limit).toPrecision(12));
    line.innerHTML =
      "<b>" +
      name +
      " · " +
      limit +
      " g</b><span>" +
      (valid
        ? Math.round((total / limit) * 100) +
          "% · " +
          (diff ? format(diff) + " g " + (total > limit ? "over" : "below") : "at limit")
        : "—") +
      "</span>";
    $("limits").append(line);
  }
}
function mode(isFood) {
  food = isFood;
  $("drink").ariaPressed = String(!food);
  $("food").ariaPressed = String(food);
  document.querySelectorAll(".unit").forEach((el) => (el.textContent = food ? "g" : "ml"));
  grams.placeholder = food ? "60" : "10.6";
  amount.placeholder = food ? "45" : "330";
  grams.value = amount.value = "";
  calculate();
}
$("drink").onclick = () => food && mode(false);
$("food").onclick = () => !food && mode(true);
$("reset").onclick = () => mode(food);
$("example").onclick = () => {
  grams.value = grams.placeholder;
  amount.value = amount.placeholder;
  calculate();
};
grams.oninput = amount.oninput = calculate;
