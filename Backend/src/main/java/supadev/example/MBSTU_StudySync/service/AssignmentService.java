package supadev.example.MBSTU_StudySync.service;

import supadev.example.MBSTU_StudySync.model.Assignment;
import supadev.example.MBSTU_StudySync.repo.AssignmentRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AssignmentService {

    private final AssignmentRepository assignmentRepository;

    public AssignmentService(AssignmentRepository assignmentRepository) {
        this.assignmentRepository = assignmentRepository;
    }

    public List<Assignment> getAllAssignments() {
        return assignmentRepository.findAll();
    }

    public List<Assignment> getAssignmentsByTeacher(String teacherId) {
        return assignmentRepository.findAllByTeacherId(teacherId);
    }

    public List<Assignment> getAssignmentsByCourse(String courseCode) {
        return assignmentRepository.findAllByCourseCode(courseCode);
    }

    public Optional<Assignment> getAssignmentByTeacherAndCourse(String teacherId, String courseCode) {
        return assignmentRepository.findByTeacherIdAndCourseCode(teacherId, courseCode);
    }

    public Optional<Assignment> getAssignmentById(Long id) {
        return assignmentRepository.findById(id);
    }


    public Assignment createAssignment(Assignment assignment) {
        return assignmentRepository.save(assignment);
    }

    public Assignment updateAssignment(Long id, Assignment updatedAssignment) {
        return assignmentRepository.findById(id).map(assignment -> {
            assignment.setName(updatedAssignment.getName());
            assignment.setDescription(updatedAssignment.getDescription());
            assignment.setCourseTitle(updatedAssignment.getCourseTitle());
            assignment.setCourseCode(updatedAssignment.getCourseCode());
            assignment.setAssignDate(updatedAssignment.getAssignDate());
            assignment.setDueDate(updatedAssignment.getDueDate());
            assignment.setPoints(updatedAssignment.getPoints());
            assignment.setPublish(updatedAssignment.getPublish());
            return assignmentRepository.save(assignment);
        }).orElseThrow(() -> new RuntimeException("Assignment not found with id " + id));
    }

    public void deleteAssignment(Long id) {
        assignmentRepository.deleteById(id);
    }
}
