import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { cn } from '../../utils/cn.js';

export const Drawer = ({
  isOpen = false,
  onClose,
  title,
  subtitle,
  description,
  children,
  width,
  size = 'md',
  footer,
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

  const widths = {
    sm: 'max-w-md',
    md: 'max-w-xl',
    lg: 'max-w-2xl',
  };

  const resolvedWidth = widths[width || size] || widths.md;
  const resolvedSubtitle = subtitle || description;

  const drawerContent = (
    <div className="fixed inset-0 z-[9998] overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-ink/40 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 right-0 flex pl-8 max-w-full">
        <div
          className={cn(
            'w-screen bg-white flex flex-col border-l border-paper-200 shadow-modal',
            resolvedWidth
          )}
          role="dialog"
          aria-modal="true"
        >
          {/* Header */}
          <div className="px-6 py-4 bg-paper-50/70 border-b border-paper-200 flex items-start justify-between gap-4">
            <div className="text-left">
              {title && (
                <h3 className="text-lg font-heading font-bold text-ink">
                  {title}
                </h3>
              )}
              {resolvedSubtitle && (
                <p className="text-xs font-mono text-ink-500 mt-0.5">{resolvedSubtitle}</p>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="text-ink-400 hover:text-ink hover:bg-paper-100 rounded-lg p-1.5 transition-colors focus-visible:outline-none"
              aria-label="Close drawer"
            >
              <X className="w-4 h-4 stroke-[2]" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 text-left">
            {children}
          </div>

          {/* Footer */}
          {footer && (
            <div className="p-4 border-t border-paper-200 bg-paper-50">
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined'
    ? createPortal(drawerContent, document.body)
    : drawerContent;
};

export default Drawer;
