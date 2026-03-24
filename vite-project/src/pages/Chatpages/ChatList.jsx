import { useChats } from '../Chatpages/chatStore';

export default function ChatList() {
  const { chats, activeChatId, setActiveChat } = useChats();

  return (
    <div style={{ width: 200, borderRight: '1px solid #ccc' }}>
      {chats.map((chat) => (
        <div
          key={chat.id}
          onClick={() => setActiveChat(chat.id)}
          style={{
            padding: '10px',
            cursor: 'pointer',
            background: chat.id === activeChatId ? '#e6f0ff' : 'transparent',
          }}
        >
          {typeof chat.title === 'object' && chat.title !== null
            ? chat.title.text
            : chat.title}
        </div>
      ))}
    </div>
  );
}