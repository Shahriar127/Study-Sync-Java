package supadev.example.MBSTU_StudySync.controller;
import supadev.example.MBSTU_StudySync.model.Announcement;
import supadev.example.MBSTU_StudySync.model.Assignment;
import supadev.example.MBSTU_StudySync.service.AssignmentService;
import supadev.example.MBSTU_StudySync.repo.TeacherRepository;
import supadev.example.MBSTU_StudySync.repo.CourseRepository;
import supadev.example.MBSTU_StudySync.model.Teacher;
import supadev.example.MBSTU_StudySync.model.Course;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/assignments")
public class AssignmentController {

    private final AssignmentService assignmentService;
    private final TeacherRepository teacherRepository;
    private final CourseRepository courseRepository;

    public AssignmentController(AssignmentService assignmentService, TeacherRepository teacherRepository, CourseRepository courseRepository) {
        this.assignmentService = assignmentService;
        this.teacherRepository = teacherRepository;
        this.courseRepository = courseRepository;
    }

    @GetMapping
    public List<Assignment> getAllAssignments() {
        return assignmentService.getAllAssignments();
    }

    // Get assignments by teacherId (returns list)
    @GetMapping("/teacher/{teacherId}")
    public ResponseEntity<List<Assignment>> getAssignmentsByTeacher(
            @PathVariable String teacherId) {

        List<Assignment> assignments = assignmentService.getAssignmentsByTeacher(teacherId);
        if (assignments.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(assignments);
    }

    // Get assignments by courseCode (returns list)
    @GetMapping("/course/{courseCode}")
    public ResponseEntity<List<Assignment>> getAssignmentsByCourse(
            @PathVariable String courseCode) {

        List<Assignment> assignments = assignmentService.getAssignmentsByCourse(courseCode);
        if (assignments.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(assignments);
    }



    @PostMapping
    public Assignment createAssignment(
            @RequestHeader(value = "X-Teacher-Id", required = false) String teacherHeader,
            @RequestHeader(value = "X-Course-Code", required = false) String courseHeader,
            @RequestBody Assignment assignment) {

        // If teacher header provided, set teacherId on assignment (and optionally validate existence)
        if (teacherHeader != null && !teacherHeader.isBlank()) {
            // simple existence check (not required) - if teacher exists, set the id
            if (teacherRepository.findById(teacherHeader).isPresent()) {
                assignment.setTeacherId(teacherHeader);
            } else {
                // still set it; if you want to enforce existence, throw an error instead
                assignment.setTeacherId(teacherHeader);
            }
        }

        // If course header provided, set courseCode on the assignment (and optionally validate existence)
        if (courseHeader != null && !courseHeader.isBlank()) {
            Course course = courseRepository.findByCourseCode(courseHeader);
            if (course != null) {
                assignment.setCourseCode(courseHeader);
            } else {
                // Still set courseCode even if course not found; change behavior to throw if you prefer strict validation
                assignment.setCourseCode(courseHeader);
            }
        }

        return assignmentService.createAssignment(assignment);
    }

    @PatchMapping("/{id}")
    public ResponseEntity<Assignment> partiallyUpdateAssignment(@PathVariable Long id, @RequestBody Assignment assignment) {
        try {
            Assignment existingAssignment = assignmentService.getAssignmentById(id)
                    .orElseThrow(() -> new RuntimeException("Assignment not found with id " + id));
            if (assignment.getName() != null) {
                existingAssignment.setName(assignment.getName());
            }
            if (assignment.getDescription() != null) {
                existingAssignment.setDescription(assignment.getDescription());
            }
            if (assignment.getCourseTitle() != null) {
                existingAssignment.setCourseTitle(assignment.getCourseTitle());
            }
            if (assignment.getCourseCode() != null) {
                existingAssignment.setCourseCode(assignment.getCourseCode());
            }
            if (assignment.getAssignDate() != null) {
                existingAssignment.setAssignDate(assignment.getAssignDate());
            }
            if (assignment.getDueDate() != null) {
                existingAssignment.setDueDate(assignment.getDueDate());
            }
            if (assignment.getPoints() != null) {
                existingAssignment.setPoints(assignment.getPoints());
            }
            if (assignment.getPublish() != null) {
                existingAssignment.setPublish(assignment.getPublish());
            }
            return ResponseEntity.ok(assignmentService.updateAssignment(id, existingAssignment));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAssignment(@PathVariable Long id) {
        assignmentService.deleteAssignment(id);
        return ResponseEntity.noContent().build();
    }
}