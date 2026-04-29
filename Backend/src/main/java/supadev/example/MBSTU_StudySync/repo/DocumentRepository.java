package supadev.example.MBSTU_StudySync.repo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import supadev.example.MBSTU_StudySync.model.Document;

public interface DocumentRepository extends JpaRepository<Document, Long> {
    List<Document> findByUploaderId(String uploaderId);
    List<Document> findByCourseCode(String courseCode);

    // Boolean flag queries - fields are named 'isBook', 'isNote', 'isQuestion' on the Document entity
    // Use the exact field/property names when forming derived query methods.
    
    List<Document> findByIsNoteTrue();
    List<Document> findByIsQuestionTrue();

    // Documents for a given course added by teachers (addedByTeacher flag true)
    List<Document> findByCourseCodeAndAddedByTeacherTrue(String courseCode);

    // Documents filtered by uploader and course
    List<Document> findByUploaderIdAndCourseCode(String uploaderId, String courseCode);

    List<Document> findByIsBookTrue();
    
    // Profile documents
    List<Document> findByIsProfileTrue();

    // Support lookup by uniqueId (secondary identifier)
    boolean existsByUniqueId(String uniqueId);
    Document findByUniqueId(String uniqueId);
}
