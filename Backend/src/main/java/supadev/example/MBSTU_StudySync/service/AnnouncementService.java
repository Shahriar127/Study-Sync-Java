package supadev.example.MBSTU_StudySync.service;

import supadev.example.MBSTU_StudySync.model.Announcement;
import supadev.example.MBSTU_StudySync.repo.AnnouncementRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AnnouncementService {

    private final AnnouncementRepository announcementRepository;

    public AnnouncementService(AnnouncementRepository announcementRepository) {
        this.announcementRepository = announcementRepository;
    }

    public List<Announcement> getAllAnnouncements() {
        return announcementRepository.findAll();
    }
    public Announcement createAnnouncement(Announcement announcement) {
        return announcementRepository.save(announcement);
    }

    public List<Announcement> getAnnouncementsByTeacher(String teacherId) {
        return announcementRepository.findAllByTeacherId(teacherId);
    }

    public List<Announcement> getAnnouncementsByCourse(String courseCode) {
        return announcementRepository.findAllByCourseCode(courseCode);
    }

    public Optional<Announcement> getAnnouncementByTeacherAndCourse(String teacherId, String courseCode) {
        return announcementRepository.findByTeacherIdAndCourseCode(teacherId, courseCode);
    }

    public Optional<Announcement> getAnnouncementById(Long id) {
        return announcementRepository.findById(id);
    }

    public Announcement updateAnnouncement(Long id, Announcement updatedAnnouncement) {
        return announcementRepository.findById(id).map(announcement -> {
            announcement.setName(updatedAnnouncement.getName());
            announcement.setDescription(updatedAnnouncement.getDescription());
            announcement.setCourseTitle(updatedAnnouncement.getCourseTitle());
            announcement.setCourseCode(updatedAnnouncement.getCourseCode());
            announcement.setAssignDate(updatedAnnouncement.getAssignDate());
            announcement.setDueDate(updatedAnnouncement.getDueDate());
            announcement.setPoints(updatedAnnouncement.getPoints());
            announcement.setPublish(updatedAnnouncement.getPublish());
            return announcementRepository.save(announcement);
        }).orElseThrow(() -> new RuntimeException("Announcement not found with id " + id));
    }

    public void deleteAnnouncement(Long id) {
        announcementRepository.deleteById(id);
    }
}
