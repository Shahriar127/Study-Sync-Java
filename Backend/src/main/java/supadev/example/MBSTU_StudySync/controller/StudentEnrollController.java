package supadev.example.MBSTU_StudySync.controller;

import org.springframework.web.bind.annotation.*;
import supadev.example.MBSTU_StudySync.model.StudentEnroll;
import supadev.example.MBSTU_StudySync.service.StudentEnrollService;

import java.util.List;

@RestController
@RequestMapping("/api/student-enroll")
public class StudentEnrollController {
    private final StudentEnrollService service;

    public StudentEnrollController(StudentEnrollService service) {
        this.service = service;
    }

    @PostMapping
    public String enroll(@RequestBody StudentEnroll studentEnroll) {
        return service.enrollStudent(studentEnroll);
    }

    @GetMapping
    public List<StudentEnroll> getAll() {
        return service.getAllEnrollments();
    }

    @GetMapping("/unique/{uniqueId}")
    public StudentEnroll getEnrollmentByUniqueId(@PathVariable String uniqueId) {
        return service.getEnrollmentByUniqueId(uniqueId);
    }

    @GetMapping("/student/{studentId}")
    public List<StudentEnroll> getEnrollmentByStudentId(@PathVariable String studentId) {
        return service.searchEnrollments(studentId);
    }

    @GetMapping("/course/{courseId}")
    public List<StudentEnroll> getEnrollmentByCourseId(@PathVariable String courseId) {
        return service.getAllEnrollments().stream().filter(e -> e.getCourseId().equals(courseId)).toList();
    }

    // Live search endpoint used by the frontend autocomplete — call as: /api/student-enroll/search?q=typedValue
    @GetMapping("/search")
    public List<StudentEnroll> search(@RequestParam("q") String q) {
        return service.searchEnrollments(q);
    }


    @PatchMapping("/{uniqueId}")
    public StudentEnroll updateEnrollment(@PathVariable String uniqueId, @RequestBody StudentEnroll updated) {
        return service.updateEnrollment(uniqueId, updated);
    }

    @DeleteMapping("/{uniqueId}")
    public void deleteEnrollment(@PathVariable String uniqueId) {
        service.deleteEnrollment(uniqueId);
    }
}
