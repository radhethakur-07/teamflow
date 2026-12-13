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
    xs: 'w-6 h-6 text-[10px] rounded-lg',
    sm: 'w-8 h-8 text-[10px] rounded-xl',
    md: 'w-9 h-9 text-xs rounded-xl',
    lg: 'w-11 h-11 text-sm rounded-xl',
    xl: 'w-16 h-16 text-lg font-extrabold rounded-2xl',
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
            'object-cover border-2 border-ink bg-paper-100 shadow-clay-xs',
            sizes[size] || sizes.md
          )}
        />
      ) : (
        <div
          className={cn(
            'bg-ochre-400 text-ink font-mono font-bold flex items-center justify-center border-2 border-ink shadow-clay-xs',
            sizes[size] || sizes.md
          )}
        >
          {getInitials(name)}
        </div>
      )}

      {status && (
        <span
          className={cn(
            'absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-sm border-2 border-ink',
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
    <div className={cn('flex items-center -space-x-2 overflow-hidden p-0.5', className)}>
      {visibleUsers.map((user, idx) => (
        <div key={user.id || user._id || idx} className="relative">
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
            'bg-ink text-white font-mono font-bold flex items-center justify-center border-2 border-ink rounded-lg text-[10px] tabular-nums shadow-clay-xs',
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
