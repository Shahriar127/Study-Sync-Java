package supadev.example.MBSTU_StudySync.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import supadev.example.MBSTU_StudySync.model.StudentEnroll;

import java.util.List;

public interface StudentEnrollRepository extends JpaRepository<StudentEnroll, String> {
	List<StudentEnroll> findByStudentIdContainingIgnoreCase(String studentIdPart);

	List<StudentEnroll> findByCourseId(String courseId);
}
