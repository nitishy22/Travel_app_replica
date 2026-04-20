import { useState } from "react";
import "./Chatbot.css";

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hi 👋 How can I help you today?" },
  ]);
  const [input, setInput] = useState("");

  const send = async () => {
    const text = input.trim();
    if (!text) return;

    setMessages((m) => [...m, { sender: "user", text }]);
    setInput("");

    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      const data = await res.json();

      setMessages((m) => [...m, { sender: "bot", text: data.reply }]);
    } catch {
      setMessages((m) => [
        ...m,
        { sender: "bot", text: "⚠️ Server not responding." },
      ]);
    }
  };

  const onKey = (e) => {
    if (e.key === "Enter") send();
  };

  return (
    <div className="chatbot-wrap">
      {/* Chat Window */}
      {open && (
        <div className="chatbot-window chatbot-fade-in">
          <div className="chatbot-header">
            <span>🤖 AI Assistant</span>
            <button onClick={() => setOpen(false)} className="chatbot-close-btn" aria-label="Close chat">
              ✖
            </button>
          </div>

          <div className="chatbot-messages">
            {messages.map((m, i) => (
              <div key={i} className={`chatbot-message-row ${m.sender === "user" ? "chatbot-message-right" : "chatbot-message-left"}`}>
                <div
                  className={`chatbot-bubble ${m.sender === "user" ? "chatbot-bubble-user" : "chatbot-bubble-bot"}`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="chatbot-input-row">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKey}
              placeholder="Type a message..."
              className="chatbot-input"
            />
            <button
              onClick={send}
              className="chatbot-send-btn"
            >
              Send
            </button>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="chatbot-fab"
      >
        💬
      </button>
    </div>
  );
}
