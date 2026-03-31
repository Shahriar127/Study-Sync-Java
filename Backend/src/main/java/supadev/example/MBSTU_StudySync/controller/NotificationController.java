package supadev.example.MBSTU_StudySync.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import supadev.example.MBSTU_StudySync.model.Notification;
import supadev.example.MBSTU_StudySync.service.NotificationService;
import supadev.example.MBSTU_StudySync.util.JwtUtil;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
public class NotificationController {

    private final NotificationService notificationService;
    private final JwtUtil jwtUtil;

    // Get all notifications for current user
    @GetMapping
    public ResponseEntity<List<Notification>> getAllNotifications(@RequestHeader("Authorization") String token) {
        String userId = jwtUtil.extractEmail(token.replace("Bearer ", ""));
        List<Notification> notifications = notificationService.getUserNotifications(userId);
        return ResponseEntity.ok(notifications);
    }

    // Get unread notifications
    @GetMapping("/unread")
    public ResponseEntity<List<Notification>> getUnreadNotifications(@RequestHeader("Authorization") String token) {
        String userId = jwtUtil.extractEmail(token.replace("Bearer ", ""));
        List<Notification> notifications = notificationService.getUnreadNotifications(userId);
        return ResponseEntity.ok(notifications);
    }

    // Get unread count
    @GetMapping("/unread/count")
    public ResponseEntity<Long> getUnreadCount(@RequestHeader("Authorization") String token) {
        String userId = jwtUtil.extractEmail(token.replace("Bearer ", ""));
        long count = notificationService.getUnreadCount(userId);
        return ResponseEntity.ok(count);
    }

    // Mark as read
    @PutMapping("/{id}/read")
    public ResponseEntity<String> markAsRead(@PathVariable Long id,
                                             @RequestHeader("Authorization") String token) {
        String userId = jwtUtil.extractEmail(token.replace("Bearer ", ""));
        notificationService.markAsRead(id, userId);
        return ResponseEntity.ok("Marked as read");
    }

    // Mark all as read
    @PutMapping("/read-all")
    public ResponseEntity<String> markAllAsRead(@RequestHeader("Authorization") String token) {
        String userId = jwtUtil.extractEmail(token.replace("Bearer ", ""));
        notificationService.markAllAsRead(userId);
        return ResponseEntity.ok("All marked as read");
    }

    // Delete notification
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteNotification(@PathVariable Long id,
                                                     @RequestHeader("Authorization") String token) {
        String userId = jwtUtil.extractEmail(token.replace("Bearer ", ""));
        notificationService.deleteNotification(id, userId);
        return ResponseEntity.ok("Notification deleted");
    }
}
