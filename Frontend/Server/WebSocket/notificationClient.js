import SockJS from 'sockjs-client';
import Stomp from 'stompjs';

class NotificationWebSocketClient {
  constructor() {
    this.client = null;
    this.isConnected = false;
    this.subscriptions = [];
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 5;
    this.reconnectDelay = 3000;
  }

  connect(userId, authToken, onMessageCallback) {
    return new Promise((resolve, reject) => {
      try {
        const socket = new SockJS('http://localhost:8082/notifications');
        this.client = Stomp.over(socket);

        // Set up headers with auth token
        const headers = {};
        if (authToken) {
          headers['Authorization'] = `Bearer ${authToken}`;
        }

        this.client.connect(
          headers,
          (frame) => {
            console.log('WebSocket Connected:', frame);
            this.isConnected = true;
            this.reconnectAttempts = 0;

            // Subscribe to user-specific notification queue
            this.subscribeToNotifications(userId, onMessageCallback);

            resolve(this.client);
          },
          (error) => {
            console.error('WebSocket Connection Error:', error);
            this.isConnected = false;
            this.handleReconnect(userId, authToken, onMessageCallback);
            reject(error);
          }
        );

        // Handle disconnection
        this.client.onclose = () => {
          this.isConnected = false;
          console.log('WebSocket Disconnected');
          this.handleReconnect(userId, authToken, onMessageCallback);
        };
      } catch (error) {
        console.error('Failed to set up WebSocket:', error);
        reject(error);
      }
    });
  }

  subscribeToNotifications(userId, onMessageCallback) {
    if (!this.client || !this.client.connected) {
      console.error('WebSocket not connected');
      return;
    }

    // Subscribe to user's notification queue
    const subscription = this.client.subscribe(
      `/user/${userId}/queue/notifications`,
      (message) => {
        try {
          const notification = JSON.parse(message.body);
          console.log('Notification received:', notification);
          if (onMessageCallback) {
            onMessageCallback(notification);
          }
        } catch (error) {
          console.error('Error parsing notification:', error);
        }
      }
    );

    this.subscriptions.push(subscription);
  }

  sendMessage(destination, payload) {
    if (!this.client || !this.client.connected) {
      console.error('WebSocket not connected');
      return;
    }

    this.client.send(destination, {}, JSON.stringify(payload));
  }

  markAsRead(notificationId) {
    this.sendMessage('/app/notifications/read', { id: notificationId });
  }

  markAllAsRead() {
    this.sendMessage('/app/notifications/read-all', {});
  }

  deleteNotification(notificationId) {
    this.sendMessage('/app/notifications/delete', { id: notificationId });
  }

  disconnect() {
    if (this.client && this.client.connected) {
      // Unsubscribe from all subscriptions
      this.subscriptions.forEach((sub) => sub.unsubscribe());
      this.subscriptions = [];

      // Disconnect
      this.client.disconnect(() => {
        console.log('WebSocket Disconnected');
        this.isConnected = false;
      });
    }
  }

  handleReconnect(userId, authToken, onMessageCallback) {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      console.log(
        `Attempting to reconnect... (${this.reconnectAttempts}/${this.maxReconnectAttempts})`
      );
      setTimeout(() => {
        this.connect(userId, authToken, onMessageCallback).catch((error) => {
          console.error('Reconnection failed:', error);
        });
      }, this.reconnectDelay * this.reconnectAttempts);
    } else {
      console.error('Max reconnection attempts reached');
    }
  }

  isConnectedToServer() {
    return this.isConnected && this.client && this.client.connected;
  }
}

export default new NotificationWebSocketClient();
