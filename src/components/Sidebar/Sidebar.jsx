import React from 'react';
import gptLogo from '../../assets/chatgpt.svg';
import addBtn from '../../assets/add-30.png';
import msgIcon from '../../assets/message.svg';
import home from '../../assets/home.svg';
import saved from '../../assets/bookmark.svg';
import rocket from '../../assets/rocket.svg';
import './Sidebar.css';

const Sidebar = ({ onNewChat, messages = [], onSelectChat }) => {
  return (
    <div className="sideBar">
      <div className="upperSide">
        <div className="upperSideTop">
          <img src={gptLogo} alt="Logo" className="logo" />
          <span className="brand">Smart-ChatGPT</span>
        </div>
        <button className="midBtn" onClick={onNewChat}>
          <img src={addBtn} alt="New chat" className="addBtn" /> New chat
        </button>

        <div className="upperSideBottom">
          {messages
            .filter((m) => m.sender === 'user')
            .slice(-3)
            .map((m) => (
              <button
                key={m.id}
                className="query"
                onClick={() => onSelectChat && onSelectChat(m)}
              >
                <img src={msgIcon} alt="Query" /> <p>{m.text}</p>
              </button>
            ))}
        </div>
      </div>

      <div className="lowerSide">
        <div className="listItems">
          <img src={home} alt="Home" className="listItemsImg" /> Home
        </div>
        <div className="listItems">
          <img src={saved} alt="Saved" className="listItemsImg" /> Saved
        </div>
        <div className="listItems upgrade">
          <img src={rocket} alt="Upgrade" className="listItemsImg" /> Upgrade to Pro
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
