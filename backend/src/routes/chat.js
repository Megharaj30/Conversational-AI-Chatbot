// src/routes/chat.js
// Defines the /api/chat endpoint that the frontend will call

const express = require('express');
const router = express.Router();
const { sendMessageToOpenRouter } = require('../services/openrouterClient');

// POST /api/chat
// Expected body: { message: string, conversation?: [{ role, content }] }
router.post('/', async (req, res) => {
  try {
    const { message, conversation } = req.body;

    // Basic validation: message must exist and be a non-empty string
    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({
        error: 'Invalid request. "message" field is required and must be a non-empty string.'
      });
    }

    // Call service that talks to OpenRouter API
    const reply = await sendMessageToOpenRouter(message, conversation || []);

    // Respond back to frontend with clean JSON
    return res.json({
      reply,
      // conversationId: 'optional-future-feature'
    });
  } catch (error) {
    console.error('❌ Error in /api/chat route:', error.message);

    // Do not leak internal details to the client
    return res.status(500).json({
      error: 'Sorry, something went wrong while contacting the AI. Please try again.'
    });
  }
});

module.exports = router;
