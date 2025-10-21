import React, { useState, useEffect } from 'react';
import { useBookings } from '../../context/BookingContext';
import '../../style.css';

// ====================================================================
// ATTENTION: THIS IS THE ICON CODE. IT MUST BE AT THE TOP.
// ====================================================================
const SendIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
);
const MicIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line></svg>
);
const AttachmentIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path></svg>
);
const GpsIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
);
// ====================================================================

function MessagesView() {
  const { conversations, sendMessage } = useBookings(); 
  const [selectedConversation, setSelectedConversation] = useState(conversations.length > 0 ? conversations[0] : null);
  const [newMessage, setNewMessage] = useState('');

  useEffect(() => {
    if (conversations.length > 0) {
      setSelectedConversation(prev => conversations.find(c => c.id === prev?.id) || conversations[0]);
    }
  }, [conversations]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim() === '' || !selectedConversation) return;
    
    sendMessage(selectedConversation.id, newMessage);
    setNewMessage('');
  };

  if (!selectedConversation) {
    return (
      <div className="dashboard-page">
        <h1>Messages</h1>
        <p>No conversations yet.</p>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <h1>Messages</h1>
      <div className="messages-layout">
        <div className="conversation-list">
          {conversations.map(convo => (
            <div
              key={convo.id}
              className={`conversation-item ${selectedConversation.id === convo.id ? 'active' : ''}`}
              onClick={() => setSelectedConversation(convo)}
            >
              <div className="convo-info">
                <strong>{convo.bookerName}</strong>
                <span>{convo.lastMessage}</span>
              </div>
              <span className="convo-timestamp">{convo.timestamp}</span>
            </div>
          ))}
        </div>

        <div className="chat-window">
          <div className="chat-header">
            <h3>{selectedConversation.bookerName}</h3>
          </div>
          <div className="message-area">
            {selectedConversation.messages.map((msg, index) => (
              <div key={index} className={`message ${msg.sender === 'artist' ? 'sent' : 'received'}`}>
                <p>{msg.text}</p>
              </div>
            ))}
          </div>

          <form className="message-input-form" onSubmit={handleSendMessage}>
            <button type="button" className="chat-action-btn" onClick={() => alert('Voice note feature coming soon!')}><MicIcon /></button>
            <button type="button" className="chat-action-btn" onClick={() => alert('Attachment feature coming soon!')}><AttachmentIcon /></button>
            <button type="button" className="chat-action-btn" onClick={() => alert('GPS sharing feature coming soon!')}><GpsIcon /></button>
            <input 
              type="text" 
              placeholder="Type a message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
            />
            <button type="submit" className="send-btn"><SendIcon /></button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default MessagesView;