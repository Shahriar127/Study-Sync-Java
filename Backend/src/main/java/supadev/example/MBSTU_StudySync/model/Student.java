package supadev.example.MBSTU_StudySync.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "students")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Student {
    @Id
    @Column(name = "students_id", length = 10)
    private String studentsId;
    @Column(name = "student_name")
    private String studentName;
    private String department;
    private String year;
    private String address;
    @Column(unique = true, name = "student_mail")
    private String studentMail;
    @Column(unique = true)
    private String phone;
    private double cgpa;
    private int creditsCompleted;
    private int totalCredits;
    private int currentSemester;
    @Column(name = "picture_path")
    private String picturePath;
}
