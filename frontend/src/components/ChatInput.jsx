import React from "react";
import { motion } from "framer-motion";

export default function ChatInput({ input, setInput, onSend, loading }) {
  function handleKeyPress(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  }

  return (
    <div className="w-full flex items-center gap-2 bg-gray-800 p-4">
      <textarea
        className="w-full bg-gray-700 text-white p-3 rounded-lg resize-none h-16 outline-none"
        placeholder="Type your message..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyPress}
        disabled={loading}
      ></textarea>

      <motion.button
        whileTap={{ scale: 0.9 }}
        disabled={loading || !input.trim()}
        onClick={onSend}
        className={`px-4 py-3 rounded-lg font-semibold shadow 
          ${loading || !input.trim() ? "bg-gray-600" : "bg-blue-600 hover:bg-blue-700"}
          transition duration-200 text-white
        `}
      >
        Send
      </motion.button>
    </div>
  );
}
