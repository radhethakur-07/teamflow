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
    xs: 'w-6 h-6 text-[10px]',
    sm: 'w-7 h-7 text-[10px]',
    md: 'w-9 h-9 text-xs',
    lg: 'w-11 h-11 text-sm',
    xl: 'w-16 h-16 text-lg font-extrabold',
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
          alt={name}
          onError={() => setImgError(true)}
          className={cn(
            'object-cover border-2 border-ink bg-paper-100',
            sizes[size] || sizes.md
          )}
        />
      ) : (
        <div
          className={cn(
            'bg-ochre-400 text-ink font-mono font-bold flex items-center justify-center border-2 border-ink',
            sizes[size] || sizes.md
          )}
        >
          {getInitials(name)}
        </div>
      )}

      {status && (
        <span
          className={cn(
            'absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 border border-ink',
            status === 'online' && 'bg-forest-500',
            status === 'busy' && 'bg-signal',
            status === 'offline' && 'bg-paper-300'
          )}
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
    <div className={cn('flex items-center -space-x-1.5 overflow-hidden', className)}>
      {visibleUsers.map((user, idx) => (
        <div key={user.id || user._id || idx} className="relative bg-white">
          <Avatar
            src={user.avatar || user.avatarUrl}
            name={user.name}
            size={size}
          />
        </div>
      ))}
      {remainingCount > 0 && (
        <div
          className={cn(
            'bg-ink text-white font-mono font-bold flex items-center justify-center border-2 border-ink text-[10px] tabular-nums',
            size === 'xs' ? 'w-6 h-6' : size === 'sm' ? 'w-7 h-7' : 'w-9 h-9'
          )}
        >
          +{remainingCount}
        </div>
      )}
    </div>
  );
};

export default Avatar;
