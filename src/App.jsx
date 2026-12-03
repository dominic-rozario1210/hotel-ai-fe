
import { useState } from "react";
import axios from "axios";

import ChatHeader from "./components/ChatHeader";
import ChatMessages from "./components/ChatMessages";
import ChatInput from "./components/ChatInput";

import "./App.css";

const API_URL = `${import.meta.env.VITE_API_URL}/api/ai/chat`;

function App() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async (question) => {
    // Display user's question immediately
    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: question,
      },
    ]);

    setLoading(true);

    try {
      const response = await axios.post(API_URL, {
        question,
      });

      // Display Gemini's response
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: response.data.answer,
        },
      ]);
    } catch (error) {
      console.error("Chat API Error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            error.response?.data?.message ||
            "Sorry, something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <div className="chat-container">
        <ChatHeader />

        <ChatMessages
          messages={messages}
          loading={loading}
        />

        <ChatInput
          onSend={handleSend}
          loading={loading}
        />
      </div>
    </div>
  );
}

export default App;
