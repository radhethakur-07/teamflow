import React from 'react';
import { Inbox } from 'lucide-react';
import Button from './Button.jsx';
import { SakuraCrest } from './BotanicalMotifs.jsx';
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
        'relative flex flex-col items-center justify-center p-8 md:p-10 text-center mat-blush-vellum border-[1.5px] border-forest-900 shape-leaf max-w-md mx-auto space-y-4 overflow-hidden',
        className
      )}
    >
      <div className="relative flex items-center justify-center z-10">
        <div className="w-12 h-12 bg-forest-900 text-sakura-200 rounded-none flex items-center justify-center">
          <Icon className="w-5 h-5 stroke-[2]" aria-hidden="true" />
        </div>
        <SakuraCrest className="w-5 h-5 -ml-2 -mt-8" />
      </div>

      <div className="space-y-1.5 max-w-sm relative z-10">
        <h4 className="font-display font-bold text-2xl text-forest-900">
          {title}
        </h4>
        <p className="text-xs text-forest-900/80 font-medium leading-relaxed">
          {description}
        </p>
      </div>

      {actionLabel && (
        <div className="pt-1 relative z-10">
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
