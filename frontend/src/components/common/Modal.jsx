import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { cn } from '../../utils/cn.js';

export const Modal = ({
  isOpen = false,
  onClose,
  title,
  description,
  children,
  maxWidth = 'md',
  showClose = true,
}) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen && onClose) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const maxWidths = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-xl',
    xl: 'max-w-3xl',
  };

  const modalContent = (
    <div className="fixed inset-0 z-[9999] overflow-y-auto overscroll-contain">
      {/* Warm Backdrop */}
      <div
        className="fixed inset-0 bg-ink/55 backdrop-blur-[2px] transition-opacity duration-150 ease-studio"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div className="flex min-h-full items-center justify-center p-4 text-center">
        <div
          className={cn(
            'relative z-10 w-full bg-bone text-left align-middle border border-stone-400 rounded-[12px] shadow-modal overflow-hidden',
            maxWidths[maxWidth] || maxWidths.md
          )}
          role="dialog"
          aria-modal="true"
        >
          {/* Solid Architectural Accent Rule */}
          <div className="h-1 w-full bg-vermilion" />

          {/* Header */}
          {(title || showClose) && (
            <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-stone-300 bg-stone-100">
              <div>
                {title && (
                  <h3 className="text-xl font-display font-bold text-ink leading-snug">
                    {title}
                  </h3>
                )}
                {description && (
                  <p className="text-xs text-ink-600 mt-1 leading-relaxed font-medium">
                    {description}
                  </p>
                )}
              </div>

              {showClose && (
                <button
                  type="button"
                  onClick={onClose}
                  className="text-ink-500 hover:text-ink hover:bg-stone-200 border border-stone-300 rounded-[6px] p-1.5 transition-colors focus-visible:outline-none shrink-0"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4 stroke-[2]" aria-hidden="true" />
                </button>
              )}
            </div>
          )}

          {/* Body */}
          <div className="p-6 text-sm text-ink-700 leading-relaxed">{children}</div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default Modal;
