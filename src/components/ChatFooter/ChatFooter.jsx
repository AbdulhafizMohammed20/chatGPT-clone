import React from 'react';
import sendBtn from '../../assets/send.svg';
import './ChatFooter.css';

const ChatFooter = ({ input, setInput, onSend, isLoading, hasActiveChat }) => {
  return (
    <div className="chatFooter">
      <div className="inp">
        <input
          type="text"
          placeholder={hasActiveChat ? "Send a message..." : "Start a new chat first..."}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && onSend()}
          disabled={isLoading}
        />
        <button
          className="send"
          onClick={onSend}
          disabled={isLoading || !input.trim()}
        >
          <img src={sendBtn} alt="Send" /> Send
        </button>
      </div>
      <div className="footer">
        <p>⚠️ ChatGPT may produce inaccurate information. Please double check the answer.</p>
      </div>
    </div>
  );
};

export default ChatFooter;
