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
      <div className="flex flex-col items-start text-left space-y-4">
        <div className="flex items-center gap-3.5">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
              variant === 'danger'
                ? 'bg-crimson-50 text-crimson-600'
                : 'bg-sakura-100 text-sakura-700'
            }`}
          >
            {variant === 'danger' ? (
              <Trash2 className="w-5 h-5 stroke-[1.85]" aria-hidden="true" />
            ) : (
              <AlertTriangle className="w-5 h-5 stroke-[1.85]" aria-hidden="true" />
            )}
          </div>
          <h4 className="font-display font-semibold text-base text-forest-900 leading-snug">
            {title}
          </h4>
        </div>

        <p className="text-sm text-ink-600 leading-relaxed w-full">
          {message}
        </p>

        <div className="flex items-center gap-3 w-full pt-2">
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
