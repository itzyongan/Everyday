let food = false;
const grams = $("grams"),
  amount = $("amount");
const limits = Array.from(document.querySelectorAll("#limits .row"), (row) => ({
  row,
  limit: Number(row.querySelector("data").value),
  output: row.querySelector("span"),
}));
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
  for (const { row, limit, output } of limits) {
    row.classList.toggle("over", total > limit);
    if (!valid) {
      output.textContent = "—";
      continue;
    }
    const diff = Number(Math.abs(total - limit).toPrecision(12));
    const comparison = diff ? `${format(diff)} g ${total > limit ? "over" : "below"}` : "at limit";
    output.textContent = `${Math.round((total / limit) * 100)}% · ${comparison}`;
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
