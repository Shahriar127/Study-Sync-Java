package supadev.example.MBSTU_StudySync.dto;

import lombok.Data;

@Data
public class GradeUpdateRequest {
    private String studentId;
    private String courseCode;
    private Double marks;
    private String remarks;
}
