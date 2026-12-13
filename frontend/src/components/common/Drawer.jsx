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
        className="fixed inset-0 bg-forest-950/45 backdrop-blur-[3px] transition-opacity duration-200 ease-botanical"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 right-0 flex pl-8 max-w-full">
        <div
          className={cn(
            'w-screen bg-cream bg-washi-grain flex flex-col border-l-2 border-forest-900 shadow-modal',
            resolvedWidth
          )}
          role="dialog"
          aria-modal="true"
        >
          {/* Decorative Gradient Edge */}
          <div className="h-1.5 w-full bg-gradient-to-r from-forest-900 via-sakura-200 to-peach-200" />

          {/* Header */}
          <div className="px-6 py-4 bg-peach-cream-grad/75 border-b border-cream-300 flex items-start justify-between gap-4">
            <div className="text-left min-w-0">
              {title && (
                <h3 className="text-xl font-display font-bold text-forest-900 truncate">
                  {title}
                </h3>
              )}
              {resolvedSubtitle && (
                <p className="text-xs font-mono font-semibold text-sakura-700 mt-0.5">
                  {resolvedSubtitle}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="text-forest-900 hover:bg-sakura-200/70 border border-forest-900/15 rounded-xl p-1.5 transition-colors focus-visible:outline-none shrink-0"
              aria-label="Close drawer"
            >
              <X className="w-4 h-4 stroke-[2]" aria-hidden="true" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto overscroll-contain p-6 space-y-6 text-left">
            {children}
          </div>

          {/* Footer */}
          {footer && (
            <div className="p-4 border-t border-cream-300 bg-cream-200/70">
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
