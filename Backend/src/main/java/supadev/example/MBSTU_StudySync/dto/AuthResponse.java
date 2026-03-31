package supadev.example.MBSTU_StudySync.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AuthResponse {
    private Boolean success;
    private String token;
    private String email;
    private Integer role;
    private Object userData; // Student or Teacher data
    private String message;

    public AuthResponse(String message) {
        this.success = false;
        this.message = message;
    }

    public AuthResponse(Boolean success, String message) {
        this.success = success;
        this.message = message;
    }
}
