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
          ? 'flex items-center gap-6 border-b border-paper-200 overflow-x-auto'
          : 'inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-paper-100 border border-paper-200',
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
                'flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-heading font-semibold transition-all duration-150 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal/30',
                isActive
                  ? 'bg-white text-ink shadow-xs'
                  : 'text-ink-600 hover:text-ink hover:bg-white/60'
              )}
            >
              {Icon && <Icon className="w-3.5 h-3.5 stroke-[2]" />}
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span
                  className={cn(
                    'text-[11px] px-1.5 py-0.5 rounded-full font-mono font-semibold tabular-nums',
                    isActive
                      ? 'bg-signal-50 text-signal-700'
                      : 'bg-paper-200 text-ink-700'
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
              'flex items-center gap-2 py-2.5 text-xs font-heading font-semibold border-b-2 transition-colors duration-150 -mb-px select-none focus-visible:outline-none',
              isActive
                ? 'border-signal text-signal'
                : 'border-transparent text-ink-500 hover:text-ink'
            )}
          >
            {Icon && <Icon className="w-4 h-4 stroke-[2]" />}
            <span>{tab.label}</span>
            {tab.badge !== undefined && (
              <span className="text-[11px] px-1.5 py-0.5 rounded-full bg-paper-100 text-ink-700 font-mono font-semibold tabular-nums">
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
