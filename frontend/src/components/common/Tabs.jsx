import React from 'react';
import { cn } from '../../utils/cn.js';

export const Tabs = ({
  tabs = [],
  activeTab,
  onChange,
  variant = 'block',
  className = '',
}) => {
  const isUnderline = variant === 'underline';

  return (
    <div
      className={cn(
        isUnderline
          ? 'flex items-center gap-6 border-b-2 border-ink overflow-x-auto'
          : 'inline-flex flex-wrap items-center border-2 border-ink bg-white shadow-brutal-xs',
        className
      )}
      role="tablist"
    >
      {tabs.map((tab, idx) => {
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
                'flex items-center gap-2 px-3.5 py-2 text-xs font-heading font-bold uppercase tracking-wider transition-colors duration-100 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal',
                idx > 0 && 'border-l-2 border-ink',
                isActive
                  ? 'bg-ink text-white'
                  : 'bg-white text-ink hover:bg-paper-100'
              )}
            >
              {Icon && <Icon className="w-3.5 h-3.5 stroke-[2.25]" />}
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span
                  className={cn(
                    'text-[10px] px-1.5 py-0.5 font-mono font-bold tabular-nums border',
                    isActive
                      ? 'bg-signal text-ink border-signal'
                      : 'bg-paper-100 text-ink border-ink'
                  )}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        }

        // Underline architectural bar variant
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={cn(
              'flex items-center gap-2 py-3 text-xs font-heading font-bold uppercase tracking-wider border-b-4 transition-colors duration-100 -mb-[2px] select-none focus-visible:outline-none',
              isActive
                ? 'border-signal text-ink'
                : 'border-transparent text-ink-500 hover:text-ink'
            )}
          >
            {Icon && <Icon className="w-4 h-4 stroke-[2.25]" />}
            <span>{tab.label}</span>
            {tab.badge !== undefined && (
              <span className="text-[10px] px-1.5 py-0.5 bg-paper-100 border border-ink text-ink font-mono font-bold tabular-nums">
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
