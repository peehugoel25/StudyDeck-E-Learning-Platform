import { createContext, useCallback, useContext, useState } from 'react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = '') => {
    const id = Math.random().toString(36).slice(2) + Date.now();
    setToasts((prev) => [...prev, { id, message, type, leaving: false }]);

    setTimeout(() => {
      setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, leaving: true } : t)));
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 300);
    }, 3000);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div id="toast-stack">
        {toasts.map((t) => {
          const icon =
            t.type === 'success'
              ? 'fa-circle-check'
              : t.type === 'error'
                ? 'fa-circle-exclamation'
                : 'fa-circle-info';
          return (
            <div
              key={t.id}
              className={`toast ${t.type}`.trim()}
              style={
                t.leaving
                  ? {
                      transition: 'opacity .3s ease, transform .3s ease',
                      opacity: 0,
                      transform: 'translateX(30px)',
                    }
                  : undefined
              }
            >
              <i className={`fa-solid ${icon}`} />
              <span>{t.message}</span>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}
