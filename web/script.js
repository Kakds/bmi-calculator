
const form = document.getElementById("bmi-form");
const weightInput = document.getElementById("weight");
const heightInput = document.getElementById("height");
const errorMessage = document.getElementById("error-message");

function isPositiveNumber(value) {
  if (value.trim() === "") {
    return false;
  }
  const number = Number(value);
  return Number.isFinite(number) && number > 0;
}

form.addEventListener("submit", (event) => {
  const errors = [];

  weightInput.classList.remove("invalid");
  heightInput.classList.remove("invalid");

  if (!isPositiveNumber(weightInput.value)) {
    errors.push("Weight must be a positive number.");
    weightInput.classList.add("invalid");
  }

  if (!isPositiveNumber(heightInput.value)) {
    errors.push("Height must be a positive number (in meters, e.g. 1.75).");
    heightInput.classList.add("invalid");
  }

  if (errors.length > 0) {
    event.preventDefault(); // stop the form from being sent
    errorMessage.textContent = errors.join(" ");
    alert(errors.join("\n"));
  } else {
    errorMessage.textContent = "";
  }
});