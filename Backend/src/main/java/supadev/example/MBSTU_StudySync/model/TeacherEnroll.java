package supadev.example.MBSTU_StudySync.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "teacher_enroll")
public class TeacherEnroll {

    @Id
    @Column(name = "unique_id")
    private String uniqueId; // primary key

    @Column(name = "teacher_id", nullable = false)
    private String teacherId;

    @Column(name = "course_id", nullable = false)
    private String courseId;
}

