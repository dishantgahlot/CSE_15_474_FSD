const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Serve static files from public folder (for CSS, JS, images)
app.use(express.static(path.join(__dirname, 'public')));

// Route: Home page
app.get('/', (req, res) => {
    fs.readFile(path.join(__dirname, 'views', 'index.html'), 'utf8', (err, data) => {
        if (err) {
            console.error('Error reading index.html:', err);
            return res.status(500).send('Internal Server Error');
        }
        res.send(data);
    });
});

// Route: About page
app.get('/about', (req, res) => {
    fs.readFile(path.join(__dirname, 'views', 'about.html'), 'utf8', (err, data) => {
        if (err) {
            console.error('Error reading about.html:', err);
            return res.status(500).send('Internal Server Error');
        }
        res.send(data);
    });
});

// Route: Contact page
app.get('/contact', (req, res) => {
    fs.readFile(path.join(__dirname, 'views', 'contact.html'), 'utf8', (err, data) => {
        if (err) {
            console.error('Error reading contact.html:', err);
            return res.status(500).send('Internal Server Error');
        }
        res.send(data);
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).send('<h1>404 - Page Not Found</h1>');
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log('Routes available:');
    console.log('  GET /       - Home page');
    console.log('  GET /about  - About page');
    console.log('  GET /contact - Contact page');
});