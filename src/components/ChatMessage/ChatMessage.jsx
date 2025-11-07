import React from 'react';
import userIcon from '../../assets/user-icon.png';
import gptImgLogo from '../../assets/chatgptLogo.svg';
import './ChatMessage.css';

const ChatMessage = ({ sender, text }) => {
  const isUser = sender === 'user';
  return (
    <div className="chats">
      <div className={isUser ? 'right-positioned' : 'left-positioned'}>
        <img src={isUser ? userIcon : gptImgLogo} alt={sender} />
        <p className="txt">{text}</p>
      </div>
    </div>
  );
};

export default ChatMessage;
