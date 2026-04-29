package supadev.example.MBSTU_StudySync.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import supadev.example.MBSTU_StudySync.dto.AdminCreateUserRequest;
import supadev.example.MBSTU_StudySync.dto.AuthResponse;
import supadev.example.MBSTU_StudySync.model.Course;
import supadev.example.MBSTU_StudySync.model.Student;
import supadev.example.MBSTU_StudySync.model.Syllabus;
import supadev.example.MBSTU_StudySync.model.Teacher;
import supadev.example.MBSTU_StudySync.model.TeacherEnroll;
import supadev.example.MBSTU_StudySync.service.AuthService;
import supadev.example.MBSTU_StudySync.service.CourseService;
import supadev.example.MBSTU_StudySync.service.StudentService;
import supadev.example.MBSTU_StudySync.service.SyllabusService;
import supadev.example.MBSTU_StudySync.service.TeacherEnrollService;
import supadev.example.MBSTU_StudySync.service.TeacherService;

@RestController
@RequestMapping("/api/admins")
public class AdminController {
    private final StudentService studentService;
    private final TeacherService teacherService;
    private final AuthService authService;
    private final CourseService courseService;
    private final SyllabusService syllabusService;
    private final TeacherEnrollService teacherEnrollService;

    public AdminController(StudentService studentService, TeacherService teacherService, AuthService authService, CourseService courseService, SyllabusService syllabusService, TeacherEnrollService teacherEnrollService) {
        this.studentService = studentService;
        this.teacherService = teacherService;
        this.authService = authService;
        this.courseService = courseService;
        this.syllabusService = syllabusService;
        this.teacherEnrollService = teacherEnrollService;
    }

    //student APIs

    @PostMapping("/students")
    public ResponseEntity<?> createStudent(@RequestBody Student student) {
        try {
            // Validate required fields
            if (student.getStudentsId() == null || student.getStudentsId().trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Student ID is required");
            }
            if (student.getStudentName() == null || student.getStudentName().trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Student name is required");
            }
            
            Student created = studentService.createStudent(student);
            return ResponseEntity.ok(created);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error creating student: " + e.getMessage());
        }
    }

    @GetMapping("/students")
    public ResponseEntity<List<Student>> getAllStudents() {
        List<Student> students = studentService.getAllStudents();
        return ResponseEntity.ok(students);
    }

    @GetMapping("/students/{id}")
    public ResponseEntity<?> getStudent(@PathVariable String id) {
        Student student = studentService.getStudentById(id);
        if (student != null) {
            return ResponseEntity.ok(student);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @PutMapping("/students/{id}")
    public ResponseEntity<?> updateStudent(@PathVariable String id, @RequestBody Student student) {
        Student updated = studentService.updateStudent(id, student);
        if (updated != null) {
            return ResponseEntity.ok(updated);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/students/{id}")
    public ResponseEntity<?> deleteStudent(@PathVariable String id) {
        boolean deleted = studentService.deleteStudent(id);
        if (deleted) {
            return ResponseEntity.ok().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @PatchMapping("/students/{id}")
    public ResponseEntity<Student> updateStudentFields(
            @PathVariable String id,
            @RequestBody Map<String, Object> updates) {
        Student student = studentService.getStudentById(id);
        if (student == null) {
            return ResponseEntity.notFound().build();
        }
        if (updates.containsKey("studentName")) {
            student.setStudentName((String) updates.get("studentName"));
        }
        if (updates.containsKey("phone")) {
            student.setPhone((String) updates.get("phone"));
        }
        if (updates.containsKey("studentMail")) {
            student.setStudentMail((String) updates.get("studentMail"));
        }
        if (updates.containsKey("picturePath")) {
            student.setPicturePath((String) updates.get("picturePath"));
        }
        if (updates.containsKey("department")) {
            student.setDepartment((String) updates.get("department"));
        }
        if (updates.containsKey("address")) {
            student.setAddress((String) updates.get("address"));
        }
        Student updatedStudent = studentService.updateStudent(id, student);
        return ResponseEntity.ok(updatedStudent);
    }

    //teacher APIs
    @PostMapping("/teachers")
    public ResponseEntity<?> createTeacher(@RequestBody Teacher teacher) {
        try {
            // Validate required fields
            if (teacher.getTeachersId() == null || teacher.getTeachersId().trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Teacher ID is required");
            }
            if (teacher.getTeachersName() == null || teacher.getTeachersName().trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Teacher name is required");
            }
            
            Teacher created = teacherService.createTeacher(teacher);
            return ResponseEntity.ok(created);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error creating teacher: " + e.getMessage());
        }
    }

    @GetMapping("/teachers")
    public ResponseEntity<List<Teacher>> getAllTeachers() {
        List<Teacher> teachers = (List<Teacher>) teacherService.getAllTeachers();
        return ResponseEntity.ok(teachers);
    }

    @GetMapping("/teachers/{id}")
    public ResponseEntity<?> getTeacher(@PathVariable String id) {
        Teacher teacher = teacherService.getTeacherById(id);
        if (teacher != null) {
            return ResponseEntity.ok(teacher);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
    @PutMapping("/teachers/{id}")
    public ResponseEntity<?> updateTeacher(@PathVariable String id, @RequestBody Teacher teacher) {
        Teacher updated = teacherService.updateTeacher(id, teacher);
        if (updated != null) {
            return ResponseEntity.ok(updated);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
    @DeleteMapping("/teachers/{id}")
    public ResponseEntity<?> deleteTeacher(@PathVariable String id) {
        boolean deleted = teacherService.deleteTeacher(id);
        if (deleted) {
            return ResponseEntity.ok().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @PatchMapping("/teachers/{id}")
    public ResponseEntity<Teacher> updateTeacherFields(
            @PathVariable String id,
            @RequestBody Map<String, Object> updates) {
        Teacher teacher = teacherService.getTeacherById(id);
        if (teacher == null) {
            return ResponseEntity.notFound().build();
        }
        if (updates.containsKey("teachersName")) {
            teacher.setTeachersName((String) updates.get("teachersName"));
        }
        if (updates.containsKey("phone")) {
            teacher.setPhone((String) updates.get("phone"));
        }
        if (updates.containsKey("email")) {
            teacher.setEmail((String) updates.get("email"));
        }
        if (updates.containsKey("department")) {
            teacher.setDepartment((String) updates.get("department"));
        }
        if (updates.containsKey("address")) {
            teacher.setAddress((String) updates.get("address"));
        }
        Teacher updatedTeacher = teacherService.updateTeacher(id, teacher);
        return ResponseEntity.ok(updatedTeacher);
    }

    @GetMapping("/dashboard")
    public String adminDashboard() {
        return "Admin dashboard - only visible to ROLE_ADMIN";
    }

    @GetMapping("/test")
    public ResponseEntity<?> testEndpoint() {
        return ResponseEntity.ok("Admin API is working! Database connection: OK");
    }

    // Bulk insert students
    @PostMapping("/students/bulk")
    public ResponseEntity<List<Student>> bulkCreateStudents(@RequestBody List<Student> students) {
        List<Student> createdStudents = students.stream()
                .map(studentService::createStudent)
                .toList();
        return ResponseEntity.ok(createdStudents);
    }

    // Admin create user + profile in one call (choose role in request)
    @PostMapping("/users")
    public ResponseEntity<AuthResponse> adminCreateUser(@RequestBody AdminCreateUserRequest request) {
        AuthResponse response = authService.adminCreateUser(request);
        if (Boolean.TRUE.equals(response.getSuccess())) {
            return ResponseEntity.ok(response);
        } else {
            return ResponseEntity.badRequest().body(response);
        }
    }

    // Bulk insert teachers
    @PostMapping("/teachers/bulk")
    public ResponseEntity<List<Teacher>> bulkCreateTeachers(@RequestBody List<Teacher> teachers) {
        List<Teacher> createdTeachers = teachers.stream()
                .map(teacherService::createTeacher)
                .toList();
        return ResponseEntity.ok(createdTeachers);
    }

    // Bulk insert courses
    @PostMapping("/courses/bulk")
    public ResponseEntity<List<Course>> bulkCreateCourses(@RequestBody List<Course> courses) {
        List<Course> createdCourses = courses.stream()
                .map(courseService::saveCourse)
                .toList();
        return ResponseEntity.ok(createdCourses);
    }

    // Course management
    @PostMapping("/courses")
    public ResponseEntity<Course> createCourse(@RequestBody Course course) {
        Course created = courseService.saveCourse(course);
        return ResponseEntity.ok(created);
    }

    @GetMapping("/courses")
    public ResponseEntity<List<Course>> getAllCourses() {
        List<Course> courses = courseService.getAllCourses();
        return ResponseEntity.ok(courses);
    }

    @GetMapping("/courses/{id}")
    public ResponseEntity<Course> getCourse(@PathVariable Long id) {
        return courseService.getCourseById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PutMapping("/courses/{courseCode}")
    public ResponseEntity<Course> updateCourse(@PathVariable Long courseCode, @RequestBody Course course) {
        return courseService.getCourseById(courseCode)
                .map(existingCourse -> {
                    existingCourse.setCourseTitle(course.getCourseTitle());
                    existingCourse.setCredit(course.getCredit());
                    existingCourse.setCourseCode(course.getCourseCode());
                    Course updated = courseService.saveCourse(existingCourse);
                    return ResponseEntity.ok(updated);
                })
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/courses/{courseCode}")
    public ResponseEntity<?> deleteCourse(@PathVariable Long courseCode) {
        if (courseService.getCourseById(courseCode).isPresent()) {
            courseService.deleteCourse(courseCode);
            return ResponseEntity.ok().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    // Syllabus management
    @PostMapping("/syllabus")
    public ResponseEntity<Syllabus> createSyllabus(@RequestBody Syllabus syllabus) {
        Syllabus created = syllabusService.createSyllabus(syllabus);
        return ResponseEntity.ok(created);
    }

    @GetMapping("/syllabus")
    public ResponseEntity<List<Syllabus>> getAllSyllabus() {
        List<Syllabus> syllabusList = syllabusService.getAllSyllabus();
        return ResponseEntity.ok(syllabusList);
    }

    @GetMapping("/syllabus/{id}")
    public ResponseEntity<Syllabus> getSyllabus(@PathVariable Long id) {
        return syllabusService.getSyllabusById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PutMapping("/syllabus/{id}")
    public ResponseEntity<Syllabus> updateSyllabus(@PathVariable Long id, @RequestBody Syllabus syllabus) {
        try {
            Syllabus updated = syllabusService.updateSyllabus(id, syllabus);
            return ResponseEntity.ok(updated);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/syllabus/{id}")
    public ResponseEntity<?> deleteSyllabus(@PathVariable Long id) {
        syllabusService.deleteSyllabus(id);
        return ResponseEntity.ok().build();
    }

    // Bulk insert syllabus
    @PostMapping("/syllabus/bulk")
    public ResponseEntity<List<Syllabus>> bulkCreateSyllabus(@RequestBody List<Syllabus> syllabusList) {
        List<Syllabus> createdSyllabus = syllabusList.stream()
                .map(syllabusService::createSyllabus)
                .toList();
        return ResponseEntity.ok(createdSyllabus);
    }

    // Teacher-Course Assignment
    @PostMapping("/assign-course")
    public ResponseEntity<TeacherEnroll> assignCourseToTeacher(@RequestBody TeacherEnroll teacherEnroll) {
        TeacherEnroll created = teacherEnrollService.enrollTeacher(teacherEnroll);
        return ResponseEntity.ok(created);
    }

    @GetMapping("/teacher-courses/{teacherId}")
    public ResponseEntity<List<TeacherEnroll>> getTeacherCourses(@PathVariable String teacherId) {
        List<TeacherEnroll> enrollments = teacherEnrollService.getEnrollmentsByTeacherId(teacherId);
        return ResponseEntity.ok(enrollments);
    }

    @DeleteMapping("/teacher-courses/{uniqueId}")
    public ResponseEntity<?> removeTeacherCourse(@PathVariable String uniqueId) {
        teacherEnrollService.deleteEnrollment(uniqueId);
        return ResponseEntity.ok().build();
    }

}