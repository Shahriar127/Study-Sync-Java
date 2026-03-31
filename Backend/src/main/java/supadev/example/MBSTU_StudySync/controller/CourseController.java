package supadev.example.MBSTU_StudySync.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import supadev.example.MBSTU_StudySync.model.Course;
import supadev.example.MBSTU_StudySync.service.CourseService;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/courses")
public class CourseController {
    @Autowired
    private CourseService courseService;

    @GetMapping
    public List<Course> getAllCourses() {
        return courseService.getAllCourses();
    }

    @GetMapping("/{courseCode}")
    public ResponseEntity<Course> getCourseById(@PathVariable Long courseCode) {
        return courseService.getCourseById(courseCode)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public Course createCourse(@RequestBody Course course) {
        return courseService.saveCourse(course);
    }

    @PatchMapping("/{courseCode}")
    public ResponseEntity<Course> updateCourse(@PathVariable Long courseCode,
                                               @RequestBody Course courseDetails) {
        return courseService.getCourseById(courseCode)
                .map(course -> {
                    course.setCourseTitle(courseDetails.getCourseTitle());
                    course.setCredit(courseDetails.getCredit());
                    Course updatedCourse = courseService.saveCourse(course);
                    return ResponseEntity.ok(updatedCourse);
                })
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{courseCode}")
    public ResponseEntity<Void> deleteCourse(@PathVariable Long courseCode) {
        if (courseService.getCourseById(courseCode).isPresent()) {
            courseService.deleteCourse(courseCode);
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}


