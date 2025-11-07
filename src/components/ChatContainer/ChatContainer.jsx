import React from 'react';
import ChatMessage from '../ChatMessage/ChatMessage';
import gptImgLogo from '../../assets/chatgptLogo.svg';
import './ChatContainer.css';

const ChatContainer = ({ messages, isLoading, chatsContainerRef }) => {
  return (
    <div className="chatsContainer" ref={chatsContainerRef}>
      {messages.map((msg) => (
        <ChatMessage key={msg.id} sender={msg.sender} text={msg.text} />
      ))}

      {isLoading && (
        <div className="chats">
          <div className="loading-dots">
            <img src={gptImgLogo} alt="AI" />
            <div className="txt">
              <div className="dot-flashing"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatContainer;
