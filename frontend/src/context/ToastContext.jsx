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
      <div
        className="fixed bottom-5 right-5 z-[10000] flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0"
        aria-live="polite"
      >
        {toasts.map((t) => {
          const typeConfigs = {
            success: {
              icon: CheckCircle2,
              iconWrap: 'bg-moss-100 text-moss-700 border-moss-600/30',
            },
            error: {
              icon: XCircle,
              iconWrap: 'bg-vermilion-100 text-vermilion border-vermilion/30',
            },
            warning: {
              icon: AlertTriangle,
              iconWrap: 'bg-ochre-100 text-ochre-700 border-ochre-500/30',
            },
            info: {
              icon: Info,
              iconWrap: 'bg-petrol-100 text-petrol-800 border-petrol/30',
            },
          };

          const config = typeConfigs[t.type] || typeConfigs.info;
          const Icon = config.icon;

          return (
            <div
              key={t.id}
              className="pointer-events-auto flex items-center gap-3 p-3.5 bg-stone-50 border border-stone-400 rounded-[10px] shadow-elevated text-left"
              role="status"
            >
              <div
                className={`w-8 h-8 rounded-[6px] border flex items-center justify-center shrink-0 ${config.iconWrap}`}
              >
                <Icon className="w-4 h-4 stroke-[2]" aria-hidden="true" />
              </div>
              <p className="flex-1 text-xs font-medium text-ink leading-snug">
                {t.message}
              </p>
              <button
                type="button"
                onClick={() => removeToast(t.id)}
                className="text-ink-400 hover:text-ink hover:bg-stone-200 rounded-[6px] p-1 transition-colors shrink-0"
                aria-label="Close notification"
              >
                <X className="w-3.5 h-3.5 stroke-[2]" aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within ToastProvider');
  }
  return ctx;
};
