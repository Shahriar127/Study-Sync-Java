package supadev.example.MBSTU_StudySync.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import supadev.example.MBSTU_StudySync.model.Course;

@Repository
public interface CourseRepository extends JpaRepository<Course, Long> {
	Course findByCourseCode(String courseCode);
}