package supadev.example.MBSTU_StudySync.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import supadev.example.MBSTU_StudySync.model.Syllabus;

@Repository
public interface SyllabusRepository extends JpaRepository<Syllabus, Long> {
}

