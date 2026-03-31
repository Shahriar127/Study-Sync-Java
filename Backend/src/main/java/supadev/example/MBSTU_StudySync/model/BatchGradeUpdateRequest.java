package supadev.example.MBSTU_StudySync.model;

import java.util.List;

/**
 * Wrapper DTO for batch grade updates. Contains courseCode and a list of per-student updates.
 */
public class BatchGradeUpdateRequest {
    private String courseCode;
    private List<GradeUpdateRequest> updates;

    public String getCourseCode() {
        return courseCode;
    }

    public void setCourseCode(String courseCode) {
        this.courseCode = courseCode;
    }

    public List<GradeUpdateRequest> getUpdates() {
        return updates;
    }

    public void setUpdates(List<GradeUpdateRequest> updates) {
        this.updates = updates;
    }
}
