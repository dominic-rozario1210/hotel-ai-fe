import { useState } from "react";
import { Send } from "lucide-react";

const ChatInput = ({ onSend, loading }) => {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const question = input.trim();

    if (!question || loading) return;

    onSend(question);
    setInput("");
  };

  return (
    <form className="chat-input-container" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Ask anything about Grand Azure Hotel..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        disabled={loading}
      />

      <button
        type="submit"
        disabled={!input.trim() || loading}
        aria-label="Send message"
      >
        <Send size={19} />
      </button>
    </form>
  );
};

export default ChatInput;