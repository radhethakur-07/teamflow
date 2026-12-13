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
      {/* Opaque Scrim */}
      <div
        className="fixed inset-0 bg-ink/75"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 right-0 flex pl-6 sm:pl-8 max-w-full">
        <div
          className={cn(
            'w-screen bg-paper-50 flex flex-col border-l-2 border-ink rounded-l-3xl overflow-hidden shadow-[-8px_0px_0px_0px_#141210]',
            resolvedWidth
          )}
          role="dialog"
          aria-modal="true"
        >
          {/* Header */}
          <div className="px-6 py-4 bg-ochre-100 border-b-2 border-ink flex items-start justify-between gap-4">
            <div className="text-left">
              {title && (
                <h3 className="text-lg font-display uppercase tracking-tight text-ink">
                  {title}
                </h3>
              )}
              {resolvedSubtitle && (
                <p className="text-xs font-mono text-ink-600 mt-1">{resolvedSubtitle}</p>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="bg-white border-2 border-ink rounded-xl text-ink hover:bg-signal p-1.5 shadow-clay-xs active:translate-x-[1px] active:translate-y-[1px] active:shadow-clay-pressed focus-visible:outline-none transition-all"
              aria-label="Close drawer"
            >
              <X className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 text-left">
            {children}
          </div>

          {/* Footer */}
          {footer && (
            <div className="p-4 border-t-2 border-ink bg-white">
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
