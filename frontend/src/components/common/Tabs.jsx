import React from 'react';
import { cn } from '../../utils/cn.js';

export const Tabs = ({
  tabs = [],
  activeTab,
  onChange,
  variant = 'clay',
  className = '',
}) => {
  const isUnderline = variant === 'underline';

  return (
    <div
      className={cn(
        isUnderline
          ? 'flex items-center gap-6 border-b-2 border-ink overflow-x-auto'
          : 'inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl border-2 border-ink bg-paper-100 shadow-clay-well',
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
                'flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-heading font-extrabold uppercase tracking-wider border-2 transition-all duration-100 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal',
                isActive
                  ? 'bg-ochre-400 text-ink border-ink shadow-clay-xs'
                  : 'bg-transparent text-ink-600 border-transparent hover:bg-white hover:text-ink hover:border-ink'
              )}
            >
              {Icon && <Icon className="w-3.5 h-3.5 stroke-[2.25]" />}
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span
                  className={cn(
                    'text-[10px] px-1.5 py-0.5 rounded-md font-mono font-bold tabular-nums border border-ink',
                    isActive
                      ? 'bg-ink text-white'
                      : 'bg-white text-ink'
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
              'flex items-center gap-2 py-3 text-xs font-heading font-extrabold uppercase tracking-wider border-b-4 transition-colors duration-100 -mb-[2px] select-none focus-visible:outline-none',
              isActive
                ? 'border-signal text-ink'
                : 'border-transparent text-ink-500 hover:text-ink'
            )}
          >
            {Icon && <Icon className="w-4 h-4 stroke-[2.25]" />}
            <span>{tab.label}</span>
            {tab.badge !== undefined && (
              <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-paper-100 border border-ink text-ink font-mono font-bold tabular-nums">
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
