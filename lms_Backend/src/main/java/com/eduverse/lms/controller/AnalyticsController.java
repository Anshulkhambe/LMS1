package com.eduverse.lms.controller;

import com.eduverse.lms.entity.*;
import com.eduverse.lms.dto.SystemAnalyticsDTO;
import com.eduverse.lms.service.AnalyticsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/analytics")
@CrossOrigin(origins = "*")
public class AnalyticsController {

    @Autowired
    private AnalyticsService analyticsService;

    @GetMapping("/cohort/{classId}")
    public ResponseEntity<CohortAnalytics> getCohortAnalytics(@PathVariable Long classId) {
        CohortAnalytics analytics = analyticsService.calculateCohortAnalytics(classId);
        return ResponseEntity.ok(analytics);
    }

    @GetMapping("/instructor/{instructorId}/class/{classId}")
    public ResponseEntity<InstructorDashboardMetrics> getInstructorMetrics(
            @PathVariable Long instructorId, @PathVariable Long classId) {
        InstructorDashboardMetrics metrics = analyticsService.calculateInstructorMetrics(instructorId, classId);
        return ResponseEntity.ok(metrics);
    }

    @GetMapping("/at-risk/{tenantId}")
    public ResponseEntity<List<StudentProgressTracker>> getAtRiskStudents(@PathVariable Long tenantId) {
        List<StudentProgressTracker> atRiskStudents = analyticsService.getAtRiskStudents(tenantId);
        return ResponseEntity.ok(atRiskStudents);
    }

    @GetMapping("/critical-risk/{tenantId}")
    public ResponseEntity<List<StudentProgressTracker>> getCriticalRiskStudents(@PathVariable Long tenantId) {
        List<StudentProgressTracker> criticalStudents = analyticsService.getCriticalRiskStudents(tenantId);
        return ResponseEntity.ok(criticalStudents);
    }

    @GetMapping("/top-performers/{tenantId}")
    public ResponseEntity<List<StudentProgressTracker>> getTopPerformers(
            @PathVariable Long tenantId, @RequestParam(defaultValue = "10") int limit) {
        List<StudentProgressTracker> topPerformers = analyticsService.getTopPerformers(tenantId, limit);
        return ResponseEntity.ok(topPerformers);
    }

    @GetMapping("/activity-summary/{tenantId}")
    public ResponseEntity<Map<ActivityType, Long>> getActivitySummary(
            @PathVariable Long tenantId, @RequestParam(defaultValue = "30") int days) {
        Map<ActivityType, Long> summary = analyticsService.getActivitySummary(tenantId, days);
        return ResponseEntity.ok(summary);
    }

    @GetMapping("/engagement-trend/{tenantId}")
    public ResponseEntity<Double> getEngagementTrend(
            @PathVariable Long tenantId, @RequestParam(defaultValue = "30") int days) {
        Double trend = analyticsService.getTenantEngagementTrend(tenantId, days);
        return ResponseEntity.ok(trend);
    }

    @PostMapping("/recalculate/cohort/{classId}")
    public ResponseEntity<CohortAnalytics> recalculateCohortAnalytics(@PathVariable Long classId) {
        CohortAnalytics analytics = analyticsService.calculateCohortAnalytics(classId);
        return ResponseEntity.ok(analytics);
    }

    @PostMapping("/recalculate/instructor/{instructorId}/class/{classId}")
    public ResponseEntity<InstructorDashboardMetrics> recalculateInstructorMetrics(
            @PathVariable Long instructorId, @PathVariable Long classId) {
        InstructorDashboardMetrics metrics = analyticsService.calculateInstructorMetrics(instructorId, classId);
        return ResponseEntity.ok(metrics);
    }

    @GetMapping("/system")
    public ResponseEntity<SystemAnalyticsDTO> getSystemAnalytics() {
        SystemAnalyticsDTO analytics = analyticsService.getSystemAnalytics();
        return ResponseEntity.ok(analytics);
    }
}
