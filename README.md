🌐 Conversational AI Chatbot
React.js • Node.js • Express.js • OpenRouter API • Vite • Tailwind CSS

A modern, production-grade AI chatbot with real-time interaction, built using a secure full-stack architecture.
This project integrates React (Vite) frontend + Node/Express backend + OpenRouter API to provide an engaging conversational AI experience.

🚀 Features
Frontend (React + Vite + Tailwind)

Clean, modern, dark UI

Responsive chat layout

Animated chat bubbles

AI typing indicator

Auto-scroll for new messages

LocalStorage message persistence

Clear chat button

Error banner with graceful fallback

Smooth UX and styling

Backend (Node.js + Express)

Secure /api/chat endpoint

Server-to-server OpenRouter request

API key stored in .env

Model easily configurable

Validated messages

Full error logging and safe client messages

🛠 Tech Stack
Frontend

React.js

Vite

Tailwind CSS (v3.4.1)

Framer Motion

Fetch API

Backend

Node.js (LTS)

Express.js

Axios

dotenv

CORS

AI Integration

OpenRouter API

Default model: openai/gpt-4o-mini

📁 Folder Structure
conversational-ai-chatbot/
  ├── backend/
  │   ├── src/
  │   │   ├── index.js
  │   │   ├── routes/chat.js
  │   │   └── services/openrouterClient.js
  │   └── .env
  └── frontend/
      ├── src/
      │   ├── App.jsx
      │   ├── main.jsx
      │   └── components/
      └── vite.config.js

2️⃣ Backend Setup
cd backend
npm install
cp .env.example .env
# Add your OpenRouter API key
npm run dev

3️⃣ Frontend Setup
cd ../frontend
npm install
npm run dev


Open browser:

http://localhost:5173/

🔐 Environment Variables

Create backend/.env:

OPENROUTER_API_KEY=your_api_key_here
PORT=5000

📦 API Endpoint
POST /api/chat

Request body:

{
  "message": "Hello!",
  "conversation": []
}


Response:

{
  "reply": "Hi! How can I assist you?"
}

🧠 Model Configuration

Inside openrouterClient.js:

const DEFAULT_MODEL = "openai/gpt-4o-mini";


Replace it any time.

📜 License

MIT

🏆 Project Author

Megharaj Patil
GitHub: https://github.com/Megharaj