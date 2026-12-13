import React, { useState } from 'react';
import { cn } from '../../utils/cn.js';

export const Avatar = ({
  src,
  name = '',
  size = 'md',
  status,
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);

  const sizes = {
    xs: 'w-6 h-6 text-[10.5px]',
    sm: 'w-8 h-8 text-xs',
    md: 'w-9 h-9 text-xs',
    lg: 'w-11 h-11 text-sm',
    xl: 'w-16 h-16 text-lg font-bold',
  };

  const getInitials = (str) => {
    if (!str) return 'U';
    const parts = str.trim().split(' ').filter(Boolean);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return str.substring(0, 2).toUpperCase();
  };

  return (
    <div className={cn('relative inline-block flex-shrink-0 select-none', className)}>
      {src && !imgError ? (
        <img
          src={src}
          alt={name || 'User avatar'}
          onError={() => setImgError(true)}
          className={cn(
            'rounded-[8px] object-cover border border-stone-400 bg-stone-100',
            sizes[size] || sizes.md
          )}
        />
      ) : (
        <div
          className={cn(
            'rounded-[8px] bg-stone-200 text-ink border border-stone-400 font-mono font-semibold flex items-center justify-center',
            sizes[size] || sizes.md
          )}
        >
          {getInitials(name)}
        </div>
      )}

      {status && (
        <span
          className={cn(
            'absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-[3px] ring-2 ring-bone',
            status === 'online' && 'bg-petrol',
            status === 'busy' && 'bg-vermilion',
            status === 'offline' && 'bg-stone-500'
          )}
          aria-hidden="true"
        />
      )}
    </div>
  );
};

export const AvatarGroup = ({
  users = [],
  max = 3,
  size = 'sm',
  className = '',
}) => {
  const visibleUsers = users.slice(0, max);
  const remainingCount = users.length - max;

  return (
    <div className={cn('flex items-center -space-x-1.5 overflow-hidden p-0.5', className)}>
      {visibleUsers.map((user, idx) => (
        <div key={user.id || user._id || idx} className="relative">
          <Avatar
            src={user.avatar || user.avatarUrl}
            name={user.name}
            size={size}
            className="ring-2 ring-bone rounded-[8px]"
          />
        </div>
      ))}
      {remainingCount > 0 && (
        <div
          className={cn(
            'rounded-[8px] bg-stone-200 border border-stone-400 text-ink font-mono font-semibold flex items-center justify-center ring-2 ring-bone text-[11px] tabular-nums',
            size === 'xs' ? 'w-6 h-6' : size === 'sm' ? 'w-8 h-8' : 'w-9 h-9'
          )}
        >
          +{remainingCount}
        </div>
      )}
    </div>
  );
};

export default Avatar;
