// =========================
// DOM ELEMENTS
// =========================

const display = document.getElementById("display");

const numberButtons = document.querySelectorAll("[data-number]");
const operationButtons = document.querySelectorAll("[data-operation]");

const equalsButton = document.querySelector("[data-action='equals']");
const resetButton = document.querySelector("[data-action='reset']");
const deleteButton = document.querySelector("[data-action='delete']");

const themeInput = document.querySelector(".theme-input");

// =========================
// APPLICATION STATE
// =========================

const calculator = {
  currentOperand: "",
  previousOperand: "",
  operation: "",
  shouldResetScreen: false,
};

// =========================
// CONSTANTS
// =========================

const THEME_STORAGE_KEY = "theme";
const THEME_CLASSES = ["theme-1", "theme-2", "theme-3"];

// =========================
// RENDER FUNCTIONS
// =========================

function renderDisplay() {
  display.textContent = calculator.currentOperand || "0";
}

// =========================
// CALCULATOR FUNCTIONS
// =========================

function appendNumber(number) {
  const hasDecimal = calculator.currentOperand.includes(".");
  const shouldReplaceDisplay =
    calculator.currentOperand === "0" || calculator.shouldResetScreen;

  if (number === "." && hasDecimal) return;

  if (shouldReplaceDisplay) {
    calculator.currentOperand = number;
    calculator.shouldResetScreen = false;
  } else {
    calculator.currentOperand += number;
  }

  renderDisplay();
}

function chooseOperation(operation) {
  if (calculator.currentOperand === "") return;

  calculator.previousOperand = calculator.currentOperand;
  calculator.operation = operation;
  calculator.currentOperand = "";

  renderDisplay();
}

function calculate() {
  if (calculator.previousOperand === "" || calculator.currentOperand === "") {
    return;
  }

  const previous = Number(calculator.previousOperand);
  const current = Number(calculator.currentOperand);

  let result;

  switch (calculator.operation) {
    case "+":
      result = previous + current;
      break;

    case "-":
      result = previous - current;
      break;

    case "x":
      result = previous * current;
      break;

    case "/":
      result = previous / current;
      break;

    default:
      return;
  }

  calculator.currentOperand = formatResult(result);
  calculator.previousOperand = "";
  calculator.operation = "";
  calculator.shouldResetScreen = true;

  renderDisplay();
}

function formatResult(result) {
  if (!Number.isFinite(result)) {
    return "Error";
  }

  return Number.isInteger(result)
    ? result.toString()
    : parseFloat(result.toFixed(8)).toString();
}

function resetCalculator() {
  calculator.currentOperand = "";
  calculator.previousOperand = "";
  calculator.operation = "";
  calculator.shouldResetScreen = false;

  renderDisplay();
}

function deleteNumber() {
  if (calculator.shouldResetScreen) {
    resetCalculator();
    return;
  }

  calculator.currentOperand = calculator.currentOperand.slice(0, -1);

  if (calculator.currentOperand === "") {
    calculator.currentOperand = "0";
  }

  renderDisplay();
}

// =========================
// THEME FUNCTIONS
// =========================

function applyTheme(theme) {
  document.body.classList.remove(...THEME_CLASSES);
  document.body.classList.add(`theme-${theme}`);
}

function saveTheme(theme) {
  localStorage.setItem(THEME_STORAGE_KEY, theme);
}

function loadSavedTheme() {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);

  if (!savedTheme) return;

  themeInput.value = savedTheme;
  applyTheme(savedTheme);
}

// =========================
// EVENT LISTENERS
// =========================

numberButtons.forEach((button) => {
  button.addEventListener("click", () => {
    appendNumber(button.dataset.number);
  });
});

operationButtons.forEach((button) => {
  button.addEventListener("click", () => {
    chooseOperation(button.dataset.operation);
  });
});

equalsButton.addEventListener("click", calculate);
resetButton.addEventListener("click", resetCalculator);
deleteButton.addEventListener("click", deleteNumber);

themeInput.addEventListener("input", () => {
  const selectedTheme = themeInput.value;

  applyTheme(selectedTheme);
  saveTheme(selectedTheme);
});

// =========================
// INITIALIZATION
// =========================

renderDisplay();
loadSavedTheme();
