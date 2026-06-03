const textBox = document.getElementById(`textBox`);
const toFahrenheit = document.getElementById(`toFahrenheit`);
const toCelsius = document.getElementById(`toCelsius`);
const myp = document.getElementById(`myp`);
let temp;

function convert() {
  if (toFahrenheit.checked) {
    temp = Number(textBox.value);
    temp = (temp * 9) / 5 + 32;
    myp.textContent = temp.toFixed(1) + `°F`;
  } else if (toCelsius.checked) {
    temp = Number(textBox.value);
    temp = (temp - 32) * (5 / 9);
    myp.textContent = temp.toFixed(1) + `°C`;
  } else {
    myp.textContent = `Select a unit`;
  }
}
