package supadev.example.MBSTU_StudySync.service;

import java.io.IOException;
import java.net.URLConnection;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.CopyObjectRequest;
import software.amazon.awssdk.services.s3.model.MetadataDirective;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;
import supadev.example.MBSTU_StudySync.model.Document;
import supadev.example.MBSTU_StudySync.repo.DocumentRepository;

@Service
public class S3Service {

    private final S3Client s3Client;
    private final DocumentRepository documentRepository;

    @Value("${cloud.aws.s3.bucket}")
    private String bucketName;

    public S3Service(S3Client s3Client, DocumentRepository documentRepository) {
        this.s3Client = s3Client;
        this.documentRepository = documentRepository;
    }

    // Upload a single file with optional metadata
    public Document uploadFile(MultipartFile file,
                               Long id,
                               String uniqueId,
                               String uploaderId,
                               String courseCode,
                               Boolean isBook,
                               Boolean isNote,
                               Boolean isQuestion,
                               Boolean addedByTeacher,
                               Boolean isProfile) throws IOException {
        // If a numeric id is provided, ensure it doesn't already exist. If a uniqueId is provided
        // (string), ensure no document already uses that uniqueId. If both are null, we let JPA
        // generate the id when saving the entity.
        if (id != null) {
            if (documentRepository.existsById(id)) {
                throw new IllegalArgumentException("Document with id '" + id + "' already exists.");
            }
        } else if (uniqueId != null && !uniqueId.isBlank()) {
            if (documentRepository.existsByUniqueId(uniqueId)) {
                throw new IllegalArgumentException("Document with uniqueId '" + uniqueId + "' already exists.");
            }
        }

        // If no uniqueId provided, auto-generate one (ensure uniqueness)
        if (uniqueId == null || uniqueId.isBlank()) {
            String candidate;
            do {
                candidate = UUID.randomUUID().toString();
            } while (documentRepository.existsByUniqueId(candidate));
            uniqueId = candidate;
        }

    String key = UUID.randomUUID() + "_" + file.getOriginalFilename();

    // Determine content type; fall back to guessing by filename
    String contentType = file.getContentType();
    if (contentType == null || contentType.isBlank()) {
        contentType = URLConnection.guessContentTypeFromName(file.getOriginalFilename());
    }
    if (contentType == null) contentType = "application/octet-stream";

    // Set Content-Disposition to inline so direct S3 URLs will render in-browser where possible
    String contentDisposition = "inline; filename=\"" + file.getOriginalFilename() + "\"";

    PutObjectRequest putObjectRequest = PutObjectRequest.builder()
        .bucket(bucketName)
        .key(key)
        .contentType(contentType)
        .contentDisposition(contentDisposition)
        .build();

    s3Client.putObject(
        putObjectRequest,
        software.amazon.awssdk.core.sync.RequestBody.fromInputStream(file.getInputStream(), file.getSize())
    );

        String url = "https://" + bucketName + ".s3.amazonaws.com/" + key;

        Document doc = new Document();
    // Only set the primary id if the caller provided one (rare). Otherwise leave null so
    // Hibernate generates it.
    if (id != null) doc.setId(id);
    doc.setUniqueId(uniqueId);
        doc.setFilename(file.getOriginalFilename());
        doc.setUrl(url);
        doc.setSize(file.getSize());

        // Use provided metadata or sane defaults
    doc.setUploaderId((uploaderId == null || uploaderId.isBlank()) ? "system" : uploaderId);
    // If courseCode isn't provided, leave it null so the field can be empty in DB
    doc.setCourseCode((courseCode == null || courseCode.isBlank()) ? null : courseCode);

        // Default classification flags.
        doc.setBook(isBook != null && isBook);
        doc.setNote(isNote != null && isNote);
        doc.setQuestion(isQuestion != null && isQuestion);
        
        // Profile flag
        doc.setIsProfile(isProfile);

        // addedByTeacher default false
        doc.setAddedByTeacher(addedByTeacher != null && addedByTeacher);

        return documentRepository.save(doc);
    }

    // Backwards-compatible overload for existing callers that pass only file,id,uniqueId
    public Document uploadFile(MultipartFile file, String id, String uniqueId) throws IOException {
        Long parsedId = null;
        if (id != null) {
            try { parsedId = Long.parseLong(id); } catch (NumberFormatException ignored) { parsedId = null; }
        }
        return uploadFile(file, parsedId, uniqueId, null, null, null, null, null, null, null);
    }

    // Batch upload (keeps backward compatibility: accepts same extra params per-file via lists)
    public List<Document> uploadFiles(List<MultipartFile> files,
                                      List<String> ids,
                                      List<String> uniqueIds,
                                      List<String> uploaderIds,
                                      List<String> courseCodes,
                                      List<Boolean> isBooks,
                                      List<Boolean> isNotes,
                                      List<Boolean> isQuestions,
                                      List<Boolean> addedByTeachers,
                                      List<Boolean> isProfiles) throws IOException {
        List<Document> docs = new ArrayList<>();
        for (int i = 0; i < files.size(); i++) {
            String uid = (uniqueIds != null && uniqueIds.size() > i) ? uniqueIds.get(i) : null;
            String uploader = (uploaderIds != null && uploaderIds.size() > i) ? uploaderIds.get(i) : null;
            String course = (courseCodes != null && courseCodes.size() > i) ? courseCodes.get(i) : null;
            Boolean book = (isBooks != null && isBooks.size() > i) ? isBooks.get(i) : null;
            Boolean note = (isNotes != null && isNotes.size() > i) ? isNotes.get(i) : null;
            Boolean question = (isQuestions != null && isQuestions.size() > i) ? isQuestions.get(i) : null;
            Boolean addedByTeacher = (addedByTeachers != null && addedByTeachers.size() > i) ? addedByTeachers.get(i) : null;
            Boolean profile = (isProfiles != null && isProfiles.size() > i) ? isProfiles.get(i) : null;
            Long parsedId = null;
            if (ids != null && ids.size() > i && ids.get(i) != null) {
                try { parsedId = Long.parseLong(ids.get(i)); } catch (NumberFormatException ignored) { parsedId = null; }
            }
            docs.add(uploadFile(files.get(i), parsedId, uid, uploader, course, book, note, question, addedByTeacher, profile));
        }
        return docs;
    }

    // Download by document ID
    public byte[] downloadFileById(Long docId) {
        Document doc = documentRepository.findById(docId)
                .orElseThrow(() -> new IllegalArgumentException("Document with id '" + docId + "' not found."));

        String key = doc.getUrl().substring(doc.getUrl().lastIndexOf("/") + 1);

        return s3Client.getObjectAsBytes(builder -> builder.bucket(bucketName).key(key)).asByteArray();
    }

    // Get document info
    public Document getDocumentById(Long docId) {
        return documentRepository.findById(docId)
                .orElseThrow(() -> new IllegalArgumentException("Document with id '" + docId + "' not found."));
    }

    // Get document info by uniqueId (secondary identifier)
    public Document getDocumentByUniqueId(String uniqueId) {
        Document doc = documentRepository.findByUniqueId(uniqueId);
        if (doc == null) throw new IllegalArgumentException("Document with uniqueId '" + uniqueId + "' not found.");
        return doc;
    }

    // Download by uniqueId
    public byte[] downloadFileByUniqueId(String uniqueId) {
        Document doc = getDocumentByUniqueId(uniqueId);
        String key = doc.getUrl().substring(doc.getUrl().lastIndexOf('/') + 1);
        return s3Client.getObjectAsBytes(builder -> builder.bucket(bucketName).key(key)).asByteArray();
    }

    // Update document
    public Document updateDocument(Long docId, MultipartFile file, String uniqueId) throws IOException {
        Document existingDoc = documentRepository.findById(docId)
                .orElseThrow(() -> new IllegalArgumentException("Document with id '" + docId + "' not found."));

        String key = UUID.randomUUID() + "_" + file.getOriginalFilename();

        PutObjectRequest putObjectRequest = PutObjectRequest.builder()
                .bucket(bucketName)
                .key(key)
                .build();

        s3Client.putObject(
                putObjectRequest,
                software.amazon.awssdk.core.sync.RequestBody.fromInputStream(file.getInputStream(), file.getSize())
        );

        String url = "https://" + bucketName + ".s3.amazonaws.com/" + key;

        existingDoc.setFilename(file.getOriginalFilename());
        existingDoc.setUrl(url);
        existingDoc.setSize(file.getSize());

        if (uniqueId != null) {
            existingDoc.setUniqueId(uniqueId);
        }

        return documentRepository.save(existingDoc);
    }

    // Delete document by ID
    public void deleteDocument(Long docId) {
        Document existingDoc = documentRepository.findById(docId)
                .orElseThrow(() -> new IllegalArgumentException("Document with id '" + docId + "' not found."));

        // Delete from S3
        String key = existingDoc.getUrl().substring(existingDoc.getUrl().lastIndexOf("/") + 1);
        s3Client.deleteObject(builder -> builder.bucket(bucketName).key(key));

        // Delete from DB
        documentRepository.deleteById(docId);
    }

    /**
     * Replace S3 object metadata to set Content-Type and Content-Disposition inline.
     * Use this to update existing objects that were uploaded with attachment disposition.
     * key must be the object key (filename in the bucket path).
     */
    public void setObjectMetadataInline(String key, String contentType, String filename) {
        if (contentType == null || contentType.isBlank()) {
            contentType = URLConnection.guessContentTypeFromName(filename);
        }
        if (contentType == null) contentType = "application/octet-stream";

        String contentDisposition = "inline; filename=\"" + filename + "\"";

        CopyObjectRequest copyReq = CopyObjectRequest.builder()
                .copySource(bucketName + "/" + key)
                .destinationBucket(bucketName)
                .destinationKey(key)
                .metadataDirective(MetadataDirective.REPLACE)
                .contentType(contentType)
                .contentDisposition(contentDisposition)
                .build();

        s3Client.copyObject(copyReq);
    }

    // ---- New query wrappers used by controller endpoints ----
    public List<Document> getAllDocuments() {
        return documentRepository.findAll();
    }

    public List<Document> getDocumentsByUploader(String uploaderId) {
        return documentRepository.findByUploaderId(uploaderId);
    }

    public List<Document> getDocumentsByCourse(String courseCode) {
        return documentRepository.findByCourseCode(courseCode);
    }

    public List<Document> getBooks() {
        // repository method is findByIsBookTrue()
        return documentRepository.findByIsBookTrue();
    }

    public List<Document> getNotes() {
        // repository method is findByIsNoteTrue()
        return documentRepository.findByIsNoteTrue();
    }

    public List<Document> getQuestions() {
        // repository method is findByIsQuestionTrue()
        return documentRepository.findByIsQuestionTrue();
    }
    
    public List<Document> getProfiles() {
        // repository method is findByIsProfileTrue()
        return documentRepository.findByIsProfileTrue();
    }

    public List<Document> getDocumentsAddedByTeacherForCourse(String courseCode) {
        return documentRepository.findByCourseCodeAndAddedByTeacherTrue(courseCode);
    }

    public List<Document> getDocumentsByUploaderAndCourse(String uploaderId, String courseCode) {
        return documentRepository.findByUploaderIdAndCourseCode(uploaderId, courseCode);
    }
}
