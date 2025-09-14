package com.eduverse.lms.controller;

import com.eduverse.lms.entity.*;
import com.eduverse.lms.service.AssessmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/assessments")
@CrossOrigin(origins = "*")
public class AssessmentController {

    @Autowired
    private AssessmentService assessmentService;

    @GetMapping
    public ResponseEntity<List<Assessment>> getAllAssessments(@RequestParam Long tenantId) {
        List<Assessment> assessments = assessmentService.getAssessmentsByTenant(tenantId);
        return ResponseEntity.ok(assessments);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Assessment> getAssessmentById(@PathVariable Long id) {
        Optional<Assessment> assessment = assessmentService.getAssessmentById(id);
        return assessment.map(ResponseEntity::ok)
                        .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/class/{classBatchId}")
    public ResponseEntity<List<Assessment>> getAssessmentsByClass(@PathVariable Long classBatchId) {
        List<Assessment> assessments = assessmentService.getAssessmentsByClass(classBatchId);
        return ResponseEntity.ok(assessments);
    }

    @GetMapping("/type/{assessmentType}")
    public ResponseEntity<List<Assessment>> getAssessmentsByType(@PathVariable AssessmentType assessmentType, 
                                                               @RequestParam Long tenantId) {
        List<Assessment> assessments = assessmentService.getAssessmentsByType(assessmentType, tenantId);
        return ResponseEntity.ok(assessments);
    }

    @GetMapping("/active")
    public ResponseEntity<List<Assessment>> getActiveAssessments(@RequestParam Long tenantId) {
        List<Assessment> assessments = assessmentService.getActiveAssessments(tenantId);
        return ResponseEntity.ok(assessments);
    }

    @GetMapping("/expired")
    public ResponseEntity<List<Assessment>> getExpiredAssessments(@RequestParam Long tenantId) {
        List<Assessment> assessments = assessmentService.getExpiredAssessments(tenantId);
        return ResponseEntity.ok(assessments);
    }

    @GetMapping("/search")
    public ResponseEntity<Page<Assessment>> searchAssessments(@RequestParam String term, 
                                                            @RequestParam Long tenantId,
                                                            @RequestParam(defaultValue = "0") int page,
                                                            @RequestParam(defaultValue = "20") int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<Assessment> assessments = assessmentService.searchAssessments(term, tenantId, pageable);
        return ResponseEntity.ok(assessments);
    }

    @PostMapping
    public ResponseEntity<Assessment> createAssessment(@RequestBody Assessment assessment) {
        Assessment createdAssessment = assessmentService.createAssessment(assessment);
        return ResponseEntity.ok(createdAssessment);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Assessment> updateAssessment(@PathVariable Long id, @RequestBody Assessment assessment) {
        Assessment updatedAssessment = assessmentService.updateAssessment(id, assessment);
        return ResponseEntity.ok(updatedAssessment);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAssessment(@PathVariable Long id) {
        assessmentService.deleteAssessment(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{assessmentId}/attempts")
    public ResponseEntity<AssessmentAttempt> startAttempt(@PathVariable Long assessmentId, @RequestParam Long userId) {
        // Implementation for starting assessment attempt
        return ResponseEntity.ok().build();
    }

    @PutMapping("/attempts/{attemptId}/submit")
    public ResponseEntity<AssessmentAttempt> submitAttempt(@PathVariable Long attemptId, @RequestBody List<UserResponse> responses) {
        // Implementation for submitting assessment attempt
        return ResponseEntity.ok().build();
    }

    @PostMapping("/attempts/{attemptId}/grade")
    public ResponseEntity<AssessmentAttempt> gradeAttempt(@PathVariable Long attemptId) {
        // Implementation for grading assessment attempt
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{assessmentId}/attempts")
    public ResponseEntity<List<AssessmentAttempt>> getAttemptsByAssessment(@PathVariable Long assessmentId) {
        // Implementation for getting attempts by assessment
        return ResponseEntity.ok().build();
    }

    @GetMapping("/attempts/user/{userId}")
    public ResponseEntity<List<AssessmentAttempt>> getAttemptsByUser(@PathVariable Long userId) {
        // Implementation for getting attempts by user
        return ResponseEntity.ok().build();
    }
}
