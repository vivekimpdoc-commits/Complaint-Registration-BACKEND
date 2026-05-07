const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve Frontend Static Files
app.use(express.static(path.join(__dirname, '..', 'ts-projectone')));

// Basic Route
app.get('/api', (req, res) => {
    res.send('Complaint Registration Backend API is running!');
});


// Registration Route
app.post('/register', (req, res) => {
    const { name, email, password } = req.body;
    console.log('Received registration request:', { name, email });

    // Here you would normally save to a database
    if (name && email && password) {
        res.status(201).json({
            message: 'User registered successfully!',
            user: { name, email }
        });
    } else {
        res.status(400).json({ message: 'All fields are required.' });
    }
});

// Error Handling Middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Internal Server Error' });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});