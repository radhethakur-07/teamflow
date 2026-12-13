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
    <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border-2 border-ink rounded-2xl shadow-clay-lg overflow-hidden z-50 text-left">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b-2 border-ink bg-ochre-100">
        <div className="flex items-center gap-2">
          <span className="font-heading font-extrabold uppercase text-xs tracking-wider text-ink">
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
            className="text-[11px] font-mono font-bold uppercase text-ink hover:text-signal flex items-center gap-1 transition-colors"
          >
            <CheckCheck className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Mark all read</span>
          </button>
        )}
      </div>

      {/* List */}
      <div className="max-h-80 overflow-y-auto divide-y-2 divide-ink">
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
                className={`p-3.5 transition-colors cursor-pointer hover:bg-ochre-50 flex items-start gap-3 ${
                  !n.read ? 'bg-peach-50' : 'bg-white'
                }`}
              >
                <div
                  className={`w-2.5 h-2.5 mt-1 rounded-sm border border-ink flex-shrink-0 ${
                    !n.read ? 'bg-signal' : 'bg-paper-200'
                  }`}
                />
                <div className="space-y-1 flex-1 min-w-0">
                  <p className="text-xs font-heading font-bold text-ink leading-snug">
                    {n.title}
                  </p>
                  <p className="text-xs text-ink-600 line-clamp-2 leading-relaxed">
                    {n.message}
                  </p>
                  <div className="flex items-center gap-2 pt-1 text-[10px] font-mono text-ink-500">
                    <Clock className="w-3 h-3" />
                    <span>{notifTime}</span>
                    {n.link && (
                      <Link
                        to={n.link}
                        onClick={onClose}
                        className="text-ink hover:text-signal underline inline-flex items-center gap-0.5 ml-auto font-bold uppercase"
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
          <div className="p-8 text-center text-xs font-mono text-ink-500">
            Queue clear — zero notifications.
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-2.5 border-t-2 border-ink bg-paper-100 text-center">
        <Link
          to="/notifications"
          onClick={onClose}
          className="text-xs font-heading font-bold uppercase tracking-wider text-ink hover:text-signal transition-colors"
        >
          View notification center &rarr;
        </Link>
      </div>
    </div>
  );
};

export default NotificationDropdown;
