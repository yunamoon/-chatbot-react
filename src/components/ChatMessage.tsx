import type { ChatMessageType } from "../App.js";
import { TbMessageChatbot } from "react-icons/tb";

const ChatMessage = ({item} : {item: ChatMessageType}) => {
    return (
      <div
        className={`message ${item.role === "model" ? "bot" : "user"}-message`}
      >
        {item.role === "model" && (
          <div className="icon-box">
            <TbMessageChatbot className="icon" />
          </div>
        )}

        <p className="message-text">{item.text}</p>
      </div>
    );
}

export default ChatMessage;