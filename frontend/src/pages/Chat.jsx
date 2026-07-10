import { useEffect, useRef, useState } from "react";

import ChatHeader from "../components/chat/ChatHeader";
import ChatMessage from "../components/chat/ChatMessage";
import ChatInput from "../components/chat/ChatInput";
import EmptyChat from "../components/chat/EmptyChat";
import TypingIndicator from "../components/chat/TypingIndicator";

import { sendMessage, getChatHistory } from "../services/chatService";

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef(null);

  // Scroll to bottom whenever messages change
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  // Load previous chat history
  useEffect(() => {
    const loadHistory = async () => {
      try {
        const response = await getChatHistory();

        if (response.success) {
          const history = [];

          response.data.forEach((chat) => {
            history.push({
              sender: "user",
              text: chat.question,
            });

            history.push({
              sender: "ai",
              text: chat.response,
            });
          });

          setMessages(history);
        }
      } catch (error) {
        console.error("Unable to load history", error);
      }
    };

    loadHistory();
  }, []);

  // Send message
  const handleSendMessage = async (question) => {
    if (!question.trim()) return;

    // Add user message immediately
    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text: question,
      },
    ]);

    setLoading(true);

    try {
      const response = await sendMessage(question);

      if (response.success) {
        setMessages((prev) => [
          ...prev,
          {
            sender: "ai",
            text: response.data.response,
          },
        ]);
      }
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "Sorry, something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="d-flex flex-column"
      style={{ height: "calc(100vh - 70px)" }}
    >
      <ChatHeader />

      <div
        className="flex-grow-1 overflow-auto p-4"
        style={{ background: "#f5f7fa" }}
      >
        {messages.length === 0 ? (
          <EmptyChat onQuestionClick={handleSendMessage} />
        ) : (
          <>
            {messages.map((message, index) => (
              <ChatMessage
                key={index}
                sender={message.sender}
                text={message.text}
              />
            ))}

            {loading && <TypingIndicator />}

            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      <ChatInput onSend={handleSendMessage} loading={loading} />
    </div>
  );
};

export default Chat;
