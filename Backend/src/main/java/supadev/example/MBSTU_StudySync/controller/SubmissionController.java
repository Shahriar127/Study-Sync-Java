package supadev.example.MBSTU_StudySync.controller;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import supadev.example.MBSTU_StudySync.model.Assignment;
import supadev.example.MBSTU_StudySync.model.Submission;
import supadev.example.MBSTU_StudySync.repo.AssignmentRepository;
import supadev.example.MBSTU_StudySync.service.S3Service;
import supadev.example.MBSTU_StudySync.service.SubmissionService;

@RestController
@RequestMapping("/api/submissions")
public class SubmissionController {
    private final SubmissionService submissionService;
    private final AssignmentRepository assignmentRepository;
    private final S3Service s3Service;

    public SubmissionController(SubmissionService submissionService, 
                               AssignmentRepository assignmentRepository,
                               S3Service s3Service) {
        this.submissionService = submissionService;
        this.assignmentRepository = assignmentRepository;
        this.s3Service = s3Service;
    }

    @GetMapping
    public List<Submission> getAllSubmissions() {
        return submissionService.getAllSubmissions();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Submission> getSubmissionById(@PathVariable Long id) {
        return submissionService.getSubmissionById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/assignment/{assignmentId}")
    public ResponseEntity<List<Submission>> getSubmissionsByAssignment(@PathVariable Long assignmentId) {
        List<Submission> submissions = submissionService.getSubmissionsByAssignmentId(assignmentId);
        return ResponseEntity.ok(submissions);
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<Submission>> getSubmissionsByStudent(@PathVariable String studentId) {
        List<Submission> submissions = submissionService.getSubmissionsByStudentId(studentId);
        return ResponseEntity.ok(submissions);
    }

    @GetMapping("/check/{assignmentId}/{studentId}")
    public ResponseEntity<Map<String, Boolean>> checkSubmissionStatus(
            @PathVariable Long assignmentId,
            @PathVariable String studentId) {
        boolean hasSubmitted = submissionService.hasStudentSubmitted(assignmentId, studentId);
        return ResponseEntity.ok(Map.of("hasSubmitted", hasSubmitted));
    }

    @PostMapping("/upload")
    public ResponseEntity<?> submitAssignment(
            @RequestParam("assignmentId") Long assignmentId,
            @RequestParam("studentId") String studentId,
            @RequestParam("studentName") String studentName,
            @RequestParam("submissionType") String submissionType,
            @RequestParam(value = "file", required = false) MultipartFile file,
            @RequestParam(value = "link", required = false) String link) {
        
        try {
            // Check if assignment exists
            Assignment assignment = assignmentRepository.findById(assignmentId)
                    .orElseThrow(() -> new RuntimeException("Assignment not found"));

            // Check if due date has passed
            if (assignment.getDueDate() != null) {
                LocalDate dueDate = assignment.getDueDate();
                LocalDate today = LocalDate.now();
                
                if (today.isAfter(dueDate)) {
                    return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                            .body(Map.of("error", "Assignment submission deadline has passed"));
                }
            }

            // Check if student has already submitted
            if (submissionService.hasStudentSubmitted(assignmentId, studentId)) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                        .body(Map.of("error", "You have already submitted this assignment"));
            }

            Submission submission = new Submission();
            submission.setAssignment(assignment);
            submission.setStudentId(studentId);
            submission.setStudentName(studentName);
            submission.setSubmissionType(submissionType);

            if ("file".equals(submissionType) && file != null && !file.isEmpty()) {
                // Upload file to S3
                var document = s3Service.uploadFile(
                    file, 
                    null, 
                    null, 
                    studentId, 
                    assignment.getCourseCode(), 
                    false, 
                    false, 
                    false, 
                    false, 
                    false
                );
                
                submission.setFilePath(document.getUrl());
                submission.setFileName(file.getOriginalFilename());
                submission.setFileType(file.getContentType());
            } else if ("link".equals(submissionType) && link != null && !link.isEmpty()) {
                submission.setSubmissionLink(link);
            } else {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                        .body(Map.of("error", "Invalid submission: provide either a file or a link"));
            }

            Submission savedSubmission = submissionService.createSubmission(submission);
            return ResponseEntity.ok(savedSubmission);
            
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to submit assignment: " + e.getMessage()));
        }
    }

    @PatchMapping("/{id}")
    public ResponseEntity<Submission> partiallyUpdateSubmission(
            @PathVariable Long id,
            @RequestBody Submission submission) {
        try {
            Submission existingSubmission = submissionService.getSubmissionById(id)
                    .orElseThrow(() -> new RuntimeException("Submission not found with id " + id));
            
            if (submission.getStudentId() != null) {
                existingSubmission.setStudentId(submission.getStudentId());
            }
            if (submission.getAssignment() != null) {
                existingSubmission.setAssignment(submission.getAssignment());
            }
            if (submission.getStatus() != null) {
                existingSubmission.setStatus(submission.getStatus());
            }
            
            Submission updatedSubmission = submissionService.createSubmission(existingSubmission);
            return ResponseEntity.ok(updatedSubmission);
        } catch (Exception e) {
            return ResponseEntity.status(500).build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSubmission(@PathVariable Long id) {
        submissionService.deleteSubmission(id);
        return ResponseEntity.noContent().build();
    }
}
