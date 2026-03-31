package supadev.example.MBSTU_StudySync.service;

import org.springframework.stereotype.Service;
import supadev.example.MBSTU_StudySync.model.TeacherEnroll;
import supadev.example.MBSTU_StudySync.repo.TeacherEnrollRepository;
import supadev.example.MBSTU_StudySync.repo.TeacherRepository;
import java.util.List;

@Service
public class TeacherEnrollService {
    private final TeacherEnrollRepository repository;
    private final TeacherRepository teacherRepository;

    public TeacherEnrollService(TeacherEnrollRepository repository, TeacherRepository teacherRepository) {
        this.repository = repository;
        this.teacherRepository = teacherRepository;
    }

    public TeacherEnroll enrollTeacher(TeacherEnroll teacherEnroll) {
        // Validate uniqueId exists in Teacher table
//        if (!teacherRepository.existsById(teacherEnroll.getUniqueId())) {
//            throw new IllegalArgumentException("uniqueId does not exist in teacher table");
//        }
        return repository.save(teacherEnroll);
    }

    public List<TeacherEnroll> getAllEnrollments() {
        return repository.findAll();
    }

    public TeacherEnroll getEnrollmentByUniqueId(String uniqueId) {
        return repository.findById(uniqueId).orElse(null);
    }

    public TeacherEnroll updateEnrollment(String uniqueId, TeacherEnroll updated) {
        return repository.findById(uniqueId).map(enroll -> {
            if (!teacherRepository.existsById(uniqueId)) {
                throw new IllegalArgumentException("uniqueId does not exist in teacher table");
            }
            enroll.setTeacherId(updated.getTeacherId());
            enroll.setCourseId(updated.getCourseId());
            return repository.save(enroll);
        }).orElse(null);
    }

    public void deleteEnrollment(String uniqueId) {
        repository.deleteById(uniqueId);
    }

    // New: find enrollments by teacherId
    public List<TeacherEnroll> getEnrollmentsByTeacherId(String teacherId) {
        return repository.findByTeacherId(teacherId);
    }

    // New: find enrollments by teacherId and courseId
    public List<TeacherEnroll> getEnrollmentsByTeacherIdAndCourse(String teacherId, String courseId) {
        return repository.findByTeacherIdAndCourseId(teacherId, courseId);
    }
}
