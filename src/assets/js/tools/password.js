const pw = $("pw");
function reveal(show) {
  pw.type = show ? "text" : "password";
  $("eye").ariaLabel = show ? "Hide password" : "Show password";
  $("eye").firstElementChild.innerHTML = icon(show ? "eye-off" : "eye");
}
$("eye").onclick = () => {
  reveal(pw.type === "password");
  pw.focus();
};
// Load the local dictionary once. Read the current field on completion so a
// late response never restores a cleared password or scores an older input.
let loading = false;
function loadEstimator() {
  if (loading || window.zxcvbn) return;
  loading = true;
  const script = document.createElement("script");
  script.src = "/assets/vendor/zxcvbn/zxcvbn.js";
  script.onload = () => {
    loading = false;
    if (pw.value && window.zxcvbn) evaluatePassword();
  };
  script.onerror = () => {
    loading = false;
    script.remove();
    if (pw.value) $("rating").textContent = "Unavailable";
  };
  document.head.append(script);
}
pw.addEventListener("focus", loadEstimator);

function evaluatePassword() {
  const n = Array.from(pw.value).length;
  $("count").textContent = n + " character" + (n === 1 ? "" : "s");
  $("copy").disabled = !n;
  if (n && !window.zxcvbn) {
    $("rating").textContent = "Checking…";
    loadEstimator();
    return;
  }
  const result = n ? window.zxcvbn(pw.value) : null;
  const score = result ? result.score + 1 : 0;
  $("rating").textContent = ["—", "Very weak", "Weak", "Fair", "Strong", "Very strong"][score];
  $("meter").style.setProperty(
    "--score",
    ["", "#f65545", "#ff8451", "#ffb41c", "#7dc993", "#38bb88"][score],
  );
  Array.from($("meter").children).forEach((bar, i) => bar.classList.toggle("on", i < score));
  $("time").textContent = result
    ? result.crack_times_display.offline_fast_hashing_1e10_per_second
    : "—";
}
pw.oninput = evaluatePassword;
$("generate").onclick = () => {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@";
  pw.value = Array.from(crypto.getRandomValues(new Uint8Array(20)), (x) => alphabet[x % 64]).join(
    "",
  );
  reveal(false);
  evaluatePassword();
};
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText(pw.value);
    toast("Password copied");
  } catch {
    pw.select();
    toast("Copy unavailable. Use your device’s copy command.");
  }
};
function clearPassword() {
  pw.value = "";
  reveal(false);
  evaluatePassword();
}
window.addEventListener("pagehide", clearPassword);
