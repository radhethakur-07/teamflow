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
    <header className="sticky top-0 z-30 bg-paper-50 border-b-2 border-ink px-4 md:px-8 py-3 flex items-center justify-between gap-4">
      {/* Left: Mobile menu toggle & Command Search */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileSidebar}
          className="md:hidden p-2 bg-white border-2 border-ink rounded-xl text-ink shadow-clay-xs hover:bg-ochre-400 active:translate-x-[1px] active:translate-y-[1px] active:shadow-clay-pressed focus-visible:outline-none transition-all"
          aria-label="Open navigation menu"
        >
          <Menu className="w-4 h-4 stroke-[2.5]" />
        </button>

        {/* Global Search Trigger */}
        <button
          type="button"
          onClick={onOpenSearch}
          className="flex items-center gap-2.5 px-3.5 py-2 bg-white border-2 border-ink rounded-xl shadow-clay-xs text-ink-500 hover:bg-ochre-50 hover:text-ink transition-colors text-xs w-44 sm:w-64 md:w-80 text-left focus-visible:outline-none"
        >
          <Search className="w-4 h-4 flex-shrink-0 text-ink stroke-[2.25]" />
          <span className="truncate font-medium">Search tasks, projects...</span>
          <kbd className="ml-auto hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 bg-paper-100 rounded-md text-[10px] text-ink font-mono font-bold border border-ink">
            CTRL+K
          </kbd>
        </button>
      </div>

      {/* Right Actions: New Task, Notifications & Profile */}
      <div ref={actionsRef} className="flex items-center gap-3">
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
            className="p-2 bg-white border-2 border-ink rounded-xl shadow-clay-xs text-ink hover:bg-ochre-400 transition-all relative focus-visible:outline-none active:translate-x-[1px] active:translate-y-[1px] active:shadow-clay-pressed"
            aria-label="View notifications"
          >
            <Bell className="w-4 h-4 stroke-[2.25]" />
            {unreadCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[19px] h-[19px] px-1 bg-signal border-2 border-ink rounded-lg text-[10px] font-mono font-bold text-ink flex items-center justify-center tabular-nums shadow-clay-xs">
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
            className="flex items-center border-2 border-ink rounded-xl bg-white hover:bg-ochre-50 shadow-clay-xs hover:-translate-x-[1px] hover:-translate-y-[1px] transition-all focus-visible:outline-none p-0.5"
            aria-label="User profile menu"
          >
            <Avatar
              src={displayAvatar}
              name={displayName}
              size="sm"
              status="online"
              className="[&_img]:border-0 [&_div]:border-0"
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
