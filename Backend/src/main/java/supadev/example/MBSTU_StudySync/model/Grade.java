package supadev.example.MBSTU_StudySync.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "grades")
public class Grade {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "student_id", nullable = false)
    private String studentId;

    @Column(name = "course_code", nullable = false)
    private String courseCode;

    @ElementCollection
    @CollectionTable(name = "grade_cts", joinColumns = @JoinColumn(name = "grade_id"))
    @Column(name = "ct_score")
    private List<Double> ctScores; // CT(1,2,3)

    @ElementCollection
    @CollectionTable(name = "grade_assignments", joinColumns = @JoinColumn(name = "grade_id"))
    @Column(name = "assignment_score")
    private List<Double> assignmentScores; // Assignments(1,2)

    @Column(name = "avg")
    private Double avg;
}

