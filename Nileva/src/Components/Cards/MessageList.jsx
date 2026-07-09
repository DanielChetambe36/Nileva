function MessageList({ chats, onSelect }) {
  return (
    <div className="list-view">
      <div className="header">TradePulse Messages</div>

      <div className="search-bar">
        <input type="text" placeholder="Search messages..." />
      </div>

      <div className="chat-list">
        {chats.map(chat => (
          <div
            key={chat.id}
            className="chat-item"
            onClick={() => onSelect(chat)}
          >
            <div className="avatars">{chat.title.slice(0, 2)}</div>

            <div className="chat-content">
              <h4>{chat.title}</h4>
              <p>{chat.preview}</p>
            </div>

            <div className="meta">
              <div className="time">{chat.time}</div>
              {chat.unread > 0 && (
                <div className="unread-count">{chat.unread}</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MessageList;