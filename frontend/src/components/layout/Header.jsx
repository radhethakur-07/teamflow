import React, { useState, useRef, useEffect } from 'react';
import { Menu, Search, Bell, Plus } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import Avatar from '../common/Avatar.jsx';
import Button from '../common/Button.jsx';
import NotificationDropdown from './NotificationDropdown.jsx';
import ProfileDropdown from './ProfileDropdown.jsx';

export const Header = ({ onOpenMobileSidebar, onOpenSearch, onOpenNewTask }) => {
  const { notifications, currentUser } = useApp();
  const { user } = useAuth();
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const actionsRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (actionsRef.current && !actionsRef.current.contains(e.target)) {
        setIsNotifOpen(false);
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const displayName = user?.name || currentUser?.name || 'Workspace Member';
  const displayAvatar = user?.avatarUrl || currentUser?.avatar;

  return (
    <header className="sticky top-0 z-30 bg-bone/95 backdrop-blur-sm border-b border-stone-300 px-4 md:px-8 py-3 flex items-center justify-between gap-4">
      {/* Left: Mobile menu toggle & Command Search */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          className="md:hidden p-2 bg-stone-100 border border-stone-400 rounded-[8px] text-ink hover:bg-stone-200 transition-colors focus-visible:outline-none"
          aria-label="Open navigation menu"
        >
          <Menu className="w-4 h-4 stroke-[2]" aria-hidden="true" />
        </button>

        {/* Global Search Trigger */}
        <button
          type="button"
          onClick={onOpenSearch}
          className="flex items-center gap-2.5 px-3.5 py-2 bg-stone-100 border border-stone-400 rounded-[8px] text-ink-600 hover:bg-stone-200 hover:text-ink transition-colors text-xs w-44 sm:w-64 md:w-80 text-left focus-visible:outline-none"
        >
          <Search className="w-4 h-4 flex-shrink-0 text-ink-500 stroke-[2]" aria-hidden="true" />
          <span className="truncate font-medium">Search tasks, projects, members…</span>
          <kbd className="ml-auto hidden sm:inline-flex items-center px-1.5 py-0.5 bg-stone-50 rounded-[6px] text-[10.5px] text-ink-600 font-mono font-medium border border-stone-300">
            Ctrl K
          </kbd>
        </button>
      </div>

      {/* Right Actions */}
      <div ref={actionsRef} className="flex items-center gap-2.5">
        <Button
          variant="primary"
          size="sm"
          leftIcon={Plus}
          onClick={onOpenNewTask}
          className="hidden sm:inline-flex"
        >
          New Task
        </Button>

        {/* Notification Bell Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setIsNotifOpen(!isNotifOpen);
              setIsProfileOpen(false);
            }}
            className="p-2 bg-stone-100 border border-stone-400 rounded-[8px] text-ink hover:bg-stone-200 transition-colors relative focus-visible:outline-none min-w-[38px] min-h-[38px] flex items-center justify-center"
            aria-label="View notifications"
          >
            <Bell className="w-4 h-4 stroke-[2]" aria-hidden="true" />
            {unreadCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 bg-vermilion text-bone rounded-[6px] text-[10.5px] font-mono font-semibold flex items-center justify-center tabular-nums">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>

          <NotificationDropdown
            isOpen={isNotifOpen}
            onClose={() => setIsNotifOpen(false)}
          />
        </div>

        {/* Profile Avatar Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setIsProfileOpen(!isProfileOpen);
              setIsNotifOpen(false);
            }}
            className="flex items-center border border-stone-400 bg-stone-100 hover:bg-stone-200 transition-colors focus-visible:outline-none p-0.5 rounded-[8px]"
            aria-label="User profile menu"
          >
            <Avatar
              src={displayAvatar}
              name={displayName}
              size="sm"
              status="online"
            />
          </button>

          <ProfileDropdown
            isOpen={isProfileOpen}
            onClose={() => setIsProfileOpen(false)}
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
