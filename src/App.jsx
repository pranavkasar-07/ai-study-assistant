import { useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import Sidebar from "./components/Sidebar";
import "./App.css";

const API_BASE_URL = "https://ai-study-assistant-backend-production.up.railway.app";

function App() {
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const askAI = async () => {
    if (!prompt.trim()) return;

    const question = prompt;

    setMessages((prev) => [
      ...prev,
      {
        type: "user",
        text: question,
      },
    ]);

    setPrompt("");
    setLoading(true);

    try {
      const response = await axios.get(
        `${API_BASE_URL}/api/ai/ask`,
        {
          params: {
            prompt: question,
          },
        }
      );

      setMessages((prev) => [
        ...prev,
        {
          type: "ai",
          text: response.data,
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          type: "ai",
          text: "Unable to connect to AI server.",
        },
      ]);
    }

    setLoading(false);
  };

  const clearChat = () => {
    setMessages([]);
  };

  return (
    <div className="container">
      <Sidebar clearChat={clearChat} />

      <div className="app">
        <h1>AI Study Assistant</h1>

        <div className="chat-box">
          {messages.length === 0 && (
            <div className="welcome">
              Ask any study-related question.
            </div>
          )}

          {messages.map((msg, index) => (
            <div
              key={index}
              className={msg.type === "user" ? "message user" : "message ai"}
            >
              <strong>{msg.type === "user" ? "You" : "AI"}</strong>

              {msg.type === "ai" ? (
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              ) : (
                <p>{msg.text}</p>
              )}
            </div>
          ))}

          {loading && (
            <div className="message ai">
              <strong>AI</strong>
              <p>🤖 AI is thinking...</p>
            </div>
          )}
        </div>

        <div className="input-area">
          <input
            type="text"
            placeholder="Ask anything about your studies..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                askAI();
              }
            }}
          />

          <button onClick={askAI}>Ask AI</button>
        </div>
      </div>
    </div>
  );
}

export default App;