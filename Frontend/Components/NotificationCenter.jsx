import { useEffect, useState } from 'react';
import { useNotifications } from '../Hooks/useNotifications';
import { Trash2, CheckCheck, Eye, EyeOff } from 'lucide-react';

export default function NotificationCenter() {
  const { notifications, markAsRead, deleteNotif, markAllAsRead } = useNotifications();
  const [filter, setFilter] = useState('all'); // all, unread
  const [sortBy, setSortBy] = useState('newest'); // newest, oldest

  const filteredNotifications = notifications.filter((n) => {
    if (filter === 'unread') {
      return !n.isRead;
    }
    return true;
  });

  const sortedNotifications = [...filteredNotifications].sort((a, b) => {
    const dateA = new Date(a.createdAt).getTime();
    const dateB = new Date(b.createdAt).getTime();
    return sortBy === 'newest' ? dateB - dateA : dateA - dateB;
  });

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Notifications</h1>
        <p className="text-gray-600">
          {unreadCount > 0
            ? `You have ${unreadCount} unread notification${unreadCount !== 1 ? 's' : ''}`
            : 'No unread notifications'}
        </p>
      </div>

      {/* Controls */}
      <div className="mb-6 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="flex gap-4">
          {/* Filter */}
          <div>
            <label className="text-sm text-gray-600 block mb-1">Filter:</label>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All</option>
              <option value="unread">Unread</option>
            </select>
          </div>

          {/* Sort */}
          <div>
            <label className="text-sm text-gray-600 block mb-1">Sort:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
            </select>
          </div>
        </div>

        {/* Mark All as Read Button */}
        {unreadCount > 0 && (
          <button
            onClick={markAllAsRead}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
          >
            <CheckCheck size={16} />
            Mark all as read
          </button>
        )}
      </div>

      {/* Notifications List */}
      <div className="space-y-4">
        {sortedNotifications.length > 0 ? (
          sortedNotifications.map((notification) => (
            <div
              key={notification.id}
              className={`p-6 rounded-lg border transition ${
                notification.isRead
                  ? 'bg-gray-50 border-gray-200 hover:border-gray-300'
                  : 'bg-blue-50 border-blue-200 hover:border-blue-300 shadow-sm'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {notification.title}
                    </h3>
                    {!notification.isRead && (
                      <span className="inline-block w-2 h-2 bg-blue-600 rounded-full"></span>
                    )}
                  </div>
                  <p className="text-gray-700 mb-3">{notification.message}</p>

                  {/* Metadata */}
                  <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                    <span>{new Date(notification.createdAt).toLocaleString()}</span>
                    {notification.relatedEntityType && (
                      <span className="px-2 py-1 bg-gray-200 rounded text-xs font-medium text-gray-700">
                        {notification.relatedEntityType}
                      </span>
                    )}
                    <span className="px-2 py-1 bg-gray-200 rounded text-xs font-medium text-gray-700">
                      {notification.type}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 pt-4 border-t border-gray-200">
                {!notification.isRead && (
                  <button
                    onClick={() => markAsRead(notification.id)}
                    className="flex items-center gap-2 px-4 py-2 text-blue-600 hover:bg-blue-100 rounded transition text-sm font-medium"
                  >
                    <Eye size={16} />
                    Mark as read
                  </button>
                )}
                <button
                  onClick={() => deleteNotif(notification.id)}
                  className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-100 rounded transition text-sm font-medium"
                >
                  <Trash2 size={16} />
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No notifications to display</p>
          </div>
        )}
      </div>
    </div>
  );
}
