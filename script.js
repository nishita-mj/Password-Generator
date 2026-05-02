const lengthSlider = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");
const display = document.querySelector(".display");

lengthSlider.addEventListener("input", () => {
  lengthValue.textContent = lengthSlider.value;
});

function generatePassword() {
  const length = +lengthSlider.value;
  const upper = document.getElementById("uppercase").checked;
  const lower = document.getElementById("lowercase").checked;
  const num = document.getElementById("numbers").checked;
  const sym = document.getElementById("symbols").checked;

  const upperSet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lowerSet = "abcdefghijklmnopqrstuvwxyz";
  const numSet = "0123456789";
  const symSet = "!@#$%^&*";

  let all = "";
  let password = [];

  if (upper) { all += upperSet; password.push(random(upperSet)); }
  if (lower) { all += lowerSet; password.push(random(lowerSet)); }
  if (num) { all += numSet; password.push(random(numSet)); }
  if (sym) { all += symSet; password.push(random(symSet)); }

  if (all === "") {
    display.innerText = "Select options!";
    return;
  }

  while (password.length < length) {
    password.push(random(all));
  }

  display.innerText = shuffle(password).join("");
}

function random(str) {
  return str[Math.floor(Math.random() * str.length)];
}

function shuffle(arr) {
  return arr.sort(() => Math.random() - 0.5);
}