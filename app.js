
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', (req, res) => {
    res.render('dashboard', { title: 'Dashboard' });
});

app.get('/login', (req, res) => {
    res.render('login', { title: 'Login' });
});

app.get('/change-password', (req, res) => {
    res.render('change-password', { title: 'Change Password' });
});

app.get('/forms', (req, res) => {
    res.render('forms', { title: 'Forms' });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});


