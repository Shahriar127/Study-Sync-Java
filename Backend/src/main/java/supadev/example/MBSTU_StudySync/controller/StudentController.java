package supadev.example.MBSTU_StudySync.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import supadev.example.MBSTU_StudySync.model.Student;
import supadev.example.MBSTU_StudySync.service.StudentService;

@RestController
@RequestMapping("/api/students")
public class StudentController {
    private final StudentService studentService;
    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    @PostMapping
    public Student createStudent(@RequestBody Student student) {
        return studentService.createStudent(student);
    }

    @GetMapping
    public List<Student> getAllStudents() {
        return studentService.getAllStudents();
    }

    @GetMapping("/{student_id}")
    public Student getStudentById(@PathVariable String student_id) {
        return studentService.getStudentById(student_id);
    }

    @GetMapping("/email/{email}")
    public ResponseEntity<?> getStudentByEmail(@PathVariable String email) {
        Student student = studentService.getStudentByEmail(email);
        if (student != null) {
            return ResponseEntity.ok(student);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @PatchMapping("/{id}")
    // Student can update all fields
    public ResponseEntity<?> partialUpdateStudent(@PathVariable String id, @RequestBody Student updates) {
        Student existing = studentService.getStudentById(id);
        if (existing == null) {
            return ResponseEntity.notFound().build();
        }
        // Update all fields if present in the request
        if (updates.getStudentName() != null) existing.setStudentName(updates.getStudentName());
        if (updates.getDepartment() != null) existing.setDepartment(updates.getDepartment());
        if (updates.getYear() != null) existing.setYear(updates.getYear());
        if (updates.getAddress() != null) existing.setAddress(updates.getAddress());
        if (updates.getStudentMail() != null) existing.setStudentMail(updates.getStudentMail());
        if (updates.getPhone() != null) existing.setPhone(updates.getPhone());
        if (updates.getCgpa() != 0.0) existing.setCgpa(updates.getCgpa());
        if (updates.getCreditsCompleted() != 0) existing.setCreditsCompleted(updates.getCreditsCompleted());
        if (updates.getTotalCredits() != 0) existing.setTotalCredits(updates.getTotalCredits());
        if (updates.getCurrentSemester() != 0) existing.setCurrentSemester(updates.getCurrentSemester());
        if (updates.getPicturePath() != null) existing.setPicturePath(updates.getPicturePath());
        
        Student updated = studentService.updateStudent(id, existing);
        if (updated != null) {
            return ResponseEntity.ok(updated);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
       @GetMapping("/dashboard")
         public String studentDashboard() {
          return "Student dashboard - only visible to ROLE_STUDENT";
        }

       @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteStudent(@PathVariable String id) {
        boolean deleted = studentService.deleteStudent(id);
        if (deleted) {
            return ResponseEntity.ok().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
