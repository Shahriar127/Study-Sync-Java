package supadev.example.MBSTU_StudySync.repo;
import supadev.example.MBSTU_StudySync.model.Announcement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AnnouncementRepository extends JpaRepository<Announcement, Long> {
    List<Announcement> findAllByTeacherId(String teacherId);

    List<Announcement> findAllByCourseCode(String courseCode);

    Optional<Announcement> findByTeacherIdAndCourseCode(String teacherId, String courseCode);
}
