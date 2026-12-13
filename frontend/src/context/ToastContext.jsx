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
      {/* Toast Notification Viewport */}
      <div
        className="fixed bottom-5 right-5 z-[10000] flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0"
        aria-live="polite"
      >
        {toasts.map((t) => {
          const typeConfigs = {
            success: {
              icon: CheckCircle2,
              iconWrap: 'bg-forest-100 text-forest-700',
              border: 'border-forest-200',
            },
            error: {
              icon: XCircle,
              iconWrap: 'bg-crimson-50 text-crimson-600',
              border: 'border-crimson-200',
            },
            warning: {
              icon: AlertTriangle,
              iconWrap: 'bg-amber-50 text-amber-700',
              border: 'border-amber-200',
            },
            info: {
              icon: Info,
              iconWrap: 'bg-sakura-100 text-sakura-700',
              border: 'border-sakura-200',
            },
          };

          const config = typeConfigs[t.type] || typeConfigs.info;
          const Icon = config.icon;

          return (
            <div
              key={t.id}
              className={`pointer-events-auto flex items-center gap-3 p-3.5 bg-cream-50 border-2 border-forest-900 rounded-2xl shadow-postal-sm text-left`}
              role="status"
            >
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${config.iconWrap}`}
              >
                <Icon className="w-4 h-4 stroke-[2]" aria-hidden="true" />
              </div>
              <p className="flex-1 text-xs font-medium text-charcoal leading-snug">
                {t.message}
              </p>
              <button
                type="button"
                onClick={() => removeToast(t.id)}
                className="text-ink-400 hover:text-forest-900 hover:bg-ivory rounded-lg p-1 transition-colors shrink-0"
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
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};
