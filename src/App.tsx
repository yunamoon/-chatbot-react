import { BsStars } from "react-icons/bs";
import { IoIosArrowDown } from "react-icons/io";
import { TbMessageChatbot } from "react-icons/tb";
import ChatForm from "./components/ChatForm.js";
import { useState } from "react";
import ChatMessage from "./components/ChatMessage.js";

export type ChatMessageType = {
  role: string;
  text: string;
};

const App = () => {
  const [chatHistory, setChatHistory] = useState<ChatMessageType[]>([]);
  const generageBotRes = async (history: ChatMessageType[]) => {
    const updateHistory = (text: string) => {
      setChatHistory((prev) => [
        ...prev.filter((mg) => mg.text !== "생각중..."),
        { role: "model", text },
      ]);
    };
    const contents = history.map(({ role, text }) => ({
      role,
      parts: [{ text }],
    }));

    const apiUrl = `${import.meta.env.VITE_API_URL}?key=${
      import.meta.env.VITE_GEMINI_API_KEY
    }`;

    const requestOptions: RequestInit = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ contents: contents }),
    };

    try {
      const res = await fetch(apiUrl, requestOptions);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error.message || "에러 발생");
      console.log(data);

      const botMessage = data.candidates[0].content.parts[0].text
        .replace(/\*\*(.*?)\*\*/g, "$1")
        .trim();

      updateHistory(botMessage);
    } catch (error) {
      console.log(error);
      throw error;
    }
  };
  return (
    <div className="container">
      <div className="chat-popup">
        {/* chatbot header */}
        <div className="chat-header">
          <div className="header-info">
            <div className="icon-box">
              <BsStars className="icon" />
            </div>
            <h2 className="logo-text">공도 AI 챗봇</h2>
          </div>
          <button className="button-box">
            <IoIosArrowDown className="icon" />
          </button>
        </div>

        {/* chatbot body */}
        <div className="chat-body">
          <div className="message bot-message">
            <div className="icon-box">
              <TbMessageChatbot className="icon" />
            </div>
            <p className="message-text">안녕하세요, 공도 AI 챗봇입니다.</p>
          </div>
          {chatHistory.map((item, index) => (
            <ChatMessage key={index} item={item} />
          ))}
        </div>

        {/* chatbot footer */}
        <div className="chat-footer">
          <ChatForm
            chatHistory={chatHistory}
            setChatHistory={setChatHistory}
            generageBotRes={generageBotRes}
          />
        </div>
      </div>
    </div>
  );
};

export default App;
