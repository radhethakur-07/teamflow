import React from 'react';
import { Inbox } from 'lucide-react';
import Button from './Button.jsx';
import { SakuraCrest, CherryBranchCorner } from './BotanicalMotifs.jsx';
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
        'relative flex flex-col items-center justify-center p-8 md:p-10 text-center bg-peach-cream-grad border-2 border-forest-900 rounded-3xl shadow-postal-sm max-w-md mx-auto space-y-4 overflow-hidden',
        className
      )}
    >
      <CherryBranchCorner className="w-40 h-28 absolute -top-3 -right-4 opacity-55" />

      <div className="relative flex items-center justify-center z-10">
        <div className="w-14 h-14 bg-forest-emerald-grad text-cream border border-forest-900 rounded-2xl shadow-soft flex items-center justify-center">
          <Icon className="w-6 h-6 stroke-[1.85]" aria-hidden="true" />
        </div>
        <SakuraCrest className="w-5 h-5 absolute -top-2 -right-2" />
      </div>

      <div className="space-y-1.5 max-w-sm relative z-10">
        <h4 className="font-display font-bold text-xl text-forest-900">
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
