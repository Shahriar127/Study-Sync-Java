import { useState } from 'react';
import { useNotifications } from '../Hooks/useNotifications';
import { Bell, X, CheckCheck } from 'lucide-react';

export default function NotificationBell({ variant = 'navbar' }) {
  const { notifications = [], unreadCount = 0, markAsRead = () => {}, deleteNotif = () => {}, markAllAsRead = () => {} } = useNotifications() || {};
  const [isOpen, setIsOpen] = useState(false);

  const textColor = variant === 'navbar' ? 'text-white hover:text-gray-100' : 'text-gray-600 hover:text-gray-900';

  const recentNotifications = Array.isArray(notifications) ? notifications.slice(0, 5) : [];

  const handleMarkAsRead = (e, notificationId) => {
    e.stopPropagation();
    if (typeof markAsRead === 'function') {
      markAsRead(notificationId);
    }
  };

  const handleDelete = (e, notificationId) => {
    e.stopPropagation();
    if (typeof deleteNotif === 'function') {
      deleteNotif(notificationId);
    }
  };

  return (
    <div className="relative">
      {/* Bell Icon Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`relative p-2 ${textColor} transition`}
        title="Notifications"
      >
        <Bell size={24} />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1 -translate-y-1 bg-red-600 rounded-full">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-96 bg-white rounded-lg shadow-xl z-50 border border-gray-200">
          {/* Header */}
          <div className="p-4 border-b border-gray-200 flex justify-between items-center">
            <h3 className="text-lg font-semibold">Notifications</h3>
            {unreadCount > 0 && (
              <button
                onClick={() => {
                  if (typeof markAllAsRead === 'function') {
                    markAllAsRead();
                  }
                }}
                className="text-xs text-blue-600 hover:text-blue-800 font-medium"
              >
                Mark all as read
              </button>
            )}
          </div>

          {/* Notifications List */}
          <div className="max-h-96 overflow-y-auto">
            {recentNotifications.length > 0 ? (
              recentNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-4 border-b border-gray-100 hover:bg-gray-50 transition cursor-pointer ${
                    !notification.isRead ? 'bg-blue-50' : ''
                  }`}
                  onClick={() => {
                    if (typeof markAsRead === 'function') {
                      markAsRead(notification.id);
                    }
                  }}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="font-semibold text-sm text-gray-900">
                        {notification.title}
                      </p>
                      <p className="text-xs text-gray-600 mt-1">
                        {notification.message}
                      </p>
                      <p className="text-xs text-gray-400 mt-2">
                        {new Date(notification.createdAt).toLocaleString()}
                      </p>
                    </div>
                    {!notification.isRead && (
                      <div className="ml-2 w-2 h-2 bg-blue-600 rounded-full mt-1 mt-2"></div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-2 flex gap-2">
                    {!notification.isRead && (
                      <button
                        onClick={(e) => handleMarkAsRead(e, notification.id)}
                        className="text-xs px-2 py-1 text-blue-600 hover:bg-blue-100 rounded transition"
                        title="Mark as read"
                      >
                        <CheckCheck size={14} className="inline mr-1" />
                        Read
                      </button>
                    )}
                    <button
                      onClick={(e) => handleDelete(e, notification.id)}
                      className="text-xs px-2 py-1 text-red-600 hover:bg-red-100 rounded transition"
                      title="Delete"
                    >
                      <X size={14} className="inline mr-1" />
                      Delete
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center">
                <Bell size={32} className="mx-auto text-gray-300 mb-2" />
                <p className="text-gray-500 text-sm">No notifications</p>
              </div>
            )}
          </div>

          {/* Footer */}
          {notifications.length > 5 && (
            <div className="p-4 border-t border-gray-200 text-center">
              <a
                href="/app/notifications"
                onClick={() => setIsOpen(false)}
                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
              >
                View all notifications
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
