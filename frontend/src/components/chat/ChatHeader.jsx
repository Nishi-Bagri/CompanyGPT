import { Bot } from "lucide-react";

const ChatHeader = () => {
  return (
    <div className="bg-white border-bottom p-3 d-flex justify-content-between align-items-center shadow-sm">
      <div className="d-flex align-items-center">
        <div
          className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center"
          style={{ width: "50px", height: "50px" }}
        >
          <Bot size={24} />
        </div>

        <div className="ms-3">
          <h5 className="mb-0">SYRA</h5>
          <small className="text-success">● Online</small>
        </div>
      </div>
    </div>
  );
};

export default ChatHeader;