import api from "../api/axios";

export const sendMessage = async (question) => {
  try {
    const response = await api.post("chatbot/chat/", {
      question,
    });

    return response.data;
  } catch (error) {
    console.error("Chat Error:", error);
    throw error;
  }
};

export const getChatHistory = async () => {
  try {
    const response = await api.get("chatbot/history/");
    return response.data;
  } catch (error) {
    console.error("History Error:", error);
    throw error;
  }
};