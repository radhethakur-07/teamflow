import React, { useState, useRef, useEffect } from 'react';
import { cn } from '../../utils/cn.js';

export const Dropdown = ({
  trigger,
  children,
  align = 'right',
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const alignments = {
    left: 'left-0',
    right: 'right-0',
  };

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <div onClick={() => setIsOpen(!isOpen)}>
        {typeof trigger === 'function' ? trigger(isOpen) : trigger}
      </div>

      {isOpen && (
        <div
          className={cn(
            'absolute z-50 mt-1.5 min-w-[215px] bg-cream-50 p-1.5 border-[1.5px] border-forest-900 rounded-[2px] shadow-elevated focus:outline-none',
            alignments[align] || alignments.right,
            className
          )}
          onClick={() => setIsOpen(false)}
        >
          {children}
        </div>
      )}
    </div>
  );
};

export const DropdownItem = ({
  children,
  onClick,
  icon: Icon,
  danger = false,
  className = '',
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'w-full flex items-center gap-2.5 px-3 py-2 rounded-[2px] text-xs font-semibold transition-colors duration-150 ease-botanical text-left focus-visible:outline-none',
        danger
          ? 'text-crimson-600 hover:bg-crimson-50'
          : 'text-ink-700 hover:text-forest-900 hover:bg-sakura-100',
        className
      )}
    >
      {Icon && <Icon className="w-4 h-4 flex-shrink-0 stroke-[1.75]" aria-hidden="true" />}
      <span>{children}</span>
    </button>
  );
};

export default Dropdown;
