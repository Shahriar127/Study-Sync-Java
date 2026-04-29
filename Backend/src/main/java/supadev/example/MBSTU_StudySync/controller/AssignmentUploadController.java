package supadev.example.MBSTU_StudySync.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import supadev.example.MBSTU_StudySync.model.AssignmentUpload;
import supadev.example.MBSTU_StudySync.service.AssignmentUploadService;

@RestController
@RequestMapping("/documents/assignments")
public class AssignmentUploadController {

    private final AssignmentUploadService assignmentUploadService;

    public AssignmentUploadController(AssignmentUploadService assignmentUploadService) {
        this.assignmentUploadService = assignmentUploadService;
    }

    /**
     * Submit an assignment
     * POST /documents/assignments/submit?assignmentId=1&studentId=2019331001
     */
    @PostMapping(value = "/submit", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> submitAssignment(
            @RequestParam("file") MultipartFile file,
            @RequestParam("assignmentId") Long assignmentId,
            @RequestParam("studentId") String studentId) {
        
        if (file == null || file.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, 
                "Required part 'file' is not present or is empty.");
        }

        try {
            AssignmentUpload saved = assignmentUploadService.uploadFile(file, assignmentId, studentId);
            return ResponseEntity.ok(saved);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body("Failed to upload file: " + e.getMessage());
        }
    }

    /**
     * Get all submissions for a specific assignment
     * GET /documents/assignments/assignment/{assignmentId}
     */
    @GetMapping("/assignment/{assignmentId}")
    public List<AssignmentUpload> getSubmissionsByAssignment(@PathVariable Long assignmentId) {
        return assignmentUploadService.getSubmissionsByAssignment(assignmentId);
    }

    /**
     * Get all submissions by a specific student
     * GET /documents/assignments/student/{studentId}
     */
    @GetMapping("/student/{studentId}")
    public List<AssignmentUpload> getSubmissionsByStudent(@PathVariable String studentId) {
        return assignmentUploadService.getSubmissionsByStudent(studentId);
    }

    /**
     * Get a specific student's submission for a specific assignment
     * GET /documents/assignments/assignment/{assignmentId}/student/{studentId}
     */
    @GetMapping("/assignment/{assignmentId}/student/{studentId}")
    public List<AssignmentUpload> getStudentSubmissionForAssignment(
            @PathVariable Long assignmentId,
            @PathVariable String studentId) {
        return assignmentUploadService.getStudentSubmissionForAssignment(assignmentId, studentId);
    }

    /**
     * Get a single submission by ID
     * GET /documents/assignments/{id}
     */
    @GetMapping("/{id}")
    public AssignmentUpload getSubmission(@PathVariable Long id) {
        return assignmentUploadService.getById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, 
                "Submission with id " + id + " not found"));
    }

    /**
     * Grade a submission
     * POST /documents/assignments/{id}/grade?grade=85.5&feedback=Good work
     */
    @PostMapping("/{id}/grade")
    public ResponseEntity<AssignmentUpload> gradeSubmission(
            @PathVariable Long id,
            @RequestParam("grade") Double grade,
            @RequestParam(value = "feedback", required = false) String feedback) {
        try {
            AssignmentUpload graded = assignmentUploadService.gradeSubmission(id, grade, feedback);
            return ResponseEntity.ok(graded);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    /**
     * Update a submission (re-submit)
     * PUT /documents/assignments/{id}
     */
    @PutMapping(value = "/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> updateSubmission(
            @PathVariable Long id,
            @RequestParam("file") MultipartFile file) {
        try {
            AssignmentUpload updated = assignmentUploadService.updateFile(id, file);
            return ResponseEntity.ok(updated);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body("Failed to update file: " + e.getMessage());
        }
    }

    /**
     * Delete a submission
     * DELETE /documents/assignments/{id}
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteSubmission(@PathVariable Long id) {
        try {
            assignmentUploadService.deleteById(id);
            return ResponseEntity.ok("Assignment submission with id " + id + " deleted successfully.");
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }
}

