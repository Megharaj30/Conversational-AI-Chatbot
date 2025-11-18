import React from "react";
import { motion } from "framer-motion";

export default function MessageBubble({ role, content }) {
  const isUser = role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex w-full my-2 ${isUser ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[75%] px-4 py-2 rounded-xl shadow 
          ${isUser ? "bg-blue-600 text-white" : "bg-gray-700 text-gray-200"}
        `}
      >
        {content}
      </div>
    </motion.div>
  );
}
