import React from 'react';
import { Inbox } from 'lucide-react';
import Button from './Button.jsx';
import { cn } from '../../utils/cn.js';

export const EmptyState = ({
  icon: Icon = Inbox,
  title = 'No items found',
  description = 'There are no records to display at this moment.',
  actionLabel,
  onAction,
  actionIcon,
  className = '',
}) => {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center p-8 md:p-10 text-center bg-white border border-paper-200 rounded-2xl shadow-xs max-w-md mx-auto space-y-4',
        className
      )}
    >
      <div className="w-12 h-12 bg-signal-50 text-signal rounded-xl flex items-center justify-center">
        <Icon className="w-6 h-6 stroke-[1.85]" />
      </div>

      <div className="space-y-1 max-w-sm">
        <h4 className="font-heading font-bold text-base text-ink">
          {title}
        </h4>
        <p className="text-xs text-ink-500 leading-relaxed">
          {description}
        </p>
      </div>

      {actionLabel && (
        <div className="pt-1">
          <Button
            variant="primary"
            size="sm"
            leftIcon={actionIcon}
            onClick={onAction}
          >
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
};

export default EmptyState;
