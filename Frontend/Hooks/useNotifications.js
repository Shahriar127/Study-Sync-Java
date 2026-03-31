import { useEffect, useCallback, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  addNotification,
  setNotifications,
  markAsRead as markAsReadAction,
  markAllAsRead as markAllAsReadAction,
  deleteNotification as deleteNotificationAction,
  setConnected,
  setLoading,
  setError,
} from '../Redux/notificationSlice';
import {
  getNotifications,
  markNotificationAsRead,
  deleteNotification,
} from '../Server/Axios/notificationAPI';

export function useNotifications() {
  const dispatch = useDispatch();
  const notificationClientRef = useRef(null);
  const notifications = useSelector((state) => state.notifications?.notifications || []);
  const unreadCount = useSelector((state) => state.notifications?.unreadCount || 0);
  const isConnected = useSelector((state) => state.notifications?.isConnected || false);

  // Get auth token and user ID from Redux or localStorage
  const loginState = useSelector((state) => state.logIn);
  const authToken = loginState?.token;
  const userId = loginState?.user?.email || localStorage.getItem('email');

  // Initialize notifications on mount
  useEffect(() => {
    const initializeNotifications = async () => {
      try {
        dispatch(setLoading(true));

        // Try to fetch initial notifications from API
        try {
          const response = await getNotifications();
          dispatch(setNotifications(response.data || []));
        } catch (apiError) {
          console.warn('Failed to fetch notifications from API:', apiError.message);
          // Continue even if API fails - notifications will be empty until backend is available
          dispatch(setNotifications([]));
        }

        // Connect to WebSocket if we have auth info
        if (userId && authToken) {
          try {
            const { default: notificationClient } = await import('../Server/WebSocket/notificationClient');
            notificationClientRef.current = notificationClient;

            await notificationClient.connect(userId, authToken, (notification) => {
              // Handle incoming notification
              if (notification.type === 'CONNECTED') {
                dispatch(setConnected(true));
              } else if (notification.type === 'MARK_ALL_READ') {
                dispatch(markAllAsReadAction());
              } else if (notification.type === 'READ_CONFIRMED') {
                dispatch(markAsReadAction(notification.notificationId));
              } else if (notification.type === 'DELETED') {
                dispatch(deleteNotificationAction(notification.notificationId));
              } else {
                // Regular notification
                dispatch(addNotification(notification));
              }
            });

            dispatch(setConnected(true));
          } catch (wsError) {
            console.warn('Failed to connect to WebSocket:', wsError.message);
            // Continue without WebSocket - app will work without real-time notifications
            dispatch(setConnected(false));
          }
        }

        dispatch(setLoading(false));
      } catch (error) {
        console.error('Failed to initialize notifications:', error);
        dispatch(setError(error.message));
        dispatch(setLoading(false));
      }
    };

    initializeNotifications();

    // Cleanup on unmount
    return () => {
      try {
        notificationClientRef.current?.disconnect();
      } catch (error) {
        console.warn('Error disconnecting notification client:', error);
      }
      dispatch(setConnected(false));
    };
  }, [userId, authToken, dispatch]);

  // Mark notification as read
  const markAsRead = useCallback(
    async (notificationId) => {
      try {
        // Send to backend
        const response = await markNotificationAsRead(notificationId);
        
        // Update local state
        dispatch(markAsReadAction(notificationId));

        // Also send via WebSocket
        notificationClientRef.current?.markAsRead(notificationId);

        return response;
      } catch (error) {
        console.error('Failed to mark notification as read:', error);
        dispatch(setError(error.message));
      }
    },
    [dispatch]
  );

  // Delete notification
  const deleteNotif = useCallback(
    async (notificationId) => {
      try {
        // Send to backend
        const response = await deleteNotification(notificationId);

        // Update local state
        dispatch(deleteNotificationAction(notificationId));

        // Also send via WebSocket
        notificationClientRef.current?.deleteNotification(notificationId);

        return response;
      } catch (error) {
        console.error('Failed to delete notification:', error);
        dispatch(setError(error.message));
      }
    },
    [dispatch]
  );

  // Mark all as read
  const markAllAsRead = useCallback(async () => {
    try {
      // Send via WebSocket
      notificationClientRef.current?.markAllAsRead();

      // Update local state
      dispatch(markAllAsReadAction());
    } catch (error) {
      console.error('Failed to mark all as read:', error);
      dispatch(setError(error.message));
    }
  }, [dispatch]);

  return {
    notifications,
    unreadCount,
    isConnected,
    markAsRead,
    deleteNotif,
    markAllAsRead,
  };
}
