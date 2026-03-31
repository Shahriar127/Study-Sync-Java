package supadev.example.MBSTU_StudySync.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "student_enroll")
public class StudentEnroll {
    @Id
    @Column(name = "unique_id")
    private String uniqueId; // primary key

    @Column(name = "student_id", nullable = false)
    private String studentId;

    @Column(name = "course_id", nullable = false)
    private String courseId;
}


