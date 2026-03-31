package supadev.example.MBSTU_StudySync.service;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;
import supadev.example.MBSTU_StudySync.model.Assignment;
import supadev.example.MBSTU_StudySync.model.AssignmentUpload;
import supadev.example.MBSTU_StudySync.repo.AssignmentRepository;
import supadev.example.MBSTU_StudySync.repo.AssignmentUploadRepository;

@Service
public class AssignmentUploadService {

	private final S3Client s3Client;
	private final AssignmentUploadRepository repository;
	private final AssignmentRepository assignmentRepository;

	@Value("${cloud.aws.s3.bucket}")
	private String bucketName;

	public AssignmentUploadService(S3Client s3Client, AssignmentUploadRepository repository, 
	                               AssignmentRepository assignmentRepository) {
		this.s3Client = s3Client;
		this.repository = repository;
		this.assignmentRepository = assignmentRepository;
	}

	/**
	 * Upload assignment submission with tracking
	 */
	public AssignmentUpload uploadFile(MultipartFile file, Long assignmentId, String studentId) throws IOException {
		// Verify assignment exists
		Assignment assignment = assignmentRepository.findById(assignmentId)
				.orElseThrow(() -> new IllegalArgumentException("Assignment with id '" + assignmentId + "' not found."));

		String key = UUID.randomUUID() + "_" + file.getOriginalFilename();

		PutObjectRequest putObjectRequest = PutObjectRequest.builder()
				.bucket(bucketName)
				.key(key)
				.build();

		s3Client.putObject(putObjectRequest, RequestBody.fromInputStream(file.getInputStream(), file.getSize()));

		String url = "https://" + bucketName + ".s3.amazonaws.com/" + key;

		// Check if submission is late
		LocalDateTime now = LocalDateTime.now();
		boolean isLate = assignment.getDueDate() != null && 
		                 now.toLocalDate().isAfter(assignment.getDueDate());

		AssignmentUpload upload = new AssignmentUpload();
		upload.setAssignmentId(assignmentId);
		upload.setStudentId(studentId);
		upload.setFilename(file.getOriginalFilename());
		upload.setUrl(url);
		upload.setSize(file.getSize());
		upload.setSubmittedAt(now);
		upload.setStatus("SUBMITTED");
		upload.setIsLate(isLate);

		return repository.save(upload);
	}

	/**
	 * Get all submissions for a specific assignment
	 */
	public List<AssignmentUpload> getSubmissionsByAssignment(Long assignmentId) {
		return repository.findByAssignmentId(assignmentId);
	}

	/**
	 * Get all submissions by a specific student
	 */
	public List<AssignmentUpload> getSubmissionsByStudent(String studentId) {
		return repository.findByStudentId(studentId);
	}

	/**
	 * Get specific student's submission for an assignment
	 */
	public List<AssignmentUpload> getStudentSubmissionForAssignment(Long assignmentId, String studentId) {
		return repository.findByAssignmentIdAndStudentId(assignmentId, studentId);
	}

	/**
	 * Grade a submission
	 */
	public AssignmentUpload gradeSubmission(Long submissionId, Double grade, String feedback) {
		AssignmentUpload submission = repository.findById(submissionId)
				.orElseThrow(() -> new IllegalArgumentException("Submission with id '" + submissionId + "' not found."));
		
		submission.setGrade(grade);
		submission.setFeedback(feedback);
		submission.setStatus("GRADED");
		
		return repository.save(submission);
	}

	public Optional<AssignmentUpload> getById(Long id) {
		return repository.findById(id);
	}

	public AssignmentUpload updateFile(Long id, MultipartFile file) {
		AssignmentUpload existing = repository.findById(id)
				.orElseThrow(() -> new IllegalArgumentException("Assignment upload with id '" + id + "' not found."));

		String key = UUID.randomUUID() + "_" + file.getOriginalFilename();

		PutObjectRequest putObjectRequest = PutObjectRequest.builder()
				.bucket(bucketName)
				.key(key)
				.build();

		try {
			s3Client.putObject(putObjectRequest, RequestBody.fromInputStream(file.getInputStream(), file.getSize()));
		} catch (IOException e) {
			throw new RuntimeException("Failed to upload file to S3", e);
		}

		String url = "https://" + bucketName + ".s3.amazonaws.com/" + key;

		existing.setFilename(file.getOriginalFilename());
		existing.setUrl(url);
		existing.setSize(file.getSize());
		existing.setSubmittedAt(LocalDateTime.now());

		return repository.save(existing);
	}

	public void deleteById(Long id) {
		if (repository.existsById(id)) {
			repository.deleteById(id);
		} else {
			throw new IllegalArgumentException("Assignment upload with id '" + id + "' not found.");
		}
	}
}
