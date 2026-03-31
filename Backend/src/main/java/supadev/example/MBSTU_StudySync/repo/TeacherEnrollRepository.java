package supadev.example.MBSTU_StudySync.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import supadev.example.MBSTU_StudySync.model.TeacherEnroll;

import java.util.List;

public interface TeacherEnrollRepository extends JpaRepository<TeacherEnroll, String> {
    // Find all enrollments for a given teacher
    List<TeacherEnroll> findByTeacherId(String teacherId);

    // Find a specific enrollment by teacher and course
    List<TeacherEnroll> findByTeacherIdAndCourseId(String teacherId, String courseId);
}
