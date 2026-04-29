package supadev.example.MBSTU_StudySync.model;

import java.util.List;

/**
 * DTO used for batch updating a single student's grade for a given course.
 */
public class GradeUpdateRequest {
    private String studentId;
    private List<Double> ctScores;
    private List<Double> assignmentScores;
    private Double avg;

    public String getStudentId() {
        return studentId;
    }

    public void setStudentId(String studentId) {
        this.studentId = studentId;
    }

    public List<Double> getCtScores() {
        return ctScores;
    }

    public void setCtScores(List<Double> ctScores) {
        this.ctScores = ctScores;
    }

    public List<Double> getAssignmentScores() {
        return assignmentScores;
    }

    public void setAssignmentScores(List<Double> assignmentScores) {
        this.assignmentScores = assignmentScores;
    }

    public Double getAvg() {
        return avg;
    }

    public void setAvg(Double avg) {
        this.avg = avg;
    }
}
