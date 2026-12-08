let budget = 100;
let product = 67;

if (budget >= product) {
  document.getElementById("resultaat").textContent = "U heeft genoeg geld!";
} else {
  document.getElementById("resultaat").textContent = "Helaas, te weinig geld";
}