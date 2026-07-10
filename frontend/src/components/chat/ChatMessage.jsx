const ChatMessage = ({ sender, text }) => {
  const isUser = sender === "user";

  return (
    <div
      className={`d-flex mb-3 ${
        isUser ? "justify-content-end" : "justify-content-start"
      }`}
    >
      <div
        className={`max-w-[70%] rounded-xl px-4 py-3 shadow ${
          isUser ? "bg-blue-600 text-white" : "bg-white text-gray-800 border"
        }`}
      >
        {text}
      </div>
    </div>
  );
};

export default ChatMessage;
