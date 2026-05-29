const increase = document.getElementById(`increase`);
const restart = document.getElementById(`restart`);
const decrease = document.getElementById(`decrease`);
const myLabel = document.getElementById(`myLabel`);
let count = 0;

increase.onclick = function () {
  count++;
  myLabel.textContent = count;
};
decrease.onclick = function () {
  if (count > 0) {
    count--;
    myLabel.textContent = count;
  }
};
restart.onclick = function () {
  count = 0;
  myLabel.textContent = count;
};

document.addEventListener(`keydown`, keyFunctionality);

function keyFunctionality(e) {
  if (e.key === `i` || e.key === `I`) {
    increase.onclick();
  } else if (e.key === `d` || e.key === `D`) {
    decrease.onclick();
  } else if (e.key === `r` || e.key === `R`) {
    restart.onclick();
  }
}
