import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { DB, wait } from '../utils/storage';
import { generateReplyAsync } from '../utils/aiAssistant';
import { useAuth } from './AuthContext';

const ChatContext = createContext(null);

export function ChatProvider({ children }) {
  const { user, userKey } = useAuth();
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (!user) {
      setMessages([]);
      return;
    }
    setMessages(DB.get(userKey('sd_chat'), []));
  }, [user, userKey]);

  const sendMessage = useCallback(
    async (rawText, delayMs = 600) => {
      const text = rawText.trim();
      if (!text || !user) return;

      const key = userKey('sd_chat');
      const withUser = [...DB.get(key, []), { role: 'user', text }];
      DB.set(key, withUser);
      setMessages(withUser);
      setIsTyping(true);

      const [reply] = await Promise.all([generateReplyAsync(text), wait(delayMs)]);
      const withReply = [...DB.get(key, []), { role: 'ai', text: reply }];
      DB.set(key, withReply);
      setMessages(withReply);
      setIsTyping(false);
    },
    [user, userKey]
  );

  const clearChat = useCallback(() => {
    if (!user) return;
    DB.set(userKey('sd_chat'), []);
    setMessages([]);
  }, [user, userKey]);

  return (
    <ChatContext.Provider value={{ messages, isTyping, sendMessage, clearChat }}>
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error('useChat must be used within ChatProvider');
  return ctx;
}
