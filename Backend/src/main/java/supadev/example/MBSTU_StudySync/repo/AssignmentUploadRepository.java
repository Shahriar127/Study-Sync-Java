package supadev.example.MBSTU_StudySync.repo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import supadev.example.MBSTU_StudySync.model.AssignmentUpload;

public interface AssignmentUploadRepository extends JpaRepository<AssignmentUpload, Long> {
    
    // Find all submissions for a specific assignment
    List<AssignmentUpload> findByAssignmentId(Long assignmentId);
    
    // Find all submissions by a specific student
    List<AssignmentUpload> findByStudentId(String studentId);
    
    // Find a specific student's submission for a specific assignment
    List<AssignmentUpload> findByAssignmentIdAndStudentId(Long assignmentId, String studentId);
    
    // Find all submissions by status (SUBMITTED, GRADED, etc.)
    List<AssignmentUpload> findByStatus(String status);
    
    // Find all late submissions
    List<AssignmentUpload> findByIsLateTrue();
    
    // Find all submissions for an assignment by a specific status
    List<AssignmentUpload> findByAssignmentIdAndStatus(Long assignmentId, String status);
}
