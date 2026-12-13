import React from 'react';
import { cn } from '../../utils/cn.js';

export const Tabs = ({
  tabs = [],
  activeTab,
  onChange,
  variant = 'pill',
  className = '',
}) => {
  const isUnderline = variant === 'underline';

  return (
    <div
      className={cn(
        isUnderline
          ? 'flex items-center gap-6 border-b-[1.5px] border-forest-900/25 overflow-x-auto'
          : 'inline-flex flex-wrap items-center border-[1.5px] border-forest-900 bg-cream-200 divide-x divide-forest-900/20',
        className
      )}
      role="tablist"
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        const Icon = tab.icon;

        if (!isUnderline) {
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(tab.id)}
              className={cn(
                'flex items-center gap-2 px-4 py-2 text-xs font-sans font-bold transition-colors duration-150 ease-botanical select-none focus-visible:outline-none',
                isActive
                  ? 'bg-forest-900 text-sakura-200'
                  : 'text-forest-900/80 hover:text-forest-900 hover:bg-peach-100/70'
              )}
            >
              {Icon && <Icon className="w-3.5 h-3.5 stroke-[2]" aria-hidden="true" />}
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span
                  className={cn(
                    'text-[11px] font-mono font-bold tabular-nums',
                    isActive ? 'text-peach-200' : 'text-sakura-700'
                  )}
                >
                  ({tab.badge})
                </span>
              )}
            </button>
          );
        }

        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={cn(
              'flex items-center gap-2 py-2.5 text-xs font-sans font-bold border-b-2 transition-colors duration-150 ease-botanical -mb-[1.5px] select-none focus-visible:outline-none',
              isActive
                ? 'border-forest-900 text-forest-900'
                : 'border-transparent text-ink-500 hover:text-forest-900'
            )}
          >
            {Icon && <Icon className="w-4 h-4 stroke-[2]" aria-hidden="true" />}
            <span>{tab.label}</span>
            {tab.badge !== undefined && (
              <span className="text-[11px] font-mono font-bold tabular-nums text-sakura-700">
                ({tab.badge})
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

export const TabPanel = ({ id, activeTab, children, className = '' }) => {
  if (id !== activeTab) return null;
  return (
    <div role="tabpanel" className={className}>
      {children}
    </div>
  );
};

export default Tabs;
