package com.eduverse.lms.controller;

import com.eduverse.lms.entity.*;
import com.eduverse.lms.service.OfflineAssignmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/offline-assignments")
@CrossOrigin(origins = "*")
public class OfflineAssignmentController {

    @Autowired
    private OfflineAssignmentService offlineAssignmentService;

    @GetMapping
    public ResponseEntity<List<OfflineAssignment>> getAllAssignments(@RequestParam Long tenantId) {
        List<OfflineAssignment> assignments = offlineAssignmentService.getAssignmentsByTenant(tenantId);
        return ResponseEntity.ok(assignments);
    }

    @GetMapping("/{id}")
    public ResponseEntity<OfflineAssignment> getAssignmentById(@PathVariable Long id) {
        Optional<OfflineAssignment> assignment = offlineAssignmentService.getAssignmentById(id);
        return assignment.map(ResponseEntity::ok)
                        .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/class/{classBatchId}")
    public ResponseEntity<List<OfflineAssignment>> getAssignmentsByClass(@PathVariable Long classBatchId) {
        List<OfflineAssignment> assignments = offlineAssignmentService.getAssignmentsByClass(classBatchId);
        return ResponseEntity.ok(assignments);
    }

    @GetMapping("/type/{assignmentType}")
    public ResponseEntity<List<OfflineAssignment>> getAssignmentsByType(@PathVariable OfflineAssignmentType assignmentType, 
                                                                       @RequestParam Long tenantId) {
        List<OfflineAssignment> assignments = offlineAssignmentService.getAssignmentsByType(assignmentType, tenantId);
        return ResponseEntity.ok(assignments);
    }

    @GetMapping("/upcoming")
    public ResponseEntity<List<OfflineAssignment>> getUpcomingAssignments(@RequestParam Long tenantId) {
        List<OfflineAssignment> assignments = offlineAssignmentService.getUpcomingAssignments(tenantId);
        return ResponseEntity.ok(assignments);
    }

    @GetMapping("/overdue")
    public ResponseEntity<List<OfflineAssignment>> getOverdueAssignments(@RequestParam Long tenantId) {
        List<OfflineAssignment> assignments = offlineAssignmentService.getOverdueAssignments(tenantId);
        return ResponseEntity.ok(assignments);
    }

    @GetMapping("/search")
    public ResponseEntity<Page<OfflineAssignment>> searchAssignments(@RequestParam String term, 
                                                                   @RequestParam Long tenantId,
                                                                   @RequestParam(defaultValue = "0") int page,
                                                                   @RequestParam(defaultValue = "20") int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<OfflineAssignment> assignments = offlineAssignmentService.searchAssignments(term, tenantId, pageable);
        return ResponseEntity.ok(assignments);
    }

    @GetMapping("/creator/{creatorId}")
    public ResponseEntity<List<OfflineAssignment>> getAssignmentsByCreator(@PathVariable Long creatorId) {
        List<OfflineAssignment> assignments = offlineAssignmentService.getAssignmentsByCreator(creatorId);
        return ResponseEntity.ok(assignments);
    }

    @PostMapping
    public ResponseEntity<OfflineAssignment> createAssignment(@RequestBody OfflineAssignment assignment) {
        OfflineAssignment createdAssignment = offlineAssignmentService.createAssignment(assignment);
        return ResponseEntity.ok(createdAssignment);
    }

    @PutMapping("/{id}")
    public ResponseEntity<OfflineAssignment> updateAssignment(@PathVariable Long id, @RequestBody OfflineAssignment assignment) {
        OfflineAssignment updatedAssignment = offlineAssignmentService.updateAssignment(id, assignment);
        return ResponseEntity.ok(updatedAssignment);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAssignment(@PathVariable Long id) {
        offlineAssignmentService.deleteAssignment(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{id}/submit")
    public ResponseEntity<OfflineSubmission> submitAssignment(@PathVariable Long id,
                                                            @RequestParam Long studentId,
                                                            @RequestParam String submissionNotes,
                                                            @RequestParam(required = false) String filePath,
                                                            @RequestParam(required = false) String fileName) {
        Optional<OfflineAssignment> assignment = offlineAssignmentService.getAssignmentById(id);
        if (assignment.isPresent()) {
            // This would need User service to get student
            User student = new User(); // Mock - replace with actual user service
            student.setId(studentId);
            
            OfflineSubmission submission = offlineAssignmentService.submitAssignment(
                assignment.get(), student, submissionNotes, filePath, fileName);
            return ResponseEntity.ok(submission);
        }
        return ResponseEntity.notFound().build();
    }

    @PostMapping("/submissions/{submissionId}/grade")
    public ResponseEntity<OfflineSubmission> gradeSubmission(@PathVariable Long submissionId,
                                                           @RequestParam Integer scorePoints,
                                                           @RequestParam String feedback,
                                                           @RequestParam Long gradedById) {
        // This would need User service to get grader
        User gradedBy = new User(); // Mock - replace with actual user service
        gradedBy.setId(gradedById);
        
        OfflineSubmission gradedSubmission = offlineAssignmentService.gradeSubmission(
            submissionId, scorePoints, feedback, gradedBy);
        return ResponseEntity.ok(gradedSubmission);
    }

    @GetMapping("/pending-grading")
    public ResponseEntity<Long> getPendingGradingCount(@RequestParam Long tenantId) {
        long count = offlineAssignmentService.getPendingGradingCount(tenantId);
        return ResponseEntity.ok(count);
    }
}
