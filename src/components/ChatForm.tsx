import { useRef } from "react";
import { FaArrowUp } from "react-icons/fa6";
import type { ChatMessageType } from "../App.js";
const ChatForm  = ({chatHistory, setChatHistory, generageBotRes } : {chatHistory : ChatMessageType[],  setChatHistory : (value:any)=> void , generageBotRes : (value : any) => void })  => {
const inputRef = useRef<HTMLInputElement>(null);

    const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>)   => {
    e.preventDefault()
      const userMessage = inputRef.current?.value.trim();
    if(!userMessage) return;
    setChatHistory((history: any) => [...history , {role : " user" , text : userMessage}])
     if (inputRef.current) inputRef.current.value = "";
    setTimeout(()=>  setChatHistory((history: any) => [...history , {role : "model" , text : "생각중..."}]) , 600 )

    generageBotRes([...chatHistory , {role : "user" ,text : userMessage }])
    }

    
    return ( <form className="chat-form" onSubmit={handleFormSubmit}>
                <input
                ref={inputRef}
                  type="text"
                  className="message-input"
                  placeholder="질문을 입력해주세요."
                  required
                />
                <button>
                  <FaArrowUp className="icon" />
                </button>
              </form>)
}

export default ChatForm