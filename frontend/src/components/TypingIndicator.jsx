import React from "react";

export default function TypingIndicator() {
  return (
    <div className="flex items-center gap-2 text-gray-400 text-sm px-4 py-2">
      <div className="flex gap-1">
        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></span>
        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-300"></span>
      </div>
      <span className="ml-2">AI is typing…</span>
    </div>
  );
}
