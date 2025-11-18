// src/index.js
// Main entry point for the Express server

// src/index.js
// Main entry point for the Express server

const dotenv = require('dotenv');
dotenv.config(); // Load .env BEFORE anything else

const express = require('express');
const cors = require('cors');
const chatRoutes = require('./routes/chat');

// Load environment variables from .env file


const app = express();

// Use PORT from environment or default to 5000
const PORT = process.env.PORT || 5000;

// Enable CORS (allow requests from frontend during development)
// For production you can restrict origin to your actual frontend URL.
app.use(cors());

// Parse incoming JSON bodies
app.use(express.json());

// Basic health check route
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Chatbot backend is running.' });
});

// Mount chat routes at /api/chat
app.use('/api/chat', chatRoutes);

// Start the server
app.listen(PORT, () => {
  console.log(`✅ Backend server is running on http://localhost:${PORT}`);
});
