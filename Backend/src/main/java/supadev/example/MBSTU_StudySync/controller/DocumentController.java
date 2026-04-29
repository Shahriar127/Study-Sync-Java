package supadev.example.MBSTU_StudySync.controller;

import java.util.List;

import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import supadev.example.MBSTU_StudySync.model.Document;
import supadev.example.MBSTU_StudySync.service.S3Service;

@RestController
@RequestMapping("/api/documents")
public class DocumentController {

    private final S3Service s3Service;

    public DocumentController(S3Service s3Service) {
        this.s3Service = s3Service;
    }

    /**
     * Upload a file
     * Handles both /documents/upload/{id} and /documents/upload/{uniqueId}
     */
    @PostMapping({"/upload/{id}", "/upload/{uniqueId}"})
    public Document uploadFile(
            @RequestParam("file") MultipartFile file,
            @PathVariable(required = false) Long id,
            @PathVariable(required = false) String uniqueId,
            @RequestParam(value = "uploaderId", required = false) String uploaderId,
            @RequestParam(value = "courseCode", required = false) String courseCode,
            @RequestParam(value = "isBook", required = false) Boolean isBook,
            @RequestParam(value = "isNote", required = false) Boolean isNote,
            @RequestParam(value = "isQuestion", required = false) Boolean isQuestion,
            @RequestParam(value = "addedByTeacher", required = false) Boolean addedByTeacher,
            @RequestParam(value = "isProfile", required = false) Boolean isProfile
    ) throws Exception {
        return s3Service.uploadFile(file, id, uniqueId, uploaderId, courseCode, isBook, isNote, isQuestion, addedByTeacher, isProfile);
    }

    /**
     * New: Upload a file without any path parameter. Generates an ID server-side.
     * POST /documents/upload (form-data with 'file')
     */
    @PostMapping("/upload")
public Document uploadFileNoParams(
        @RequestParam("file") MultipartFile file,
        @RequestParam(value = "uploaderId", required = false) String uploaderId,
        @RequestParam(value = "courseCode", required = false) String courseCode,
        @RequestParam(value = "isBook", required = false) Boolean isBook,
        @RequestParam(value = "isNote", required = false) Boolean isNote,
        @RequestParam(value = "isQuestion", required = false) Boolean isQuestion,
        @RequestParam(value = "addedByTeacher", required = false) Boolean addedByTeacher,
        @RequestParam(value = "isProfile", required = false) Boolean isProfile
) throws Exception {
    // Pass null, let Hibernate generate the Long ID
    return s3Service.uploadFile(file, null, null, uploaderId, courseCode, isBook, isNote, isQuestion, addedByTeacher, isProfile);
}

    /**
     * Upload multiple files at once (max 15 files)
     * POST /documents/upload/multiple
     */
    @PostMapping("/upload/multiple")
    public ResponseEntity<List<Document>> uploadMultipleFiles(
            @RequestParam("files") List<MultipartFile> files,
            @RequestParam(value = "uploaderId", required = false) String uploaderId,
            @RequestParam(value = "courseCode", required = false) String courseCode,
            @RequestParam(value = "isBook", required = false) Boolean isBook,
            @RequestParam(value = "isNote", required = false) Boolean isNote,
            @RequestParam(value = "isQuestion", required = false) Boolean isQuestion,
            @RequestParam(value = "addedByTeacher", required = false) Boolean addedByTeacher,
            @RequestParam(value = "isProfile", required = false) Boolean isProfile
    ) throws Exception {
        // Validate file count
        if (files == null || files.isEmpty()) {
            return ResponseEntity.badRequest().body(null);
        }
        if (files.size() > 15) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(null);
        }

        List<Document> uploadedDocuments = new java.util.ArrayList<>();
        
        for (MultipartFile file : files) {
            if (!file.isEmpty()) {
                Document doc = s3Service.uploadFile(file, null, null, uploaderId, courseCode, 
                                                    isBook, isNote, isQuestion, addedByTeacher, isProfile);
                uploadedDocuments.add(doc);
            }
        }
        
        return ResponseEntity.ok(uploadedDocuments);
    }

    /**
     * Get document info by ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<byte[]> getDocument(@PathVariable Long id) {
        Document doc = s3Service.getDocumentById(id);
        byte[] data = s3Service.downloadFileById(id);

        String filename = doc.getFilename();
        String contentType = java.net.URLConnection.guessContentTypeFromName(filename);
        if (contentType == null) contentType = MediaType.APPLICATION_OCTET_STREAM_VALUE;

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.parseMediaType(contentType));
        headers.setContentDisposition(ContentDisposition.inline().filename(filename).build());

        return new ResponseEntity<>(data, headers, HttpStatus.OK);
    }

    // --- Implemented GET endpoints that were placeholders ---

    // Get all documents
    @GetMapping
    public List<Document> getAllDocuments() {
        return s3Service.getAllDocuments();
    }

    // Get all documents uploaded by a specific uploader
    @GetMapping("/upload/{uploaderId}")
    public List<Document> getByUploader(@PathVariable String uploaderId) {
        return s3Service.getDocumentsByUploader(uploaderId);
    }

    // Typo-friendly: allow both /courses/{courseCode} and /course/{courseCode}
    @GetMapping({"/course/{courseCode}"})
    public List<Document> getByCourse(@PathVariable String courseCode) {
        return s3Service.getDocumentsByCourse(courseCode);
    }

    // Get all documents marked as books
    @GetMapping("/book")
    public List<Document> getBooks() {
        return s3Service.getBooks();
    }

    // Get all documents marked as notes
    @GetMapping("/note")
    public List<Document> getNotes() {
        return s3Service.getNotes();
    }

    // Get all documents marked as questions
    @GetMapping("/question")
    public List<Document> getQuestions() {
        return s3Service.getQuestions();
    }
    
    // Get all documents marked as profile
    @GetMapping("/profile")
    public List<Document> getProfiles() {
        return s3Service.getProfiles();
    }

    // Get documents for a course that were added by teachers
    @GetMapping("/addedByTeacher/{courseCode}")
    public List<Document> getAddedByTeacherForCourse(@PathVariable String courseCode) {
        return s3Service.getDocumentsAddedByTeacherForCourse(courseCode);
    }

    // Get documents for a specific uploader and course
    @GetMapping("/upload/{uploaderId}/{courseCode}")
    public List<Document> getByUploaderAndCourse(@PathVariable String uploaderId, @PathVariable String courseCode) {
        return s3Service.getDocumentsByUploaderAndCourse(uploaderId, courseCode);
    }

    // Get document (show inline) by uniqueId (secondary identifier)
    @GetMapping("/unique/{uniqueId}")
    public ResponseEntity<byte[]> getByUniqueId(@PathVariable String uniqueId) {
        Document doc = s3Service.getDocumentByUniqueId(uniqueId);
        byte[] data = s3Service.downloadFileByUniqueId(uniqueId);

        String filename = doc.getFilename();
        String contentType = java.net.URLConnection.guessContentTypeFromName(filename);
        if (contentType == null) contentType = MediaType.APPLICATION_OCTET_STREAM_VALUE;

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.parseMediaType(contentType));
        headers.setContentDisposition(ContentDisposition.inline().filename(filename).build());

        return new ResponseEntity<>(data, headers, HttpStatus.OK);
    }

    // Download file by uniqueId (force download)
    @GetMapping(value = "/download/unique/{uniqueId}", produces = MediaType.APPLICATION_OCTET_STREAM_VALUE)
    public ResponseEntity<org.springframework.core.io.ByteArrayResource> downloadByUniqueId(@PathVariable String uniqueId) {
        Document doc = s3Service.getDocumentByUniqueId(uniqueId);
        byte[] data = s3Service.downloadFileByUniqueId(uniqueId);

        String filename = doc.getFilename();
        String encodedFilename;
        try {
            encodedFilename = java.net.URLEncoder.encode(filename, java.nio.charset.StandardCharsets.UTF_8.toString()).replaceAll("\\+", "%20");
        } catch (Exception e) {
            encodedFilename = filename;
        }

        HttpHeaders headers = new HttpHeaders();
        // Force download
        headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
        // Set both simple filename and RFC5987 encoded filename* as a best-effort for browsers
        headers.set(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + encodedFilename + "\"; filename*=UTF-8''" + encodedFilename);
        headers.setContentLength(data != null ? data.length : 0);

        org.springframework.core.io.ByteArrayResource resource = new org.springframework.core.io.ByteArrayResource(data != null ? data : new byte[0]);

        return new ResponseEntity<>(resource, headers, HttpStatus.OK);
    }

    @PatchMapping("/update/{id}")
    public Document updateDocument(
            @PathVariable Long id,
            @RequestParam("file") MultipartFile file,
            @RequestParam(value = "uniqueId", required = false) String uniqueId
    ) throws Exception {
        return s3Service.updateDocument(id, file, uniqueId);
    }

    /**
     * Delete a document
     */
    @DeleteMapping("/delete/{id}")
    public void deleteDocument(@PathVariable Long id) {
        s3Service.deleteDocument(id);
    }
}
