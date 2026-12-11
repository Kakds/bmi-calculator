const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'web')));
function renderPage(content) {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Your BMI</title>
      <link rel="stylesheet" href="/style.css">
    </head>
    <body>
      <main class="card">
        <h1>BMI Result</h1>
        ${content}
        <a href="/" class="btn">Calculate again</a>
      </main>
    </body>
    </html>
  `;
}
app.post('/calculate-bmi', (req, res) => {
  const weight = Number(req.body.weight);
  const height = Number(req.body.height);
  if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
    const errorHtml = `
      <div class="result error">
        <p class="bmi-category">Invalid input! Weight and height must be positive numbers.</p>
      </div>
    `;
    return res.status(400).send(renderPage(errorHtml));
  }

  const bmi = weight / (height * height);
  const roundedBmi = bmi.toFixed(2);

  let category = '';
  let colorClass = '';

  if (bmi < 18.5) {
    category = 'Underweight';
    colorClass = 'underweight';
  } else if (bmi < 25) {
    category = 'Normal weight';
    colorClass = 'normal';
  } else if (bmi < 30) {
    category = 'Overweight';
    colorClass = 'overweight';
  } else {
    category = 'Obese';
    colorClass = 'obese';
  }

  const resultHtml = `
    <div class="result ${colorClass}">
      <p class="bmi-value">${roundedBmi}</p>
      <p class="bmi-category">${category}</p>
      <p class="details">Weight: ${weight} kg · Height: ${height} m</p>
    </div>
  `;

  res.send(renderPage(resultHtml));
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});