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
    xs: 'w-6 h-6 text-[11px]',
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
            'rounded-full object-cover ring-1 ring-forest-300/60 bg-ivory',
            sizes[size] || sizes.md
          )}
        />
      ) : (
        <div
          className={cn(
            'rounded-full bg-sakura-100 text-sakura-700 font-sans font-bold flex items-center justify-center ring-1 ring-sakura-200',
            sizes[size] || sizes.md
          )}
        >
          {getInitials(name)}
        </div>
      )}

      {status && (
        <span
          className={cn(
            'absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full ring-2 ring-white',
            status === 'online' && 'bg-forest-700',
            status === 'busy' && 'bg-sakura-400',
            status === 'offline' && 'bg-ink-400'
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
    <div className={cn('flex items-center -space-x-2 overflow-hidden p-0.5', className)}>
      {visibleUsers.map((user, idx) => (
        <div key={user.id || user._id || idx} className="relative">
          <Avatar
            src={user.avatar || user.avatarUrl}
            name={user.name}
            size={size}
            className="ring-2 ring-white rounded-full"
          />
        </div>
      ))}
      {remainingCount > 0 && (
        <div
          className={cn(
            'rounded-full bg-forest-100 text-forest-900 font-mono font-semibold flex items-center justify-center ring-2 ring-white text-[11px] tabular-nums',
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
