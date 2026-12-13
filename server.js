const express = require('express');
const page = require('./page');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Show the form.
app.get('/', (req, res) => {
    res.send(page());
});

// Calculate BMI when the form is submitted.
app.post('/calculate-bmi', (req, res) => {
    const form = req.body || {};
    const error = '<p class="red" role="alert">Enter two positive numbers.</p>';

    // Each field must have one value.
    if (typeof form.weight !== 'string' || typeof form.height !== 'string') {
        return res.status(400).send(page(error));
    }

    const weight = Number(form.weight);
    const height = Number(form.height);

    const validWeight = Number.isFinite(weight) && weight > 0;
    const validHeight = Number.isFinite(height) && height > 0;
    if (!validWeight || !validHeight) return res.status(400).send(page(error));

    const bmi = weight / (height * height);
    if (!Number.isFinite(bmi) || bmi <= 0) return res.status(400).send(page(error));

    let category;
    let color;

    if (bmi < 18.5) {
        category = 'Underweight';
        color = 'blue';
    } else if (bmi < 25) {
        category = 'Normal weight';
        color = 'green';
    } else if (bmi < 30) {
        category = 'Overweight';
        color = 'yellow';
    } else {
        category = 'Obese';
        color = 'red';
    }

    const result = `<p class="${color}">
        <strong>BMI ${bmi.toFixed(2)}</strong> ${category}
    </p>`;

    res.send(page(result, weight, height));
});

app.listen(3000, () => {
    console.log('BMI Calculator is running at http://localhost:3000');
});
