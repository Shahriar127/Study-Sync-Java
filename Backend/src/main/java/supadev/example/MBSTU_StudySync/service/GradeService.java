package supadev.example.MBSTU_StudySync.service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import supadev.example.MBSTU_StudySync.model.Grade;
import supadev.example.MBSTU_StudySync.model.GradeUpdateRequest;
import supadev.example.MBSTU_StudySync.repo.GradeRepository;

@Service
public class GradeService {
    private final GradeRepository gradeRepository;

    public GradeService(GradeRepository gradeRepository) {
        this.gradeRepository = gradeRepository;
    }

    public List<Grade> getAllGrades(Long id) {
        return gradeRepository.findAll();
    }
    public List<Grade> getAllGrades() {
        return gradeRepository.findAll();
    }

    // Get all grades for a given course code
    public List<Grade> getGradesByCourse(String courseCode) {
        return gradeRepository.findAllByCourseCode(courseCode);
    }

    // Get all grades for a given student id (studentId is a String)
    public List<Grade> getGradesByStudent(String studentId) {
        return gradeRepository.findAllByStudentId(studentId);
    }

    public Optional<Grade> getGradeById(Long id) {
        return gradeRepository.findById(id);
    }

    public Grade createGrade(Grade grade) {
        return gradeRepository.save(grade);
    }

    /**
     * Batch update grades for multiple students within the same course.
     * This method will load existing Grade rows for the course+studentIds and apply provided scores.
     * If a student's grade doesn't exist, it will create a new entry.
     * It is transactional: either all rows are updated/created or the method throws.
     *
     * @param courseCode course code for which grades are provided
     * @param updates list of GradeUpdateRequest containing studentId and new scores
     * @return list of updated/created Grade entities
     */
    @Transactional
    public List<Grade> batchUpdateGrades(String courseCode, List<GradeUpdateRequest> updates) {
        if (courseCode == null || courseCode.isBlank()) {
            throw new IllegalArgumentException("courseCode is required for batch update");
        }
        if (updates == null || updates.isEmpty()) {
            throw new IllegalArgumentException("updates list cannot be empty");
        }

        List<String> studentIds = updates.stream()
            .map(s -> s.getStudentId())
            .filter(id -> id != null && !id.isBlank())
            .collect(Collectors.toList());

        if (studentIds.isEmpty()) {
            throw new IllegalArgumentException("At least one valid studentId must be provided");
        }

        List<Grade> existing = gradeRepository.findAllByCourseCodeAndStudentIdIn(courseCode, studentIds);

        // Map by studentId for quick lookup
        Map<String, Grade> existingByStudent = existing.stream()
            .collect(Collectors.toMap(Grade::getStudentId, g -> g));

        List<Grade> toSave = new ArrayList<>();

        // Apply updates or create new entries
        for (GradeUpdateRequest upd : updates) {
            String studentId = upd.getStudentId();
            Grade g = existingByStudent.get(studentId);
            
            if (g == null) {
                // Create new grade entry if it doesn't exist
                g = new Grade();
                g.setCourseCode(courseCode);
                g.setStudentId(studentId);
                // Set default empty scores if not provided
                g.setCtScores(upd.getCtScores() != null ? upd.getCtScores() : List.of(0.0, 0.0, 0.0));
                g.setAssignmentScores(upd.getAssignmentScores() != null ? upd.getAssignmentScores() : List.of(0.0, 0.0));
                g.setAvg(upd.getAvg() != null ? upd.getAvg() : Double.valueOf(0.0));
            } else {
                // Update existing grade
                if (upd.getCtScores() != null) g.setCtScores(upd.getCtScores());
                if (upd.getAssignmentScores() != null) g.setAssignmentScores(upd.getAssignmentScores());
                if (upd.getAvg() != null) g.setAvg(upd.getAvg());
            }
            
            toSave.add(g);
        }

        return gradeRepository.saveAll(toSave);
    }

    // NOTE: The legacy bulk-update method was removed in favor of the typed
    // batchUpdateGrades(courseCode, updates) which accepts a courseCode and
    // a list of per-student GradeUpdateRequest DTOs. That method is transactional
    // and updates ctScores/assignmentScores/avg for the matching Grade rows.


    public void deleteGrade(Long id) {
        gradeRepository.deleteById(id);
    }
}

