package supadev.example.MBSTU_StudySync.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import supadev.example.MBSTU_StudySync.model.Teacher;
import supadev.example.MBSTU_StudySync.service.TeacherService;

@RestController
@RequestMapping("/api/teachers")
public class TeacherController {
    private final TeacherService teacherService;

    public TeacherController(TeacherService teacherService) {
        this.teacherService = teacherService;
    }

    @GetMapping
    public Iterable<Teacher> getAllTeachers() {
        return teacherService.getAllTeachers();
    }

    @PostMapping
    public ResponseEntity<Teacher> createTeacher(@RequestBody Teacher teacher) {
        Teacher created = teacherService.createTeacher(teacher);
        return ResponseEntity.ok(created);
    }

    @PostMapping("/bulk")
    public ResponseEntity<Iterable<Teacher>> createMultipleTeachers(@RequestBody Iterable<Teacher> teachers) {
        Iterable<Teacher> created = teacherService.createMultipleTeachers(teachers);
        return ResponseEntity.ok(created);
    }

    @GetMapping("/{teacher_id}")
    public Teacher getTeacherById(@PathVariable String teacher_id) {
        return teacherService.getTeacherById(teacher_id);
    }

    @GetMapping("/email/{email}")
    public ResponseEntity<?> getTeacherByEmail(@PathVariable String email) {
        Teacher teacher = teacherService.getTeacherByEmail(email);
        if (teacher != null) {
            return ResponseEntity.ok(teacher);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @PatchMapping("/{teacherId}")
    // Teacher can update all fields
    public ResponseEntity<?> partialUpdateTeacher(@PathVariable String teacherId, @RequestBody Teacher updates) {
        Teacher existing = teacherService.getTeacherById(teacherId);
        if (existing == null) {
            return ResponseEntity.notFound().build();
        }
        
        // Update all fields if present in the request
        if (updates.getTeachersName() != null) existing.setTeachersName(updates.getTeachersName());
        if (updates.getPhone() != null) existing.setPhone(updates.getPhone());
        if (updates.getEmail() != null) existing.setEmail(updates.getEmail());
        if (updates.getDepartment() != null) existing.setDepartment(updates.getDepartment());
        if (updates.getAddress() != null) existing.setAddress(updates.getAddress());
        if (updates.getProfilePath() != null) existing.setProfilePath(updates.getProfilePath());
        
        Teacher updated = teacherService.updateTeacher(teacherId, existing);
        if (updated != null) {
            return ResponseEntity.ok(updated);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
    
    @DeleteMapping("/{teacherId}")
    public ResponseEntity<?> deleteTeacher(@PathVariable String teacherId) {
        Teacher existing = teacherService.getTeacherById(teacherId);
        if (existing == null) {
            return ResponseEntity.notFound().build();
        }
        teacherService.deleteTeacher(teacherId);
        return ResponseEntity.ok().build();
    }
    @GetMapping("/dashboard")
    public String teacherDashboard() {
        return "Teacher dashboard - only visible to ROLE_TEACHER";
    }

    @PostMapping("/assignments")
    public String createAssignment() {
        return "Assignment created (teacher only)";
    }

    @DeleteMapping("/assignments/{id}")
    public String deleteAssignment(@PathVariable String id) {
        return "Assignment with ID " + id + " deleted (teacher only)";
    }




//    @PostMapping("/{teacher_id}/profile-picture")
//    public ResponseEntity<String> uploadProfilePicture(@PathVariable String teacher_id, @RequestParam("file") MultipartFile file) {
//        String profilePictureUrl = teacherService.uploadProfilePicture(teacher_id, file);
//        return ResponseEntity.ok(profilePictureUrl);
//    }
//
//    @GetMapping("/{teacher_id}/profile-picture")
//    public ResponseEntity<String> getProfilePicture(@PathVariable String teacher_id) {
//        String profilePictureUrl = teacherService.getProfilePicture(teacher_id);
//        return ResponseEntity.ok(profilePictureUrl);
//    }
}
