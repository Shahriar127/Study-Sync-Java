package supadev.example.MBSTU_StudySync.repo;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import supadev.example.MBSTU_StudySync.model.Student;

public interface StudentRepository extends JpaRepository<Student, String> {
    List<Student> findByStudentsId(String studentsId);
    Optional<Student> findByStudentMail(String studentMail);
}
