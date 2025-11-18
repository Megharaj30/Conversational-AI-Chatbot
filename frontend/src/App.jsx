import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import ChatWindow from "./components/ChatWindow";
import ChatInput from "./components/ChatInput";
import Footer from "./components/Footer";

export default function App() {
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem("chatMessages");
    return saved ? JSON.parse(saved) : [];
  });

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Save messages to localStorage
  useEffect(() => {
    localStorage.setItem("chatMessages", JSON.stringify(messages));
  }, [messages]);

  async function sendMessage() {
    if (!input.trim()) return;

    setError("");

    const userMessage = {
      id: Date.now(),
      role: "user",
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage.content,
          conversation: messages,
        }),
      });

      const data = await res.json();

      if (res.ok && data.reply) {
        const aiMessage = {
          id: Date.now() + 1,
          role: "assistant",
          content: data.reply,
        };
        setMessages((prev) => [...prev, aiMessage]);
      } else {
        setError(data.error || "Unknown error occurred.");
      }
    } catch (err) {
      console.error(err);
      setError("Network error. Please try again.");
    }

    setLoading(false);
  }

  function clearChat() {
    setMessages([]);
    localStorage.removeItem("chatMessages");
  }

  return (
    <div className="h-screen flex flex-col bg-gray-900 text-white">
      <Header onClear={clearChat} />

      {error && (
        <div className="text-red-400 text-center py-1 bg-red-950">
          {error}
        </div>
      )}

      <ChatWindow messages={messages} loading={loading} />

      <ChatInput
        input={input}
        setInput={setInput}
        onSend={sendMessage}
        loading={loading}
      />
      <Footer />

    </div>

  );

}
