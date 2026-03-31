package supadev.example.MBSTU_StudySync.model;

import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Embedded;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "announcements")
public class Announcement {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "announcement_name", nullable = false)
    private String name;

    @Column(name = "announcement_description", columnDefinition = "TEXT")
    private String description;

    @Column(name = "course_title", nullable = false)
    private String courseTitle;

    @Column(name = "course_code", nullable = false)
    private String courseCode;

    @Column(name = "submission_type")
    private String submissionType;

    private LocalDate assignDate;
    private LocalDate dueDate;

    @Column(name = "is_assignment")
    private Boolean isAssignment;

    @Column(name = "points")
    private Integer points;

    @Column(name = "publish")
    private Boolean publish;

    @Column(name = "document_id")
    private String documentId;

    @Column(name = "file_path")
    private String filePath;

    @Embedded
    private Style style;

    @Column(name = "teachers_id", length = 10)
    private String teacherId;

}