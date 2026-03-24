import { create } from "zustand"
import { useMessage } from "/src/pages/Chatpages/Message.jsx";
import { useChats } from "./chatStore";


export function ChatPage () {
    const { activeChatId } = useChats();
    const { messages } = useMessage();
  
    const filteredMessages = messages.filter(
      (m) => m.chatId === activeChatId
    )
};
