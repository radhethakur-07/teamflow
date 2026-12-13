import React from 'react';
import { Inbox } from 'lucide-react';
import Button from './Button.jsx';
import { cn } from '../../utils/cn.js';

export const EmptyState = ({
  icon: Icon = Inbox,
  title = 'No items yet',
  description = 'There are no records to display in this view right now.',
  actionLabel,
  onAction,
  actionIcon,
  className = '',
}) => {
  return (
    <div
      className={cn(
        'relative flex flex-col items-center justify-center p-8 md:p-10 text-center bg-stone-100 border border-stone-300 rounded-[12px] max-w-md mx-auto space-y-4',
        className
      )}
    >
      <div className="w-11 h-11 bg-stone-200 border border-stone-400 text-petrol rounded-[8px] flex items-center justify-center">
        <Icon className="w-5 h-5 stroke-[1.9]" aria-hidden="true" />
      </div>

      <div className="space-y-1.5 max-w-sm">
        <h4 className="font-display font-bold text-lg text-ink">
          {title}
        </h4>
        <p className="text-xs text-ink-600 leading-relaxed">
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
