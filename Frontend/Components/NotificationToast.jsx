import { useState, useEffect } from 'react';
import { useNotifications } from '../Hooks/useNotifications';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';

export default function NotificationToast() {
  const { notifications = [] } = useNotifications() || {};
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    if (!Array.isArray(notifications) || notifications.length === 0) return;
    
    // Show toast for new unread notifications
    const newNotifications = notifications.filter(
      (n) => !n.isRead && !toasts.some((t) => t.id === n.id)
    );

    newNotifications.forEach((notification) => {
      const toastId = `${notification.id}-${Date.now()}`;
      const toast = {
        id: toastId,
        notification,
      };

      setToasts((prev) => [...prev, toast]);

      // Auto-dismiss after 5 seconds
      const timer = setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== toastId));
      }, 5000);

      return () => clearTimeout(timer);
    });
  }, [notifications]);

  const getToastStyles = (type) => {
    const baseStyles = 'p-4 rounded-lg flex items-start gap-3 shadow-lg';
    const types = {
      ASSIGNMENT_CREATED: 'bg-blue-50 border border-blue-200',
      SUBMISSION_RECEIVED: 'bg-green-50 border border-green-200',
      GRADE_POSTED: 'bg-purple-50 border border-purple-200',
      ANNOUNCEMENT: 'bg-yellow-50 border border-yellow-200',
      GENERAL: 'bg-gray-50 border border-gray-200',
    };
    return `${baseStyles} ${types[type] || types.GENERAL}`;
  };

  const getIcon = (type) => {
    const icons = {
      ASSIGNMENT_CREATED: <Info className="text-blue-600 mt-1" size={20} />,
      SUBMISSION_RECEIVED: <CheckCircle className="text-green-600 mt-1" size={20} />,
      GRADE_POSTED: <CheckCircle className="text-purple-600 mt-1" size={20} />,
      ANNOUNCEMENT: <AlertCircle className="text-yellow-600 mt-1" size={20} />,
      GENERAL: <Info className="text-gray-600 mt-1" size={20} />,
    };
    return icons[type] || icons.GENERAL;
  };

  return (
    <div className="fixed top-4 right-4 z-[9999] space-y-3 max-w-md">
      {toasts.map((toast) => (
        <div key={toast.id} className={getToastStyles(toast.notification.type)}>
          <div>{getIcon(toast.notification.type)}</div>
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-sm text-gray-900 mb-1">
              {toast.notification.title}
            </h4>
            <p className="text-sm text-gray-700 line-clamp-2">
              {toast.notification.message}
            </p>
          </div>
          <button
            onClick={() =>
              setToasts((prev) => prev.filter((t) => t.id !== toast.id))
            }
            className="text-gray-400 hover:text-gray-600 transition mt-1"
          >
            <X size={18} />
          </button>
        </div>
      ))}
    </div>
  );
}
