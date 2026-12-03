import { Bot, User, Sparkles } from "lucide-react";
import ReactMarkdown from "react-markdown";

const ChatMessages = ({ messages, loading }) => {
  return (
    <div className="chat-messages">
      {messages.length === 0 && (
        <div className="welcome-message">
          <div className="welcome-icon">
            <Sparkles size={28} />
          </div>

          <h2>Welcome to Grand Azure Hotel</h2>

          <p>
            I'm your AI concierge. Ask me anything about our
            rooms, facilities, services, and hotel policies.
          </p>
        </div>
      )}

      {messages.map((message, index) => (
        <div
          key={index}
          className={`message-row ${message.role}`}
        >
          <div className="message-avatar">
            {message.role === "user" ? (
              <User size={18} />
            ) : (
              <Bot size={18} />
            )}
          </div>

          <div className="message-content">
            <span className="message-sender">
              {message.role === "user"
                ? "You"
                : "Grand Azure AI"}
            </span>

            <div className="message-bubble">
              <ReactMarkdown>{message.content}</ReactMarkdown>
            </div>
          </div>
        </div>
      ))}

      {loading && (
        <div className="message-row assistant">
          <div className="message-avatar">
            <Bot size={18} />
          </div>

          <div className="message-content">
            <span className="message-sender">Grand Azure AI</span>

            <div className="message-bubble typing-indicator">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatMessages;