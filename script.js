const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let input = "";
let resultShown = false;

function updateDisplay(value) {
  display.textContent = value || "0";
}

function handleInput(value) {
  if (value === "C") {
    input = "";
  } else if (value === "←") {
    input = input.slice(0, -1);
  } else if (value === "=") {
    try {
      input = eval(input).toString();
      resultShown = true;
    } catch {
      input = "Error";
    }
  } else {
    if (resultShown && !isNaN(value)) {
      input = value;
    } else {
      input += value;
    }
    resultShown = false;
  }
  updateDisplay(input);
}

buttons.forEach((btn) => {
  btn.onclick = () => handleInput(btn.dataset.value);
});
