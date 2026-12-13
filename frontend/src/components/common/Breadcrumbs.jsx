import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { cn } from '../../utils/cn.js';

export const Breadcrumbs = ({ items = [], className = '' }) => {
  return (
    <nav
      className={cn(
        'inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-ink-600 border-2 border-ink rounded-xl bg-white px-3.5 py-2 shadow-clay-xs',
        className
      )}
      aria-label="Breadcrumb"
    >
      <Link
        to="/dashboard"
        className="hover:text-signal transition-colors focus-visible:outline-none flex items-center"
        aria-label="Dashboard"
      >
        <Home className="w-3.5 h-3.5 stroke-[2.25]" />
      </Link>

      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <React.Fragment key={index}>
            <span className="text-ink font-bold">/</span>
            {isLast || !item.to ? (
              <span className="font-bold text-ink truncate max-w-[220px]">
                {item.label}
              </span>
            ) : (
              <Link
                to={item.to}
                className="hover:text-signal transition-colors truncate max-w-[160px]"
              >
                {item.label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

export default Breadcrumbs;
