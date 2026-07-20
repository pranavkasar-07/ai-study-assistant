import { useEffect, useState } from "react";
import axios from "axios";

const API_BASE_URL = "https://ai-study-assistant-backend-production.up.railway.app";

function Sidebar({ clearChat }) {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/api/ai/history`
      );
      setHistory(response.data);
    } catch (error) {
      console.error("Error fetching history:", error);
    }
  };

  const deleteHistory = async () => {
    try {
      await axios.delete(
        `${API_BASE_URL}/api/ai/history`
      );

      setHistory([]);
      clearChat();
    } catch (error) {
      console.error("Error deleting history:", error);
    }
  };

  return (
    <div className="sidebar">
      <h2>AI Study</h2>

      <button
        className="new-chat-btn"
        onClick={clearChat}
      >
        + New Chat
      </button>

      <button
        className="delete-btn"
        onClick={deleteHistory}
      >
        Delete History
      </button>

      <div className="sidebar-items">
        {history.map((chat) => (
          <div key={chat.id} className="history-item">
            <p>
              {(chat.question || "").length > 30
                ? chat.question.substring(0, 30) + "..."
                : chat.question}
            </p>

            <small>
              {chat.createdAt
                ? new Date(chat.createdAt).toLocaleString()
                : ""}
            </small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;