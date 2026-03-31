package supadev.example.MBSTU_StudySync.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.messaging.handler.annotation.Header;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;
import supadev.example.MBSTU_StudySync.service.NotificationService;
import supadev.example.MBSTU_StudySync.util.JwtUtil;
import java.util.Map;

@Controller
@RequiredArgsConstructor
public class NotificationWebSocketController {

    private final NotificationService notificationService;
    private final JwtUtil jwtUtil;
    private final SimpMessagingTemplate messagingTemplate;

    // Subscribe endpoint - called when user connects
    @MessageMapping("/notifications/subscribe")
    public void subscribe(@Header(value = "Authorization", required = false) String token) {
        try {
            String userId = extractUserIdFromToken(token);
            messagingTemplate.convertAndSendToUser(userId, "/queue/notifications", 
                Map.of("type", "CONNECTED", "message", "Connected to notifications"));
        } catch (Exception e) {
            // Connection established without user
        }
    }

    // Mark notification as read via WebSocket
    @MessageMapping("/notifications/read")
    public void markAsRead(Map<String, Object> payload,
                           @Header(value = "Authorization", required = false) String token) {
        String userId = extractUserIdFromToken(token);
        Long notificationId = Long.valueOf(payload.get("id").toString());
        
        notificationService.markAsRead(notificationId, userId);
        
        messagingTemplate.convertAndSendToUser(userId, "/queue/notifications", Map.of(
            "type", "READ_CONFIRMED",
            "notificationId", notificationId,
            "success", true
        ));
    }

    // Mark all as read via WebSocket
    @MessageMapping("/notifications/read-all")
    public void markAllAsRead(@Header(value = "Authorization", required = false) String token) {
        String userId = extractUserIdFromToken(token);
        notificationService.markAllAsRead(userId);
        
        messagingTemplate.convertAndSendToUser(userId, "/queue/notifications", Map.of(
            "type", "ALL_READ",
            "success", true
        ));
    }

    // Delete notification via WebSocket
    @MessageMapping("/notifications/delete")
    public void deleteNotification(Map<String, Object> payload,
                                   @Header(value = "Authorization", required = false) String token) {
        String userId = extractUserIdFromToken(token);
        Long notificationId = Long.valueOf(payload.get("id").toString());
        
        notificationService.deleteNotification(notificationId, userId);
        
        messagingTemplate.convertAndSendToUser(userId, "/queue/notifications", Map.of(
            "type", "DELETED",
            "notificationId", notificationId,
            "success", true
        ));
    }

    private String extractUserIdFromToken(String token) {
        if (token != null && token.startsWith("Bearer ")) {
            return jwtUtil.extractEmail(token.replace("Bearer ", ""));
        }
        throw new RuntimeException("Invalid token");
    }
}
