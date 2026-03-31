package supadev.example.MBSTU_StudySync.repo;

import supadev.example.MBSTU_StudySync.model.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {

    // Fetch all notifications for a user
    List<Notification> findByRecipientIdOrderByCreatedAtDesc(String recipientId);

    // Fetch unread notifications
    List<Notification> findByRecipientIdAndIsReadFalse(String recipientId);

    // Count unread
    long countByRecipientIdAndIsReadFalse(String recipientId);
}