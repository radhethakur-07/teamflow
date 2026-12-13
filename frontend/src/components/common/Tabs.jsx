import React from 'react';
import { cn } from '../../utils/cn.js';

export const Tabs = ({
  tabs = [],
  activeTab,
  onChange,
  variant = 'segmented',
  className = '',
}) => {
  const isUnderline = variant === 'underline';

  return (
    <div
      className={cn(
        isUnderline
          ? 'flex items-center gap-6 border-b border-stone-300 overflow-x-auto'
          : 'inline-flex flex-wrap items-center gap-1 p-1 rounded-[8px] border border-stone-300 bg-stone-200',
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
                'flex items-center gap-2 px-3.5 py-1.5 rounded-[6px] text-xs font-sans font-semibold transition-colors duration-150 ease-studio select-none focus-visible:outline-none',
                isActive
                  ? 'bg-ink text-bone shadow-xs'
                  : 'text-ink-600 hover:text-ink hover:bg-stone-100'
              )}
            >
              {Icon && <Icon className="w-3.5 h-3.5 stroke-[1.9]" aria-hidden="true" />}
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span
                  className={cn(
                    'text-[11px] font-mono tabular-nums',
                    isActive ? 'text-petrol-200' : 'text-ink-500'
                  )}
                >
                  {tab.badge}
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
              'flex items-center gap-2 py-2.5 text-xs font-sans font-semibold border-b-2 transition-colors duration-150 ease-studio -mb-px select-none focus-visible:outline-none',
              isActive
                ? 'border-vermilion text-ink'
                : 'border-transparent text-ink-500 hover:text-ink'
            )}
          >
            {Icon && <Icon className="w-4 h-4 stroke-[1.9]" aria-hidden="true" />}
            <span>{tab.label}</span>
            {tab.badge !== undefined && (
              <span className="text-[11px] font-mono text-ink-500 tabular-nums">
                {tab.badge}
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
