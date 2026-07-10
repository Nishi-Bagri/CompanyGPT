import { useState } from "react";

const ChatInput = ({ onSend, loading }) => {
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (!message.trim()) return;

    onSend(message);
    setMessage("");
  };

  return (
    <div className="bg-white border-top p-3">
      <div className="input-group">
        <input
          className="form-control"
          placeholder="Ask SYRA anything..."
          value={message}
          disabled={loading}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSubmit();
          }}
        />

        <button
          className="btn btn-primary"
          disabled={loading}
          onClick={handleSubmit}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatInput;