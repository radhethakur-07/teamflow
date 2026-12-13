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
    <header className="sticky top-0 z-30 bg-cream/90 backdrop-blur-md border-b border-cream-300 px-4 md:px-8 py-3 flex items-center justify-between gap-4">
      {/* Left: Mobile menu toggle & Command Search */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          className="md:hidden p-2 bg-cream-50 border-2 border-forest-900 rounded-xl text-forest-900 hover:bg-sakura-100 transition-colors focus-visible:outline-none"
          aria-label="Open navigation menu"
        >
          <Menu className="w-4 h-4 stroke-[2]" aria-hidden="true" />
        </button>

        {/* Global Search Trigger */}
        <button
          type="button"
          onClick={onOpenSearch}
          className="flex items-center gap-2.5 px-3.5 py-2 bg-cream-50 border border-forest-900/20 rounded-xl text-forest-900/75 hover:bg-peach-50 hover:border-forest-900 transition-[background-color,border-color,box-shadow] shadow-xs text-xs w-44 sm:w-64 md:w-80 text-left focus-visible:outline-none"
        >
          <Search className="w-4 h-4 flex-shrink-0 text-forest-700 stroke-[2]" aria-hidden="true" />
          <span className="truncate font-medium">Search tasks, projects, members...</span>
          <kbd className="ml-auto hidden sm:inline-flex items-center px-1.5 py-0.5 bg-sakura-100 rounded-md text-[11px] text-sakura-700 font-mono font-bold border border-sakura-300">
            Ctrl K
          </kbd>
        </button>
      </div>

      {/* Right Actions: New Task, Notifications & Profile */}
      <div ref={actionsRef} className="flex items-center gap-2.5">
        <Button
          variant="sakura"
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
            className="p-2 bg-cream-50 border border-forest-900/20 rounded-xl text-forest-900 hover:bg-sakura-100 hover:border-forest-900 transition-colors relative focus-visible:outline-none min-w-[38px] min-h-[38px] flex items-center justify-center shadow-xs"
            aria-label="View notifications"
          >
            <Bell className="w-4 h-4 stroke-[2]" aria-hidden="true" />
            {unreadCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[19px] h-[19px] px-1 bg-forest-900 text-sakura-200 border border-sakura-200 rounded-full text-[11px] font-mono font-bold flex items-center justify-center tabular-nums">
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
            className="flex items-center rounded-full border-2 border-forest-900/25 bg-cream-50 hover:border-forest-900 hover:ring-2 hover:ring-sakura-200 transition-[border-color,box-shadow] focus-visible:outline-none p-0.5 shadow-xs"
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
