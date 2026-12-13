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
          ? 'flex items-center gap-6 border-b border-cream-300 overflow-x-auto'
          : 'inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-cream-200/90 border border-cream-300 shadow-xs',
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
                'flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-sans font-semibold transition-[background-color,color,box-shadow] duration-150 ease-botanical select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-700/30',
                isActive
                  ? 'bg-forest-emerald-grad text-cream shadow-soft'
                  : 'text-ink-700 hover:text-forest-900 hover:bg-cream-50/90'
              )}
            >
              {Icon && <Icon className="w-3.5 h-3.5 stroke-[2]" aria-hidden="true" />}
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span
                  className={cn(
                    'text-[11px] px-2 py-0.5 rounded-full font-mono font-semibold tabular-nums',
                    isActive
                      ? 'bg-sakura-200 text-forest-900'
                      : 'bg-cream-50 text-forest-900 border border-cream-300'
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
              'flex items-center gap-2 py-2.5 text-xs font-sans font-semibold border-b-2 transition-colors duration-150 ease-botanical -mb-px select-none focus-visible:outline-none',
              isActive
                ? 'border-forest-900 text-forest-900'
                : 'border-transparent text-ink-500 hover:text-forest-900'
            )}
          >
            {Icon && <Icon className="w-4 h-4 stroke-[2]" aria-hidden="true" />}
            <span>{tab.label}</span>
            {tab.badge !== undefined && (
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-sakura-200 text-forest-900 font-mono font-semibold tabular-nums">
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
