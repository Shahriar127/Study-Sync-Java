package supadev.example.MBSTU_StudySync.service;

import lombok.RequiredArgsConstructor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;
import supadev.example.MBSTU_StudySync.model.Notification;
import supadev.example.MBSTU_StudySync.model.NotificationType;
import supadev.example.MBSTU_StudySync.repo.NotificationRepository;

import java.util.List;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final SimpMessagingTemplate messagingTemplate;

    // 🔔 Create generic notification & broadcast
    public Notification createNotificationAndBroadcast(String recipientId,
                                                       NotificationType type,
                                                       String title,
                                                       String message,
                                                       String relatedEntityId,
                                                       String relatedEntityType) {

        Notification notification = new Notification();
        notification.setRecipientId(recipientId);
        notification.setType(type);
        notification.setTitle(title);
        notification.setMessage(message);
        notification.setRelatedEntityId(relatedEntityId);
        notification.setRelatedEntityType(relatedEntityType);

        Notification saved = notificationRepository.save(notification);
        
        // Broadcast via WebSocket
        broadcastToUser(recipientId, saved);
        
        return saved;
    }

    // 📢 Assignment notification to students
    public void sendAssignmentNotification(String studentId, String assignmentName) {
        createNotificationAndBroadcast(
                studentId,
                NotificationType.ASSIGNMENT_CREATED,
                "New Assignment: " + assignmentName,
                "A new assignment has been posted for your course.",
                null,
                "ASSIGNMENT"
        );
    }

    // 📥 Submission received by teacher
    public void sendSubmissionNotification(String teacherId, String studentName, String assignmentName) {
        createNotificationAndBroadcast(
                teacherId,
                NotificationType.SUBMISSION_RECEIVED,
                "Submission from " + studentName,
                "New submission for " + assignmentName,
                null,
                "SUBMISSION"
        );
    }

    // 📊 Grade posted to student
    public void sendGradeNotification(String studentId, String courseCode, int score) {
        createNotificationAndBroadcast(
                studentId,
                NotificationType.GRADE_POSTED,
                "Grade Posted: " + courseCode,
                "Your grade has been updated. Score: " + score,
                courseCode,
                "GRADE"
        );
    }

    // 📢 Course announcement
    public void sendCourseAnnouncement(String userId, String message, String courseCode) {
        createNotificationAndBroadcast(
                userId,
                NotificationType.ANNOUNCEMENT,
                "Course Announcement",
                message,
                courseCode,
                "ANNOUNCEMENT"
        );
    }

    // 📥 Get all notifications
    public List<Notification> getUserNotifications(String userId) {
        return notificationRepository.findByRecipientIdOrderByCreatedAtDesc(userId);
    }

    // 📥 Get unread notifications
    public List<Notification> getUnreadNotifications(String userId) {
        return notificationRepository.findByRecipientIdAndIsReadFalse(userId);
    }

    // 🔴 Unread count
    public long getUnreadCount(String userId) {
        return notificationRepository.countByRecipientIdAndIsReadFalse(userId);
    }

    // ✅ Mark as read
    public void markAsRead(Long id, String userId) {
        Notification notification = notificationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Notification not found"));

        if (!notification.getRecipientId().equals(userId)) {
            throw new RuntimeException("Unauthorized");
        }

        notification.setRead(true);
        notificationRepository.save(notification);
        
        // Broadcast update via WebSocket
        broadcastToUser(userId, notification);
    }

    // ✅ Mark all as read
    public void markAllAsRead(String userId) {
        List<Notification> notifications =
                notificationRepository.findByRecipientIdAndIsReadFalse(userId);

        notifications.forEach(n -> n.setRead(true));
        notificationRepository.saveAll(notifications);
        
        // Broadcast update
        messagingTemplate.convertAndSendToUser(userId, "/queue/notifications", 
            "{\"type\": \"MARK_ALL_READ\"}");
    }

    // 🗑️ Delete notification
    public void deleteNotification(Long id, String userId) {
        Notification notification = notificationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Notification not found"));

        if (!notification.getRecipientId().equals(userId)) {
            throw new RuntimeException("Unauthorized");
        }

        notificationRepository.deleteById(id);
    }

    // 📡 Broadcast notification to user via WebSocket
    private void broadcastToUser(String userId, Notification notification) {
        messagingTemplate.convertAndSendToUser(userId, "/queue/notifications", notification);
    }
}