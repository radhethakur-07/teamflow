import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ChevronRight } from 'lucide-react';
import { cn } from '../../utils/cn.js';

export const Breadcrumbs = ({ items = [], className = '' }) => {
  return (
    <nav
      className={cn(
        'inline-flex items-center gap-1.5 text-xs font-medium text-ink-500',
        className
      )}
      aria-label="Breadcrumb"
    >
      <Link
        to="/dashboard"
        className="hover:text-signal transition-colors focus-visible:outline-none flex items-center p-1 rounded-md hover:bg-paper-100"
        aria-label="Dashboard"
      >
        <Home className="w-3.5 h-3.5 stroke-[2]" />
      </Link>

      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <React.Fragment key={index}>
            <ChevronRight className="w-3.5 h-3.5 text-ink-400" />
            {isLast || !item.to ? (
              <span className="font-semibold text-ink truncate max-w-[220px]">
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
