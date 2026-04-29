package supadev.example.MBSTU_StudySync.repo;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import supadev.example.MBSTU_StudySync.model.Teacher;

public interface TeacherRepository extends JpaRepository<Teacher, String> {
    List<Teacher> findByTeachersId(String teachersId);
    Optional<Teacher> findByEmail(String email);
}

