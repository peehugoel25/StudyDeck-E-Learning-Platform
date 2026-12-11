import { useEffect, useRef, useState } from 'react';
import AppShell from '../components/AppShell';
import ConfirmModal from '../components/ConfirmModal';
import { useChat } from '../context/ChatContext';
import { useToast } from '../context/ToastContext';

const QUICK_ACTIONS = [
  { icon: 'fa-note-sticky', label: 'Make Notes', prompt: 'Can you help me make notes on inheritance?' },
  { icon: 'fa-circle-question', label: 'Solve Doubt', prompt: 'I have a doubt about normalization' },
  { icon: 'fa-layer-group', label: 'Make Flashcards', prompt: 'Make flashcards for OSI model' },
  { icon: 'fa-bullseye', label: 'Generate Quiz', prompt: 'Generate a quiz for Java' },
  { icon: 'fa-book-open', label: 'Summarize', prompt: 'Summarize deadlocks for me' },
  { icon: 'fa-lightbulb', label: 'Study Tips', prompt: 'Give me some study tips' },
  { icon: 'fa-chalkboard-user', label: 'Explain Topic', prompt: 'Explain pointers to me' },
  { icon: 'fa-rotate', label: 'Revision Plan', prompt: 'Suggest a revision plan' },
];

export default function AiAssistantPage() {
  const { messages, isTyping, sendMessage, clearChat } = useChat();
  const { showToast } = useToast();
  const [input, setInput] = useState('');
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);
  const logRef = useRef(null);

  useEffect(() => {
    document.title = 'AI Assistant — StudyDeck';
  }, []);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setInput('');
    await sendMessage(text, 600);
  };

  return (
    <AppShell title="AI Study Assistant" subtitle="Your friendly, patient study buddy">
      <div className="page-head">
        <div>
          <h1>AI Study Assistant</h1>
          <p className="muted">
            Ask a question, or try a quick action below — a simulated assistant, no external AI service connected
          </p>
        </div>
        <button
          type="button"
          className="btn btn-outline btn-sm"
          id="clearChatBtn"
          onClick={() => setConfirmClearOpen(true)}
        >
          <i className="fa-solid fa-broom" /> Clear Conversation
        </button>
      </div>

      <div className="chat-quick">
        {QUICK_ACTIONS.map((qa) => (
          <button
            key={qa.label}
            type="button"
            className="chip quick-action"
            onClick={() => sendMessage(qa.prompt, 600)}
          >
            <i className={`fa-solid ${qa.icon}`} style={{ marginRight: '6px' }} />
            {qa.label}
          </button>
        ))}
      </div>

      <div className="card chat-wrap">
        <div className="chat-log" id="chatLog" ref={logRef}>
          {!messages.length ? (
            <div className="msg ai">
              Hi! I&apos;m your StudyDeck assistant. Ask me to explain a concept, draft quick notes, or suggest a revision plan.
            </div>
          ) : (
            messages.map((m, i) => (
              <div key={i} className={`msg ${m.role}`}>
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
              </span>{' '}
              AI is typing…
            </div>
          ) : null}
        </div>

        <form className="chat-input-row" id="chatForm" onSubmit={handleSubmit}>
          <input
            type="text"
            id="chatInput"
            placeholder="Ask me anything about your subjects..."
            autoComplete="off"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            <i className="fa-solid fa-paper-plane" />
          </button>
        </form>
      </div>

      <ConfirmModal
        isOpen={confirmClearOpen}
        onClose={() => setConfirmClearOpen(false)}
        onConfirm={() => {
          clearChat();
          showToast('Conversation cleared', 'success');
        }}
        title="Clear Conversation"
        message="Clear the entire AI Study Assistant conversation history?"
        confirmLabel="Clear"
      />
    </AppShell>
  );
}
