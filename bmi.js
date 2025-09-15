document.getElementById('calculateBtn').addEventListener('click', calculateBMI);

function calculateBMI() {
  const w = parseFloat(document.getElementById("weight").value);
  const h = parseFloat(document.getElementById("height").value) / 100;
  const resultEl = document.getElementById("result");

  if (w > 0 && h > 0) {
    const bmi = (w / (h * h)).toFixed(2);
    let result = "Your BMI is " + bmi + " - ";
    if (bmi < 18.5) {
      result += "Underweight";
    } else if (bmi < 24.9) {
      result += "Normal";
    } else if (bmi < 29.9) {
      result += "Overweight";
    } else {
      result += "Obese";
    }
    resultEl.innerText = result;
  } else {
    resultEl.innerText = "Please enter valid weight and height.";
  }
}