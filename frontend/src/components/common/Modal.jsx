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
      {/* Enchanted Canopy Scrim */}
      <div
        className="fixed inset-0 bg-forest-950/50 backdrop-blur-[3px] transition-opacity duration-200 ease-botanical"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <div className="flex min-h-full items-center justify-center p-4 text-center">
        <div
          className={cn(
            'relative z-10 w-full bg-cream bg-washi-grain text-left align-middle border-2 border-forest-900 rounded-3xl shadow-modal overflow-hidden',
            maxWidths[maxWidth] || maxWidths.md
          )}
          role="dialog"
          aria-modal="true"
        >
          {/* Rich Gradient Top Blossom Strip */}
          <div className="h-2 w-full bg-gradient-to-r from-forest-900 via-sakura-200 to-peach-200" />

          {/* Header */}
          {(title || showClose) && (
            <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-cream-300 bg-peach-cream-grad/70">
              <div>
                {title && (
                  <h3 className="text-xl font-display font-bold text-forest-900 leading-snug">
                    {title}
                  </h3>
                )}
                {description && (
                  <p className="text-xs text-forest-900/75 mt-1 leading-relaxed font-medium">
                    {description}
                  </p>
                )}
              </div>

              {showClose && (
                <button
                  type="button"
                  onClick={onClose}
                  className="text-forest-900 hover:bg-sakura-200/70 border border-forest-900/15 rounded-xl p-1.5 transition-colors focus-visible:outline-none min-w-[32px] min-h-[32px] flex items-center justify-center"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4 stroke-[2]" aria-hidden="true" />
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
