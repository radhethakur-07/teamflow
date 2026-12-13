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
        className="fixed inset-0 bg-ink/50 backdrop-blur-[2px] transition-opacity duration-150 ease-studio"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 right-0 flex pl-8 max-w-full">
        <div
          className={cn(
            'w-screen bg-bone flex flex-col border-l border-stone-400 shadow-modal',
            resolvedWidth
          )}
          role="dialog"
          aria-modal="true"
        >
          <div className="h-1 w-full bg-petrol" />

          {/* Header */}
          <div className="px-6 py-4 bg-stone-100 border-b border-stone-300 flex items-start justify-between gap-4">
            <div className="text-left min-w-0">
              {title && (
                <h3 className="text-xl font-display font-bold text-ink truncate">
                  {title}
                </h3>
              )}
              {resolvedSubtitle && (
                <p className="text-xs font-mono font-medium text-petrol uppercase tracking-[0.08em] mt-0.5">
                  {resolvedSubtitle}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="text-ink-500 hover:text-ink hover:bg-stone-200 border border-stone-300 rounded-[6px] p-1.5 transition-colors focus-visible:outline-none shrink-0"
              aria-label="Close drawer"
            >
              <X className="w-4 h-4 stroke-[2]" aria-hidden="true" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto overscroll-contain p-6 space-y-6 text-left">
            {children}
          </div>

          {footer && (
            <div className="px-6 py-4 border-t border-stone-300 bg-stone-100 flex items-center justify-end gap-3">
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return createPortal(drawerContent, document.body);
};

export default Drawer;
