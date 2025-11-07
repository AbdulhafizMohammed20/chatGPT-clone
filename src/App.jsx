import React, { useState, useRef, useEffect, useCallback } from 'react';
import './App.css';
import Sidebar from './components/Sidebar/Sidebar';
import ChatContainer from './components/ChatContainer/ChatContainer';
import ChatFooter from './components/ChatFooter/ChatFooter';

const App = () => {
  const [input, setInput] = useState('');
  const [chats, setChats] = useState([]); // All chat sessions
  const [activeChatId, setActiveChatId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const chatsContainerRef = useRef(null);
  const typewriterTimersRef = useRef(new Set());

  // 🧹 Clean up timers on unmount
  useEffect(() => {
    return () => {
      typewriterTimersRef.current.forEach(clearInterval);
      typewriterTimersRef.current.clear();
    };
  }, []);

  // 📜 Auto-scroll chat to bottom
  useEffect(() => {
    if (chatsContainerRef.current) {
      chatsContainerRef.current.scrollTop = chatsContainerRef.current.scrollHeight;
    }
  }, [chats, activeChatId, isLoading]);

  // 🧰 Stop all typewriters
  const stopAllTypewriters = useCallback(() => {
    typewriterTimersRef.current.forEach(clearInterval);
    typewriterTimersRef.current.clear();
  }, []);

  // 🧠 Typewriter effect for AI messages
  const typewriterEffect = useCallback((text, messageIndex, chatId, speed = 10) => {
    let i = 0;
    const fullText = text;
    const timer = setInterval(() => {
      setChats((prevChats) =>
        prevChats.map((chat) => {
          if (chat.id !== chatId) return chat;
          const newMessages = [...chat.messages];
          if (i < fullText.length && newMessages[messageIndex]) {
            newMessages[messageIndex] = {
              ...newMessages[messageIndex],
              text: fullText.substring(0, i + 1),
            };
            i++;
          } else {
            clearInterval(timer);
            typewriterTimersRef.current.delete(timer);
            if (newMessages[messageIndex]) {
              newMessages[messageIndex].text = fullText;
            }
          }
          return { ...chat, messages: newMessages };
        })
      );
    }, speed);
    typewriterTimersRef.current.add(timer);
  }, []);

  // 💬 Send message to backend
  const sendMsgToOpenAI = async (message) => {
    try {
      const res = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      });
      const data = await res.json();
      return data.reply;
    } catch (err) {
      console.error('Error sending message:', err);
      return '⚠️ Sorry, You are not connected to the internet.';
    }
  };

  // ➕ Create a new chat
  const handleNewChat = () => {
    const newChat = {
      id: Date.now().toString(),
      messages: [],
    };
    setChats((prev) => [...prev, newChat]);
    setActiveChatId(newChat.id);
  };

  // ✉️ Send a message in the current chat
  const handleSend = async () => {
    if (!input.trim()) return;

    // 🧠 Auto-create a chat if none is active
    let currentChatId = activeChatId;
    if (!currentChatId) {
      const newChat = {
        id: Date.now().toString(),
        messages: [],
      };
      setChats((prev) => [...prev, newChat]);
      setActiveChatId(newChat.id);
      currentChatId = newChat.id;
    }

    const userMessage = { sender: 'user', text: input, id: Date.now(), chatId: currentChatId };

    setChats((prevChats) =>
      prevChats.map((chat) =>
        chat.id === currentChatId
          ? { ...chat, messages: [...chat.messages, userMessage] }
          : chat
      )
    );

    setInput('');
    setIsLoading(true);

    try {
      const reply = await sendMsgToOpenAI(input);
      stopAllTypewriters();

      const aiMessage = { sender: 'ai', text: '', id: Date.now() + 1, chatId: currentChatId };
      setChats((prevChats) =>
        prevChats.map((chat) => {
          if (chat.id !== currentChatId) return chat;
          const updatedMessages = [...chat.messages, aiMessage];
          const latestAiIndex = updatedMessages.length - 1;
          setTimeout(() => typewriterEffect(reply, latestAiIndex, chat.id, 8), 50);
          return { ...chat, messages: updatedMessages };
        })
      );
    } catch (error) {
      console.error('Error:', error);
      setChats((prevChats) =>
        prevChats.map((chat) =>
          chat.id === currentChatId
            ? {
                ...chat,
                messages: [
                  ...chat.messages,
                  { sender: 'ai', text: '⚠️ Error. Please try again.', id: Date.now() + 1 },
                ],
              }
            : chat
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  // 📂 Select a previous chat from Sidebar
  const handleSelectChat = (message) => {
    setActiveChatId(message.chatId);
  };

  const activeChat = chats.find((chat) => chat.id === activeChatId);
  const allMessages = chats.flatMap((chat) => chat.messages);

  return (
    <div className="App">
      <Sidebar
        onNewChat={handleNewChat}
        messages={allMessages}
        onSelectChat={handleSelectChat}
      />

      <div className="main">
        <ChatContainer
          messages={activeChat ? activeChat.messages : []}
          isLoading={isLoading}
          chatsContainerRef={chatsContainerRef}
        />
        <ChatFooter
          input={input}
          setInput={setInput}
          onSend={handleSend}
          isLoading={isLoading}
          hasActiveChat={!!activeChatId}
        />
      </div>
    </div>
  );
};

export default App;
