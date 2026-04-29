package supadev.example.MBSTU_StudySync.controller;

import org.springframework.web.bind.annotation.*;
import supadev.example.MBSTU_StudySync.model.TeacherEnroll;
import supadev.example.MBSTU_StudySync.service.TeacherEnrollService;

import java.util.List;

@RestController
@RequestMapping("/api/teacher-enroll")
public class TeacherEnrollController {

    private final TeacherEnrollService service;

    public TeacherEnrollController(TeacherEnrollService service) {
        this.service = service;
    }

    // ✅ Create (Enroll a teacher in a course)
    @PostMapping
    public TeacherEnroll enrollTeacher(@RequestBody TeacherEnroll teacherEnroll) {
        return service.enrollTeacher(teacherEnroll);
    }

    // ✅ Read (Get all enrollments)
    @GetMapping
    public List<TeacherEnroll> getAllEnrollments() {
        return service.getAllEnrollments();
    }

    // ✅ Get all enrollments by Teacher ID (MUST be before /{uniqueId})
    @GetMapping("/teacher/{teacherId}")
    public List<TeacherEnroll> getEnrollmentsByTeacherId(@PathVariable String teacherId) {
        return service.getEnrollmentsByTeacherId(teacherId);
    }

    // ✅ Get enrollment(s) by Teacher ID and Course ID
    @GetMapping("/teacher/{teacherId}/course/{courseId}")
    public List<TeacherEnroll> getEnrollmentsByTeacherIdAndCourse(
            @PathVariable String teacherId,
            @PathVariable String courseId
    ) {
        return service.getEnrollmentsByTeacherIdAndCourse(teacherId, courseId);
    }

    // ✅ Read (Get enrollment by uniqueId)
    @GetMapping("/{uniqueId}")
    public TeacherEnroll getEnrollmentByUniqueId(@PathVariable String uniqueId) {
        return service.getEnrollmentByUniqueId(uniqueId);
    }

    // ✅ Update enrollment
    @PatchMapping("/{uniqueId}")
    public TeacherEnroll updateEnrollment(
            @PathVariable String uniqueId,
            @RequestBody TeacherEnroll updatedEnroll
    ) {
        return service.updateEnrollment(uniqueId, updatedEnroll);
    }

    // ✅ Delete enrollment
    @DeleteMapping("/{uniqueId}")
    public void deleteEnrollment(@PathVariable String uniqueId) {
        service.deleteEnrollment(uniqueId);
    }
}
