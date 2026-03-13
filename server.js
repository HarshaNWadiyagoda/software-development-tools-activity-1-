const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// This allows the server to read the data sent from the HTML form
app.use(express.urlencoded({ extended: true }));

// 1. SHOW THE FORM (GET)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// 2. RECEIVE THE NAME (POST)
// This MUST be named '/greet' to match your form action
app.post('/greet', (req, res) => {
    const name = req.body.username; // This captures the name from the input
    // Redirect to the greeting page, carrying the name in the URL
    res.redirect(`/hello?name=${encodeURIComponent(name)}`);
});

// 3. DISPLAY THE GREETING (GET)
app.get('/hello', (req, res) => {
    const name = req.query.name;
    res.send(`
        <body style="background-color: #0F1021; display: flex; justify-content: center; align-items: center; min-height: 100vh; font-family: sans-serif;">
            <div style="background-color: #171932; padding: 60px; border-radius: 24px; text-align: center; width: 350px;">
                <h1 style="color: #C0ACFF; font-size: 38px;">Hello, ${name}!</h1>
                <a href="/" style="color: #898EAB; text-decoration: none; font-size: 14px;">Go Back</a>
            </div>
        </body>
    `);
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});