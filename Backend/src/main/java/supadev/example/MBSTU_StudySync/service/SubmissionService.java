package supadev.example.MBSTU_StudySync.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import supadev.example.MBSTU_StudySync.model.Submission;
import supadev.example.MBSTU_StudySync.repo.SubmissionRepository;

@Service
public class SubmissionService {
    private final SubmissionRepository submissionRepository;

    public SubmissionService(SubmissionRepository submissionRepository) {
        this.submissionRepository = submissionRepository;
    }

    public List<Submission> getAllSubmissions() {
        return submissionRepository.findAll();
    }

    public Optional<Submission> getSubmissionById(Long id) {
        return submissionRepository.findById(id);
    }

    public Submission createSubmission(Submission submission) {
        return submissionRepository.save(submission);
    }

    public void deleteSubmission(Long id) {
        submissionRepository.deleteById(id);
    }

    public List<Submission> getSubmissionsByAssignmentId(Long assignmentId) {
        return submissionRepository.findByAssignmentId(assignmentId);
    }

    public Optional<Submission> getSubmissionByAssignmentAndStudent(Long assignmentId, String studentId) {
        return submissionRepository.findByAssignmentIdAndStudentId(assignmentId, studentId);
    }

    public List<Submission> getSubmissionsByStudentId(String studentId) {
        return submissionRepository.findByStudentId(studentId);
    }

    public boolean hasStudentSubmitted(Long assignmentId, String studentId) {
        return submissionRepository.existsByAssignmentIdAndStudentId(assignmentId, studentId);
    }
}

