function page(result = '', weight = '', height = '') {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>BMI Calculator</title>
    <link rel="stylesheet" href="/style.css">
</head>
<body>
    <main>
        <h1>BMI Calculator</h1>
        <form method="post" action="/calculate-bmi">
            <label for="weight">Weight (kg)</label>
            <input id="weight" name="weight" type="number" value="${weight}"
                   placeholder="e.g. 70" min="0.01" step="any" required>

            <label for="height">Height (m)</label>
            <input id="height" name="height" type="number" value="${height}"
                   placeholder="e.g. 1.75" min="0.01" step="any" required>

            <button type="submit">Calculate BMI</button>
        </form>
        ${result}
    </main>
</body>
</html>`;
}

module.exports = page;
