import { useState } from "react";
import MessageList from "../../Components/Cards/MessageList";
import ChatView from "../Others/ChatView";
import './Message.css'
import sampleChats from "../../data/sampleChats";

function MessagePage() {
  const [selectedChat, setSelectedChat] = useState(null);

  return (
    <div className="app">
      {!selectedChat ? (
        <MessageList chats={sampleChats} onSelect={setSelectedChat} />
      ) : (
        <ChatView chat={selectedChat} onBack={() => setSelectedChat(null)} />
      )}
    </div>
  );
}

export default MessagePage