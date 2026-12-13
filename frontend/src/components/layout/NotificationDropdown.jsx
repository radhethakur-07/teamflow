import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCheck, Clock, ExternalLink } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import Badge from '../common/Badge.jsx';

export const NotificationDropdown = ({ isOpen, onClose }) => {
  const { notifications, markAllNotificationsRead, markNotificationRead } = useApp();
  const unreadCount = notifications.filter((n) => !n.read).length;

  if (!isOpen) return null;

  return (
    <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-paper-200 rounded-2xl shadow-elevated overflow-hidden z-50 text-left">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-paper-200 bg-paper-50">
        <div className="flex items-center gap-2">
          <span className="font-heading font-bold text-xs text-ink">
            Notifications
          </span>
          {unreadCount > 0 && (
            <Badge variant="signal" size="sm">
              {unreadCount} new
            </Badge>
          )}
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            onClick={markAllNotificationsRead}
            className="text-xs font-medium text-signal hover:text-signal-600 flex items-center gap-1 transition-colors"
          >
            <CheckCheck className="w-3.5 h-3.5 stroke-[2]" />
            <span>Mark all read</span>
          </button>
        )}
      </div>

      {/* List */}
      <div className="max-h-80 overflow-y-auto divide-y divide-paper-200">
        {notifications.length > 0 ? (
          notifications.map((n) => {
            const notifId = n._id || n.id;
            const notifTime =
              n.time ||
              (n.createdAt
                ? new Date(n.createdAt).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })
                : 'Recent');

            return (
              <div
                key={notifId}
                onClick={() => markNotificationRead(notifId)}
                className={`p-3.5 transition-colors cursor-pointer hover:bg-paper-50 flex items-start gap-3 ${
                  !n.read ? 'bg-signal-50/50' : 'bg-white'
                }`}
              >
                <div
                  className={`w-2 h-2 mt-1.5 rounded-full flex-shrink-0 ${
                    !n.read ? 'bg-signal' : 'bg-paper-300'
                  }`}
                />
                <div className="space-y-1 flex-1 min-w-0">
                  <p className="text-xs font-heading font-semibold text-ink leading-snug">
                    {n.title}
                  </p>
                  <p className="text-xs text-ink-600 line-clamp-2 leading-relaxed">
                    {n.message}
                  </p>
                  <div className="flex items-center gap-2 pt-0.5 text-[11px] font-mono text-ink-400">
                    <Clock className="w-3 h-3" />
                    <span>{notifTime}</span>
                    {n.link && (
                      <Link
                        to={n.link}
                        onClick={onClose}
                        className="text-signal hover:underline inline-flex items-center gap-0.5 ml-auto font-sans font-medium"
                      >
                        <span>Open</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="p-8 text-center text-xs text-ink-500">
            You&apos;re all caught up — no new notifications.
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-2.5 border-t border-paper-200 bg-paper-50 text-center">
        <Link
          to="/notifications"
          onClick={onClose}
          className="text-xs font-medium text-signal hover:text-signal-600 transition-colors"
        >
          View all notifications &rarr;
        </Link>
      </div>
    </div>
  );
};

export default NotificationDropdown;
