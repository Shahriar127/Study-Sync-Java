package supadev.example.MBSTU_StudySync.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import supadev.example.MBSTU_StudySync.model.Grade;

import java.util.List;
import java.util.Optional;

@Repository
public interface GradeRepository extends JpaRepository<Grade, Long> {
	List<Grade> findAllByCourseCode(String courseCode);
    Optional<Grade> findByStudentIdAndCourseCode(String studentId, String courseCode);

    List<Grade> findAllByStudentId(String studentId);

    List<Grade> findAllByCourseCodeAndStudentIdIn(String courseCode, java.util.List<String> studentIds);
}
