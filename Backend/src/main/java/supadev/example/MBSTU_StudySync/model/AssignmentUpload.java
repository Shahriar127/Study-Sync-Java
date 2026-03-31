package supadev.example.MBSTU_StudySync.model;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "AssignmentUploads")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AssignmentUpload {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Track which assignment this submission belongs to
    @Column(name = "assignment_id", nullable = false)
    private Long assignmentId;

    // Track which student submitted this
    @Column(name = "student_id", nullable = false, length = 10)
    private String studentId;

    // File information
    private String filename;
    private String url;
    private Long size;

    // Submission tracking
    @Column(name = "submitted_at")
    private LocalDateTime submittedAt;

    // Submission status: SUBMITTED, GRADED, LATE, RETURNED
    @Column(name = "status")
    private String status;

    // Optional: Teacher's grade/points for this submission
    @Column(name = "grade")
    private Double grade;

    // Optional: Teacher's feedback
    @Column(name = "feedback", columnDefinition = "TEXT")
    private String feedback;

    // Track if this was a late submission
    @Column(name = "is_late")
    private Boolean isLate;
}
