const checkbox = document.getElementById(`checkbox`);
const visabtn = document.getElementById(`visabtn`);
const masterbtn = document.getElementById(`masterbtn`);
const paypalbtn = document.getElementById(`paypalbtn`);
const mybtn = document.getElementById(`mybtn`);
const myp = document.getElementById(`myp`);
const myp2 = document.getElementById(`myp2`);
mybtn.onclick = function () {
  if (checkbox.checked) {
    myp.textContent = `You are subscribed`;
  } else {
    myp.textContent = `You are Not subscribed`;
  }
  if (visabtn.checked) {
    myp2.textContent = `You are paying with Visa`;
  } else if (masterbtn.checked) {
    myp2.textContent = `You are paying with Mastercard `;
  } else if (paypalbtn.checked) {
    myp2.textContent = `You are paying with Paypal `;
  } else {
    myp2.textContent = `You must select a  payment method`;
  }
};
