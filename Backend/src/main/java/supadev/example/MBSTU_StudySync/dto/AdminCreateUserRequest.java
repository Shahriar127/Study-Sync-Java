package supadev.example.MBSTU_StudySync.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AdminCreateUserRequest {
    private String email;
    private String password;
    private Integer role; // 0=Student, 1=Teacher, 2=Admin
    
    // Student specific fields (used if role = 0)
    private String studentsId;
    private String studentName;
    private String studentMail;
    private String phone;
    private String department;
    private String year;
    private String address;
    private Double cgpa;
    private Integer creditsCompleted;
    private Integer totalCredits;
    private Integer currentSemester;
    private String picturePath;
    
    // Teacher specific fields (used if role = 1 or 2)
    private String teachersId;
    private String teachersName;
    private String teacherEmail;
    private String teacherPhone;
    private String teacherDepartment;
    private String teacherAddress;
    private String profilePath;
}
