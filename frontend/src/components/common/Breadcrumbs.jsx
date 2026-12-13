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
        className="hover:text-forest-900 transition-colors focus-visible:outline-none flex items-center p-1.5 rounded-lg hover:bg-forest-100/70"
        aria-label="Dashboard"
      >
        <Home className="w-3.5 h-3.5 stroke-[1.85]" aria-hidden="true" />
      </Link>

      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <React.Fragment key={index}>
            <ChevronRight className="w-3.5 h-3.5 text-ink-400" aria-hidden="true" />
            {isLast || !item.to ? (
              <span className="font-semibold text-forest-900 truncate max-w-[220px]">
                {item.label}
              </span>
            ) : (
              <Link
                to={item.to}
                className="hover:text-forest-900 transition-colors truncate max-w-[160px]"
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
