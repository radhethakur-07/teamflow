import React from 'react';
import { AlertTriangle, Trash2 } from 'lucide-react';
import Modal from './Modal.jsx';
import Button from './Button.jsx';

export const ConfirmDialog = ({
  isOpen = false,
  onClose,
  onConfirm,
  title = 'Are you sure?',
  message = 'This action cannot be undone. Please confirm to proceed.',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'danger',
  isLoading = false,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="sm" showClose={!isLoading}>
      <div className="flex flex-col items-start text-left space-y-5">
        <div className="flex items-center gap-3.5">
          <div
            className={`w-12 h-12 border-2 border-ink rounded-2xl shadow-clay-sm -rotate-3 flex items-center justify-center shrink-0 ${
              variant === 'danger'
                ? 'bg-crimson-500 text-white'
                : 'bg-ochre-400 text-ink'
            }`}
          >
            {variant === 'danger' ? (
              <Trash2 className="w-6 h-6 stroke-[2.25]" />
            ) : (
              <AlertTriangle className="w-6 h-6 stroke-[2.25]" />
            )}
          </div>
          <h4 className="font-display text-lg uppercase tracking-tight text-ink leading-tight">
            {title}
          </h4>
        </div>

        <p className="text-xs font-medium text-ink-600 leading-relaxed border-t-2 border-ink pt-3 w-full">
          {message}
        </p>

        <div className="flex items-center gap-3 w-full pt-1">
          <Button
            variant="secondary"
            className="flex-1"
            disabled={isLoading}
            onClick={onClose}
          >
            {cancelText}
          </Button>
          <Button
            variant={variant === 'danger' ? 'danger' : 'primary'}
            className="flex-1"
            isLoading={isLoading}
            onClick={() => {
              onConfirm && onConfirm();
            }}
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmDialog;
