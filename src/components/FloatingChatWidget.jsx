import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useChat } from '../context/ChatContext';

export default function FloatingChatWidget() {
  const { isAuthenticated } = useAuth();
  const { messages, isTyping, sendMessage } = useChat();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const logRef = useRef(null);

  const hidden = !isAuthenticated || location.pathname === '/ai-assistant';

  useEffect(() => {
    if (open && logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [open, messages, isTyping]);

  if (hidden) return null;

  const recent = messages.slice(-12);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setInput('');
    await sendMessage(text, 500);
  };

  return (
    <div id="mini-chat-widget">
      <button
        type="button"
        id="miniChatToggle"
        className="mini-chat-fab"
        aria-label="Open study assistant"
        onClick={() => setOpen((o) => !o)}
      >
        <i className="fa-solid fa-robot" />
      </button>

      <div id="miniChatPanel" className={`mini-chat-panel${open ? ' open' : ''}`}>
        <div className="mini-chat-head">
          <span>
            <i className="fa-solid fa-robot" /> Study Buddy
          </span>
          <div className="flex-gap">
            <Link
              to="/ai-assistant"
              className="mini-chat-expand"
              title="Open full assistant"
              onClick={() => setOpen(false)}
            >
              <i className="fa-solid fa-expand" />
            </Link>
            <button
              id="miniChatClose"
              className="mini-chat-close"
              aria-label="Close"
              type="button"
              onClick={() => setOpen(false)}
            >
              <i className="fa-solid fa-xmark" />
            </button>
          </div>
        </div>

        <div className="mini-chat-log" id="miniChatLog" ref={logRef}>
          {!recent.length ? (
            <div className="msg ai">
              Hi! I&apos;m your StudyDeck study buddy. Ask me about any subject — or open the full assistant for quick actions.
            </div>
          ) : (
            recent.map((m, idx) => (
              <div key={idx} className={`msg ${m.role}`}>
                {m.text}
              </div>
            ))
          )}
          {isTyping ? (
            <div className="msg ai">
              <span className="msg-typing">
                <span />
                <span />
                <span />
              </span>
            </div>
          ) : null}
        </div>

        <form className="mini-chat-input-row" id="miniChatForm" onSubmit={handleSubmit}>
          <input
            type="text"
            id="miniChatInput"
            placeholder="Ask a quick question…"
            autoComplete="off"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="btn-icon" aria-label="Send">
            <i className="fa-solid fa-paper-plane" />
          </button>
        </form>
      </div>
    </div>
  );
}
