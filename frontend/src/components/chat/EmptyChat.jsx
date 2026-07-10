import { Bot } from "lucide-react";
import SuggestedQuestions from "./SuggestedQuestions";

const EmptyChat = ({ onQuestionClick }) => {
  return (
    <div
      className="d-flex flex-column justify-content-center align-items-center h-100 text-center"
    >
      <div
        className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center mb-3"
        style={{
          width: "80px",
          height: "80px",
        }}
      >
        <Bot size={36} />
      </div>

      <h3>Hi, I'm SYRA 👋</h3>

      <p className="text-muted">
        Your AI Assistant for CompanyGPT.
        <br />
        Ask me anything about company policies, HR, IT support, or procedures.
      </p>

      <SuggestedQuestions onSelect={onQuestionClick} />
    </div>
  );
};

export default EmptyChat;