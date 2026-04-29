package supadev.example.MBSTU_StudySync.repo;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import supadev.example.MBSTU_StudySync.model.Submission;

@Repository
public interface SubmissionRepository extends JpaRepository<Submission, Long> {
    List<Submission> findByAssignmentId(Long assignmentId);
    
    Optional<Submission> findByAssignmentIdAndStudentId(Long assignmentId, String studentId);
    
    List<Submission> findByStudentId(String studentId);
    
    boolean existsByAssignmentIdAndStudentId(Long assignmentId, String studentId);
}

