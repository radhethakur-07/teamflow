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
    <div className="fixed inset-0 z-[9999] overflow-y-auto">
      {/* High-contrast solid ink scrim (zero blur glassmorphism) */}
      <div
        className="fixed inset-0 bg-ink/75"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div className="flex min-h-full items-center justify-center p-4 text-center">
        <div
          className={cn(
            'relative z-10 w-full bg-white text-left align-middle border-2 border-ink rounded-3xl shadow-clay-xl overflow-hidden',
            maxWidths[maxWidth] || maxWidths.md
          )}
          role="dialog"
          aria-modal="true"
        >
          {/* Header */}
          {(title || showClose) && (
            <div className="flex items-start justify-between gap-4 px-6 py-4 bg-ochre-100 border-b-2 border-ink">
              <div>
                {title && (
                  <h3 className="text-base font-display uppercase tracking-tight text-ink">
                    {title}
                  </h3>
                )}
                {description && (
                  <p className="text-xs text-ink-600 mt-1 font-medium leading-relaxed">
                    {description}
                  </p>
                )}
              </div>

              {showClose && (
                <button
                  type="button"
                  onClick={onClose}
                  className="bg-white border-2 border-ink rounded-xl text-ink hover:bg-signal transition-all p-1.5 shadow-clay-xs active:translate-x-[1px] active:translate-y-[1px] active:shadow-clay-pressed focus-visible:outline-none"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4 stroke-[2.5]" />
                </button>
              )}
            </div>
          )}

          {/* Content */}
          <div className="p-6">{children}</div>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined'
    ? createPortal(modalContent, document.body)
    : modalContent;
};

export default Modal;
