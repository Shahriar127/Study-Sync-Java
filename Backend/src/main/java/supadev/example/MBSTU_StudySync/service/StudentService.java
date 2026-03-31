package supadev.example.MBSTU_StudySync.service;
import java.util.List;

import org.springframework.stereotype.Service;

import supadev.example.MBSTU_StudySync.model.Student;
import supadev.example.MBSTU_StudySync.repo.StudentRepository;

@Service
public class StudentService {
    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public Student createStudent(Student student) {
        // Normalize phone: convert blank/empty phone strings to null so the unique
        // constraint on phone doesn't fail for multiple records missing phone.
        if (student.getPhone() != null) {
            String p = student.getPhone().trim();
            if (p.isEmpty()) {
                student.setPhone(null);
            } else {
                student.setPhone(p);
            }
        }
        return studentRepository.save(student);
    } // Create

    // Read
    public Student getStudentById(String students_id) {
        return studentRepository.findById(students_id).orElse(null);
    }

    // Update
    public Student updateStudent(String id, Student updatedStudent) {
        return studentRepository.findById(id)
                .map(student -> {
                    // Update all fields if they are provided
                    if (updatedStudent.getStudentName() != null) {
                        student.setStudentName(updatedStudent.getStudentName());
                    }
                    if (updatedStudent.getPhone() != null) {
                        // Normalize phone update: treat blank as null and trim whitespace
                        String p = updatedStudent.getPhone().trim();
                        student.setPhone(p.isEmpty() ? null : p);
                    }
                    if (updatedStudent.getAddress() != null) {
                        student.setAddress(updatedStudent.getAddress());
                    }
                    if (updatedStudent.getPicturePath() != null) {
                        student.setPicturePath(updatedStudent.getPicturePath());
                    }
                    if (updatedStudent.getStudentMail() != null) {
                        student.setStudentMail(updatedStudent.getStudentMail());
                    }
                    if (updatedStudent.getDepartment() != null) {
                        student.setDepartment(updatedStudent.getDepartment());
                    }
                    if (updatedStudent.getYear() != null) {
                        student.setYear(updatedStudent.getYear());
                    }
                    if (updatedStudent.getCgpa() != 0.0) {
                        student.setCgpa(updatedStudent.getCgpa());
                    }
                    if (updatedStudent.getCreditsCompleted() != 0) {
                        student.setCreditsCompleted(updatedStudent.getCreditsCompleted());
                    }
                    if (updatedStudent.getTotalCredits() != 0) {
                        student.setTotalCredits(updatedStudent.getTotalCredits());
                    }
                    if (updatedStudent.getCurrentSemester() != 0) {
                        student.setCurrentSemester(updatedStudent.getCurrentSemester());
                    }
                    return studentRepository.save(student);
                })
                .orElse(null);
    }



    public boolean deleteStudent(String id) {
        if (studentRepository.existsById(id)) {
            studentRepository.deleteById(id);
            return true;
        }
        return false;
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }
    
    // Find by email
    public Student getStudentByEmail(String email) {
        return studentRepository.findByStudentMail(email).orElse(null);
    }
    // Delete
}