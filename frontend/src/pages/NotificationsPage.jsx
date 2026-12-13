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
      {/* Stepped Warm Stone Header */}
      <div className="bg-stone-100 border border-stone-400 rounded-[12px] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4 shadow-xs">
        <div>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-ink tracking-[-0.03em]">
            Notifications &amp; Alerts
          </h1>
          <p className="text-sm text-ink-600 font-medium mt-1">
            Mentions, task assignments, and project updates across your studio.
          </p>
        </div>

        {unreadCount > 0 && (
          <Button
            variant="petrol"
            size="sm"
            leftIcon={CheckCheck}
            onClick={markAllNotificationsRead}
          >
            Mark All Read
          </Button>
        )}
      </div>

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
      <div className="bg-stone-50 border border-stone-400 rounded-[12px] divide-y divide-stone-300 overflow-hidden shadow-xs">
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
                className={`p-4 px-5 flex items-start gap-4 hover:bg-stone-100 transition-colors cursor-pointer ${
                  !n.read ? 'bg-vermilion-50/70' : 'bg-stone-50'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-[8px] border flex items-center justify-center flex-shrink-0 ${
                    !n.read
                      ? 'bg-vermilion-100 border-vermilion/30 text-vermilion'
                      : 'bg-stone-200 border-stone-300 text-ink-600'
                  }`}
                >
                  <Icon className="w-4 h-4 stroke-[2]" />
                </div>

                <div className="space-y-1 flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-heading font-semibold text-ink">
                      {n.title}
                    </p>
                    <span className="text-[11px] font-mono text-ink-500 flex items-center gap-1 shrink-0">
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
                        className="inline-flex items-center gap-1 text-xs font-semibold text-petrol hover:text-ink hover:underline"
                      >
                        <span>Open resource</span>
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                    </div>
                  )}
                </div>

                {!n.read && (
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-vermilion flex-shrink-0 mt-2" />
                )}
              </div>
            );
          })
        ) : (
          <div className="p-10 bg-stone-100">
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
