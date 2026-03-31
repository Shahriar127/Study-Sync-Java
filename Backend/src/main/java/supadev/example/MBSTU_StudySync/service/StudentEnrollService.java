package supadev.example.MBSTU_StudySync.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import lombok.Data;
import supadev.example.MBSTU_StudySync.model.Grade;
import supadev.example.MBSTU_StudySync.model.StudentEnroll;
import supadev.example.MBSTU_StudySync.repo.GradeRepository;
import supadev.example.MBSTU_StudySync.repo.StudentEnrollRepository;
import supadev.example.MBSTU_StudySync.repo.TeacherEnrollRepository;

@Service
@Data
public class StudentEnrollService {
    private final StudentEnrollRepository studentRepository;
    private final TeacherEnrollRepository teacherRepository;
    private final GradeRepository gradeRepository;

    public StudentEnrollService(StudentEnrollRepository studentRepository, TeacherEnrollRepository teacherRepository, GradeRepository gradeRepository) {
        this.studentRepository = studentRepository;
        this.teacherRepository = teacherRepository;
        this.gradeRepository = gradeRepository;
    }


    public String enrollStudent(StudentEnroll studentEnroll) {
        // If the client supplied a courseId directly, prefer that.
        if (studentEnroll.getCourseId() != null && !studentEnroll.getCourseId().isBlank()) {
            studentRepository.save(studentEnroll);
            // ensure a grade row exists with default scores
            ensureGradeRow(studentEnroll.getStudentId(), studentEnroll.getCourseId());
            return "Student enrolled successfully in course: " + studentEnroll.getCourseId();
        }

        // Otherwise attempt to resolve the course via the teacher enrollment mapping.
        // NOTE: the incoming payload must include the teacher enrollment unique id in studentEnroll.uniqueId
        // (legacy behavior). If not found, return 404 so the client can correct the request.
        String uniqueId = studentEnroll.getUniqueId();
        var teacherOpt = teacherRepository.findById(uniqueId);
        if (teacherOpt.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Teacher uniqueId not found");
        }
        String courseId = teacherOpt.get().getCourseId();
        studentEnroll.setCourseId(courseId);
        studentRepository.save(studentEnroll);
        // ensure a grade row exists with default scores
        ensureGradeRow(studentEnroll.getStudentId(), courseId);
        return "Student enrolled successfully in course: " + courseId;
    }

    /**
     * Ensure a Grade row exists for the given studentId and courseCode.
     * If one already exists, do nothing. Otherwise create one with default
     * ctScores [0.0,0.0,0.0], assignmentScores [0.0,0.0], and avg 0.0.
     */
    private void ensureGradeRow(String studentId, String courseCode) {
        if (studentId == null || studentId.isBlank() || courseCode == null || courseCode.isBlank()) return;
        var existing = gradeRepository.findByStudentIdAndCourseCode(studentId, courseCode);
        if (existing.isPresent()) return;

        Grade g = new Grade();
        g.setStudentId(studentId);
        g.setCourseCode(courseCode);
        g.setCtScores(java.util.List.of(0.0, 0.0, 0.0));
        g.setAssignmentScores(java.util.List.of(0.0, 0.0));
        g.setAvg(Double.valueOf(0.0));
        gradeRepository.save(g);
    }

    public List<StudentEnroll> getAllEnrollments() {
        return studentRepository.findAll();
    }

    public List<StudentEnroll> searchEnrollments(String q) {
        if (q == null || q.isBlank()) return List.of();
        // If q looks like a course id (contains letters), also try courseId lookup
        List<StudentEnroll> byStudent = studentRepository.findByStudentIdContainingIgnoreCase(q);
        if (!byStudent.isEmpty()) return byStudent;

        // fallback: treat q as courseId
        return studentRepository.findByCourseId(q);
    }

    public StudentEnroll getEnrollmentByUniqueId(String uniqueId) {
        return studentRepository.findById(uniqueId).orElse(null);
    }

    public StudentEnroll updateEnrollment(String uniqueId, StudentEnroll updated) {
        return studentRepository.findById(uniqueId).map(enroll -> {
            enroll.setStudentId(updated.getStudentId());
            return studentRepository.save(enroll);
        }).orElse(null);
    }

    public void deleteEnrollment(String uniqueId) {
        studentRepository.deleteById(uniqueId);
    }
}
