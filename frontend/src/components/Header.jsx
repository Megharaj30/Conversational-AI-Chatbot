import React from "react";

export default function Header({ onClear }) {
  return (
    <header className="w-full bg-gray-800 py-4 px-6 shadow-md flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-white">
          Conversational AI Chatbot
        </h1>
        <p className="text-sm text-gray-400 mt-1">
          Powered by Unknown Engineer
        </p>
      </div>

      <button
        onClick={onClear}
        className="px-4 py-2 bg-red-600 hover:bg-red-700 transition rounded-lg text-white shadow"
      >
        Clear Chat
      </button>
    </header>
  );
}
