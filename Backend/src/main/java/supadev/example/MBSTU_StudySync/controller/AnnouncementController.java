package supadev.example.MBSTU_StudySync.controller;

import supadev.example.MBSTU_StudySync.model.Announcement;
import supadev.example.MBSTU_StudySync.model.Assignment;
import supadev.example.MBSTU_StudySync.service.AnnouncementService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/announcements")  //http://localhost:8082/api/announcements
public class AnnouncementController {

    private final AnnouncementService announcementService;

    public AnnouncementController(AnnouncementService announcementService) {
        this.announcementService = announcementService;
    }

    @GetMapping
    public List<Announcement> getAllAnnouncements() {
        return announcementService.getAllAnnouncements();
    }

    @GetMapping("/teacher/{teacherId}")
    public ResponseEntity<List<Announcement>> getAnnouncementByTeacher(
            @PathVariable String teacherId) {

        List<Announcement> announcements = announcementService.getAnnouncementsByTeacher(teacherId);
        if (announcements.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(announcements);
    }

    // Get assignments by courseCode (returns list)
    @GetMapping("/course/{courseCode}")
    public ResponseEntity<List<Announcement>> getAnnouncementByCourse(
            @PathVariable String courseCode) {

        List<Announcement> announcement = announcementService.getAnnouncementsByCourse(courseCode);
        if (announcement.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(announcement);
    }


    @PostMapping
    public Announcement createAnnouncement(@RequestBody Announcement announcement) {
        return announcementService.createAnnouncement(announcement);
    }

    @PatchMapping("/{id}")
    public ResponseEntity<Announcement> partiallyUpdateAnnouncement(
            @PathVariable Long id,
            @RequestBody Announcement announcement) {
        try {
            Announcement existingAnnouncement = announcementService.getAnnouncementById(id)
                    .orElseThrow(() -> new RuntimeException("Announcement not found with id " + id));

            if (announcement.getName() != null) {
                existingAnnouncement.setName(announcement.getName());
            }
            if (announcement.getDescription() != null) {
                existingAnnouncement.setDescription(announcement.getDescription());
            }
            if (announcement.getCourseTitle() != null) {
                existingAnnouncement.setCourseTitle(announcement.getCourseTitle());
            }
            if (announcement.getCourseCode() != null) {
                existingAnnouncement.setCourseCode(announcement.getCourseCode());
            }
            if (announcement.getAssignDate() != null) {
                existingAnnouncement.setAssignDate(announcement.getAssignDate());
            }
            if (announcement.getDueDate() != null) {
                existingAnnouncement.setDueDate(announcement.getDueDate());
            }
            if (announcement.getPoints() != null) {
                existingAnnouncement.setPoints(announcement.getPoints());
            }
            if (announcement.getPublish() != null) {
                existingAnnouncement.setPublish(announcement.getPublish());
            }

            return ResponseEntity.ok(announcementService.updateAnnouncement(id, existingAnnouncement));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAnnouncement(@PathVariable Long id) {
        announcementService.deleteAnnouncement(id);
        return ResponseEntity.noContent().build();
    }
}
