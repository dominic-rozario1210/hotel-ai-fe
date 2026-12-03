import { Hotel, Sparkles, Circle } from "lucide-react";

const ChatHeader = () => {
  return (
    <header className="chat-header">
      <div className="hotel-brand">
        <div className="hotel-logo">
          <Hotel size={24} />
        </div>

        <div className="hotel-info">
          <h2>Grand Azure Hotel</h2>
          <p>
            <Circle size={8} fill="#22c55e" color="#22c55e" />
            AI Concierge
          </p>
        </div>
      </div>

      <div className="assistant-badge">
        <Sparkles size={15} />
        <span>AI Assistant</span>
      </div>
    </header>
  );
};

export default ChatHeader;