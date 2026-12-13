# BMI Calculator

**Assylzhan ABD** · **SE 2512**  
WEB Technologies 2 (Back End) · Assignment 1

The goal was to practice GET and POST requests in Express. The calculator accepts weight in kilograms and height in meters. It returns the BMI and its category on the same page.

## Run locally

Open the project folder in a terminal with Node.js and npm installed.

```sh
npm ci
npm start
```

Open [localhost:3000](http://localhost:3000). Try **70 kg** and **1.75 m**. The result should be **22.86** (Normal weight). Press Ctrl+C in the terminal to stop the server.

## Assignment report

### 1. Set up the project

`npm init -y` created the project and `npm install express` added its only direct dependency.

<details>
<summary>Package settings and installation output</summary>

![Express installation and package settings](screenshots/setup.png)

</details>

### 2. Start Express

[server.js](server.js) listens on port 3000. The middleware reads form data into `req.body` and serves the CSS from the public folder.

<details>
<summary>Server code and startup output</summary>

![Express setup and startup output](screenshots/server.png)

</details>

### 3. Display the form

`GET /` returns the form from [page.js](page.js). The labels show the units, and the field names tell the server which value is the weight and which is the height.

<img src="screenshots/form.png" width="360" alt="BMI form with weight in kilograms and height in meters">

<details>
<summary>GET route and HTML form</summary>

![GET handler and input fields](screenshots/get.png)

</details>

### 4. Calculate BMI

`POST /calculate-bmi` reads the two form fields. `Number()` turns the text into numbers. Both must be finite and greater than zero. For 70 kg and 1.75 m, the calculation is `70 / (1.75 * 1.75)`. The server picks the category before rounding the result to 22.86 for display.

<details>
<summary>POST route and calculation</summary>

![Server checks and BMI formula](screenshots/post.png)

</details>

### 5. Style the result

The `if` and `else if` checks run in order. The first matching branch sets the category and color. For example, 22.86 is above 18.5 and below 25, so the result is Normal weight. [style.css](public/style.css) shows it in green.

<details>
<summary>Category limits and CSS colors</summary>

![Category checks and matching CSS](screenshots/colors.png)

</details>

### 6. Check each category

The form keeps the last two entries. For the last three tests, only the weight changes.

| Underweight · 50 kg, 1.80 m | Normal weight · 70 kg, 1.75 m |
| --- | --- |
| ![BMI 15.43](screenshots/underweight.png) | ![BMI 22.86](screenshots/normal.png) |

| Overweight · 85 kg, 1.75 m | Obese · 100 kg, 1.75 m |
| --- | --- |
| ![BMI 27.76](screenshots/overweight.png) | ![BMI 32.65](screenshots/obese.png) |

### 7. Check invalid input

The browser blocked a weight of −50 kg. Sending the same values directly to Express returned `400 Bad Request`.

| Browser warning | Server response |
| --- | --- |
| ![Browser blocks a negative weight](screenshots/browser.png) | ![Server asks for positive numbers](screenshots/validation.png) |

<details>
<summary>Direct request and HTTP response</summary>

```sh
curl -i -d "weight=-50&height=1.8" http://localhost:3000/calculate-bmi
```

![Input checks and HTTP 400 response](screenshots/request.png)

</details>

## Reflection

Testing the same input through the form and through curl showed why the server needs its own checks. The form catches mistakes early, while the server checks every request before doing the calculation.

