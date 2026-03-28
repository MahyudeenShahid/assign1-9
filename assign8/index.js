const express = require('express');
const userRoutes = require('./routes/userRoutes');

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware to parse incoming JSON data (essential for POST and PUT requests)
app.use(express.json());

// Main application routes
app.use('/api/users', userRoutes);

// Root endpoint just to verify the server is running
app.get('/', (req, res) => {
    res.send('Welcome to the User Management REST API.');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
