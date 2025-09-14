package com.eduverse.lms.controller;

import com.eduverse.lms.entity.*;
import com.eduverse.lms.service.StudentProgressService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/student-progress")
@CrossOrigin(origins = "*")
public class StudentProgressController {

    @Autowired
    private StudentProgressService progressService;

    @GetMapping("/student/{studentId}/class/{classId}")
    public ResponseEntity<StudentProgressTracker> getStudentProgress(
            @PathVariable Long studentId, @PathVariable Long classId) {
        StudentProgressTracker progress = progressService.getOrCreateStudentProgress(studentId, classId);
        return ResponseEntity.ok(progress);
    }

    @GetMapping("/class/{classId}")
    public ResponseEntity<List<StudentProgressTracker>> getClassProgress(@PathVariable Long classId) {
        List<StudentProgressTracker> progress = progressService.getClassProgress(classId);
        return ResponseEntity.ok(progress);
    }

    @GetMapping("/at-risk/{tenantId}")
    public ResponseEntity<List<StudentProgressTracker>> getAtRiskStudents(@PathVariable Long tenantId) {
        try {
            List<StudentProgressTracker> atRiskStudents = progressService.getAtRiskStudents(tenantId);
            return ResponseEntity.ok(atRiskStudents);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @GetMapping("/critical-risk/{tenantId}")
    public ResponseEntity<List<StudentProgressTracker>> getCriticalRiskStudents(@PathVariable Long tenantId) {
        try {
            List<StudentProgressTracker> criticalStudents = progressService.getCriticalRiskStudents(tenantId);
            return ResponseEntity.ok(criticalStudents);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @GetMapping("/top-performers/{tenantId}")
    public ResponseEntity<List<StudentProgressTracker>> getTopPerformers(
            @PathVariable Long tenantId, @RequestParam(defaultValue = "10") int limit) {
        try {
            List<StudentProgressTracker> topPerformers = progressService.getStudentsByRiskLevel(tenantId, RiskLevel.LOW);
            return ResponseEntity.ok(topPerformers.stream().limit(limit).toList());
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @PostMapping("/update-grade")
    public ResponseEntity<String> updateStudentGrade(
            @RequestParam Long studentId, 
            @RequestParam Long classId, 
            @RequestParam Double grade) {
        try {
            progressService.updateStudentGrade(studentId, classId, grade);
            return ResponseEntity.ok("Grade updated successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PostMapping("/update-attendance")
    public ResponseEntity<String> updateAttendance(
            @RequestParam Long studentId, 
            @RequestParam Long classId, 
            @RequestParam Double attendancePercentage) {
        try {
            progressService.updateAttendance(studentId, classId, attendancePercentage);
            return ResponseEntity.ok("Attendance updated successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PostMapping("/log-activity")
    public ResponseEntity<String> logActivity(
            @RequestParam Long studentId,
            @RequestParam Long classId,
            @RequestParam ActivityType activityType,
            @RequestParam(required = false) String details,
            @RequestParam(required = false) Integer timeSpent) {
        try {
            progressService.logStudentActivity(studentId, classId, activityType, details, timeSpent);
            return ResponseEntity.ok("Activity logged successfully");
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PostMapping("/update-engagement/{studentId}/class/{classId}")
    public ResponseEntity<String> updateEngagementScore(
            @PathVariable Long studentId, @PathVariable Long classId) {
        try {
            progressService.updateEngagementScore(studentId, classId);
            return ResponseEntity.ok("Engagement score updated");
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/activity-history/{studentId}")
    public ResponseEntity<List<StudentActivityLog>> getActivityHistory(
            @PathVariable Long studentId, @RequestParam(defaultValue = "30") int days) {
        try {
            List<StudentActivityLog> activities = progressService.getStudentActivityHistory(studentId, days);
            return ResponseEntity.ok(activities);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
}
