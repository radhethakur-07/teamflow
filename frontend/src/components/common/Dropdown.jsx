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
            'absolute z-50 mt-2 min-w-[210px] bg-white p-1.5 border-2 border-ink rounded-2xl shadow-clay-md focus:outline-none',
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
        'w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-heading font-bold transition-colors text-left focus-visible:outline-none',
        danger
          ? 'text-crimson-600 hover:bg-crimson-50'
          : 'text-ink hover:bg-ochre-100',
        className
      )}
    >
      {Icon && <Icon className="w-4 h-4 flex-shrink-0 stroke-[2.25]" />}
      <span>{children}</span>
    </button>
  );
};

export default Dropdown;
