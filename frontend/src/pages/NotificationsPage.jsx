import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bell,
  CheckCheck,
  Clock,
  ExternalLink,
  MessageSquare,
  CheckCircle2,
  Calendar,
} from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import Tabs from '../components/common/Tabs.jsx';
import Button from '../components/common/Button.jsx';
import EmptyState from '../components/common/EmptyState.jsx';

export const NotificationsPage = () => {
  const { notifications, markAllNotificationsRead, markNotificationRead } = useApp();
  const [activeTab, setActiveTab] = useState('all');

  const filteredNotifications = notifications.filter((n) => {
    if (activeTab === 'unread') return !n.read;
    if (activeTab === 'assigned') return n.type === 'ASSIGNED';
    if (activeTab === 'system') return n.type === 'SYSTEM';
    return true;
  });

  const unreadCount = notifications.filter((n) => !n.read).length;

  const getTypeIcon = (type) => {
    switch (type) {
      case 'ASSIGNED':
        return CheckCircle2;
      case 'COMMENT':
        return MessageSquare;
      case 'DUE':
        return Calendar;
      default:
        return Bell;
    }
  };

  return (
    <div className="space-y-6 text-left max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-paper-200">
        <div>
          <h1 className="text-2xl md:text-3xl font-heading font-bold text-ink">
            Notifications
          </h1>
          <p className="text-sm text-ink-500 mt-1">
            Real-time mentions, task assignments, and activity updates.
          </p>
        </div>

        {unreadCount > 0 && (
          <Button
            variant="secondary"
            size="sm"
            leftIcon={CheckCheck}
            onClick={markAllNotificationsRead}
          >
            Mark All Read
          </Button>
        )}
      </div>

      {/* Tabs */}
      <Tabs
        tabs={[
          { id: 'all', label: 'All', badge: notifications.length },
          { id: 'unread', label: 'Unread', badge: unreadCount },
          { id: 'assigned', label: 'Assignments' },
          { id: 'system', label: 'System' },
        ]}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      {/* Notification List */}
      <div className="bg-white border border-paper-200 rounded-2xl shadow-xs divide-y divide-paper-200 overflow-hidden">
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((n) => {
            const Icon = getTypeIcon(n.type);
            const notifId = n._id || n.id;
            const notifTime =
              n.time ||
              (n.createdAt
                ? new Date(n.createdAt).toLocaleDateString([], {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })
                : 'Recent');

            return (
              <div
                key={notifId}
                onClick={() => markNotificationRead(notifId)}
                className={`p-4 flex items-start gap-4 hover:bg-paper-50/70 transition-colors cursor-pointer ${
                  !n.read ? 'bg-signal-50/40' : 'bg-white'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    !n.read
                      ? 'bg-signal-50 text-signal'
                      : 'bg-paper-100 text-ink-500'
                  }`}
                >
                  <Icon className="w-4 h-4 stroke-[2]" />
                </div>

                <div className="space-y-1 flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-heading font-semibold text-ink">
                      {n.title}
                    </p>
                    <span className="text-[11px] font-mono text-ink-400 flex items-center gap-1 shrink-0">
                      <Clock className="w-3 h-3 stroke-[2]" />
                      {notifTime}
                    </span>
                  </div>

                  <p className="text-xs text-ink-600 leading-relaxed">
                    {n.message}
                  </p>

                  {n.link && (
                    <div className="pt-1">
                      <Link
                        to={n.link}
                        className="inline-flex items-center gap-1 text-xs font-medium text-signal hover:underline"
                      >
                        <span>Open resource</span>
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                    </div>
                  )}
                </div>

                {!n.read && (
                  <span className="w-2 h-2 rounded-full bg-signal flex-shrink-0 mt-2" />
                )}
              </div>
            );
          })
        ) : (
          <div className="p-10 bg-paper-50/40">
            <EmptyState
              icon={Bell}
              title="All caught up"
              description="No notifications match this filter."
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;
