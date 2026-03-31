package supadev.example.MBSTU_StudySync.repo;
import supadev.example.MBSTU_StudySync.model.Assignment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AssignmentRepository extends JpaRepository<Assignment, Long> {
    List<Assignment> findAllByTeacherId(String teacherId);

    List<Assignment> findAllByCourseCode(String courseCode);

    Optional<Assignment> findByTeacherIdAndCourseCode(String teacherId, String courseCode);

}


