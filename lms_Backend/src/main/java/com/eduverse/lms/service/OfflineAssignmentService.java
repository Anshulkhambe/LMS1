package com.eduverse.lms.service;

import com.eduverse.lms.entity.*;
import com.eduverse.lms.repository.OfflineAssignmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class OfflineAssignmentService {

    @Autowired
    private OfflineAssignmentRepository offlineAssignmentRepository;

    @Autowired
    private GamificationService gamificationService;

    // Create offline assignment
    public OfflineAssignment createAssignment(OfflineAssignment assignment) {
        return offlineAssignmentRepository.save(assignment);
    }

    // Get all assignments for tenant
    public List<OfflineAssignment> getAssignmentsByTenant(Long tenantId) {
        return offlineAssignmentRepository.findByTenantIdAndIsActiveTrue(tenantId);
    }

    // Get assignments by class
    public List<OfflineAssignment> getAssignmentsByClass(Long classBatchId) {
        return offlineAssignmentRepository.findByClassBatchIdAndIsActiveTrue(classBatchId);
    }

    // Get assignments by type
    public List<OfflineAssignment> getAssignmentsByType(OfflineAssignmentType assignmentType, Long tenantId) {
        return offlineAssignmentRepository.findByAssignmentTypeAndTenantIdAndIsActiveTrue(assignmentType, tenantId);
    }

    // Search assignments
    public Page<OfflineAssignment> searchAssignments(String searchTerm, Long tenantId, Pageable pageable) {
        return offlineAssignmentRepository.searchAssignments(searchTerm, tenantId, pageable);
    }

    // Get upcoming assignments
    public List<OfflineAssignment> getUpcomingAssignments(Long tenantId) {
        return offlineAssignmentRepository.findUpcomingAssignments(tenantId, LocalDateTime.now());
    }

    // Get overdue assignments
    public List<OfflineAssignment> getOverdueAssignments(Long tenantId) {
        return offlineAssignmentRepository.findOverdueAssignments(tenantId, LocalDateTime.now());
    }

    // Get assignment by ID
    public Optional<OfflineAssignment> getAssignmentById(Long id) {
        return offlineAssignmentRepository.findById(id);
    }

    // Update assignment
    public OfflineAssignment updateAssignment(Long id, OfflineAssignment updatedAssignment) {
        Optional<OfflineAssignment> existingAssignment = offlineAssignmentRepository.findById(id);
        if (existingAssignment.isPresent()) {
            OfflineAssignment assignment = existingAssignment.get();
            assignment.setTitle(updatedAssignment.getTitle());
            assignment.setDescription(updatedAssignment.getDescription());
            assignment.setInstructions(updatedAssignment.getInstructions());
            assignment.setAssignmentType(updatedAssignment.getAssignmentType());
            assignment.setMaxPoints(updatedAssignment.getMaxPoints());
            assignment.setDueDate(updatedAssignment.getDueDate());
            assignment.setSubmissionFormat(updatedAssignment.getSubmissionFormat());
            return offlineAssignmentRepository.save(assignment);
        }
        throw new RuntimeException("Assignment not found with id: " + id);
    }

    // Delete assignment (soft delete)
    public void deleteAssignment(Long id) {
        Optional<OfflineAssignment> assignment = offlineAssignmentRepository.findById(id);
        if (assignment.isPresent()) {
            OfflineAssignment a = assignment.get();
            a.setIsActive(false);
            offlineAssignmentRepository.save(a);
        } else {
            throw new RuntimeException("Assignment not found with id: " + id);
        }
    }

    // Grade offline submission
    public OfflineSubmission gradeSubmission(Long submissionId, Integer scorePoints, String feedback, User gradedBy) {
        // This would typically fetch the submission from a repository
        // For now, creating a mock implementation
        OfflineSubmission submission = new OfflineSubmission();
        submission.setId(submissionId);
        submission.setScorePoints(scorePoints);
        submission.setFeedback(feedback);
        submission.setGradedBy(gradedBy);
        submission.setGradedAt(LocalDateTime.now());
        submission.setStatus(SubmissionStatus.GRADED);

        // Calculate percentage if assignment has max points
        if (submission.getAssignment() != null && submission.getAssignment().getMaxPoints() != null) {
            double percentage = (double) scorePoints / submission.getAssignment().getMaxPoints() * 100;
            submission.setScorePercentage(percentage);
        }

        // Award points for gamification
        if (scorePoints > 0) {
            gamificationService.addPoints(submission.getStudent().getId(), scorePoints, 
                "Offline Assignment: " + submission.getAssignment().getTitle());
        }

        return submission;
    }

    // Submit assignment for grading
    public OfflineSubmission submitAssignment(OfflineAssignment assignment, User student, String submissionNotes, 
                                            String filePath, String fileName) {
        OfflineSubmission submission = new OfflineSubmission(assignment, student, submissionNotes);
        submission.setFilePath(filePath);
        submission.setFileName(fileName);
        submission.setStatus(SubmissionStatus.SUBMITTED);
        
        return submission;
    }

    // Get assignments by creator
    public List<OfflineAssignment> getAssignmentsByCreator(Long creatorId) {
        return offlineAssignmentRepository.findByCreatorIdAndIsActiveTrue(creatorId);
    }

    // Get pending grading count
    public long getPendingGradingCount(Long tenantId) {
        return getAssignmentsByTenant(tenantId).stream()
            .flatMap(assignment -> assignment.getSubmissions().stream())
            .filter(submission -> submission.getStatus() == SubmissionStatus.SUBMITTED)
            .count();
    }
}
