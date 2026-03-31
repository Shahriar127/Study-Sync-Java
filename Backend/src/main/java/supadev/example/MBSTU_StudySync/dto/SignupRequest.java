package supadev.example.MBSTU_StudySync.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SignupRequest {
    private String email;
    private String password;
    private String confirmPassword;
    private Integer role; // 0 = Student, 1 = Teacher, 2 = Admin (provided from frontend)
}
