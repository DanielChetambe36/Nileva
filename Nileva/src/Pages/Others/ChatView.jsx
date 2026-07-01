function ChatView({ chat, onBack }) {
  return (
    <div className="chat-view">
      <div className="chat-header">
        <span className="back-btn" onClick={onBack}>⬅</span>
        <span>{chat.title}</span>
      </div>

      <div className="messages">
        {chat.messages.map((msg, index) => (
          <div
            key={index}
            className={`message ${
              msg.sender === "user" ? "sent" : "received"
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ChatView