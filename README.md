Student: Assylzhan ABD
Group: SE 2512
Assignment 1 — WEB Technologies 2 (Back End)

Objective

The goal of this assignment is to learn how to use Node.js and Express, handle GET and POST requests, and calculate BMI.

Step 1. Project Setup

I created a new Node.js project using npm init -y and installed Express using npm install express.

Step 2. Server Setup

I created an Express server that runs on port 3000.

Step 3. HTML Form

I created a simple form where users enter their weight in kilograms and height in meters.

Step 4. BMI Calculation

The server receives the data using a POST request and calculates BMI using the following formula:

BMI = weight / (height * height)

Step 5. BMI Categories

The application displays four categories:

- Underweight — below 18.5
- Normal weight — from 18.5 to below 25
- Overweight — from 25 to below 30
- Obese — 30 and above

Step 6. Validation

The server checks that both values are positive numbers. If the input is incorrect, an error message appears.

Step 7. Styling

I used CSS to create a simple interface and added different colors for each BMI category.

How to Run

1. Open the project folder.
2. Run npm install.
3. Run node server.js.
4. Open http://localhost:3000 in your browser.

Conclusion

During this assignment, I learned how to create a basic Express server, work with HTML forms, handle HTTP requests and validate user input.

