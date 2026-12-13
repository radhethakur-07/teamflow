import React, { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from 'lucide-react';

const ToastContext = createContext(null);

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const addToast = useCallback(
    (message, type = 'info', duration = 4000) => {
      const id = Date.now() + Math.random().toString(36).substring(2, 9);
      setToasts((prev) => [...prev, { id, message, type }]);

      if (duration > 0) {
        setTimeout(() => {
          removeToast(id);
        }, duration);
      }
    },
    [removeToast]
  );

  const toast = {
    success: (msg, duration) => addToast(msg, 'success', duration),
    error: (msg, duration) => addToast(msg, 'error', duration),
    warning: (msg, duration) => addToast(msg, 'warning', duration),
    info: (msg, duration) => addToast(msg, 'info', duration),
  };

  return (
    <ToastContext.Provider value={toast}>
      {children}
      {/* Brutalist Toast Viewport */}
      <div className="fixed bottom-5 right-5 z-[10000] flex flex-col gap-3 max-w-sm w-full pointer-events-none px-4 sm:px-0">
        {toasts.map((t) => {
          const typeConfigs = {
            success: {
              icon: CheckCircle2,
              accent: 'bg-forest-500 text-white',
              bg: 'bg-white text-ink',
            },
            error: {
              icon: XCircle,
              accent: 'bg-crimson-500 text-white',
              bg: 'bg-white text-ink',
            },
            warning: {
              icon: AlertTriangle,
              accent: 'bg-ochre-400 text-ink',
              bg: 'bg-white text-ink',
            },
            info: {
              icon: Info,
              accent: 'bg-cobalt-500 text-white',
              bg: 'bg-white text-ink',
            },
          };

          const config = typeConfigs[t.type] || typeConfigs.info;
          const Icon = config.icon;

          return (
            <div
              key={t.id}
              className={`pointer-events-auto flex items-stretch border-2 border-ink rounded-2xl overflow-hidden shadow-clay-md ${config.bg}`}
              role="status"
            >
              <div
                className={`w-11 flex items-center justify-center border-r-2 border-ink shrink-0 ${config.accent}`}
              >
                <Icon className="w-5 h-5 stroke-[2.25]" />
              </div>
              <div className="flex-1 px-3.5 py-3 flex items-center justify-between gap-2 text-left">
                <p className="text-xs font-bold text-ink leading-snug">
                  {t.message}
                </p>
                <button
                  type="button"
                  onClick={() => removeToast(t.id)}
                  className="text-ink hover:bg-ochre-100 rounded-lg border border-transparent hover:border-ink p-1 transition-colors shrink-0"
                  aria-label="Close notification"
                >
                  <X className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};
