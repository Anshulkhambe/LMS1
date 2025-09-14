package com.eduverse.lms.controller;

import com.eduverse.lms.entity.*;
import com.eduverse.lms.service.CustomReportService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = "*")
public class CustomReportController {

    @Autowired
    private CustomReportService reportService;

    @GetMapping("/user/{userId}/tenant/{tenantId}")
    public ResponseEntity<List<CustomReport>> getUserReports(
            @PathVariable Long userId, @PathVariable Long tenantId) {
        List<CustomReport> reports = reportService.getUserReports(userId, tenantId);
        return ResponseEntity.ok(reports);
    }

    @PostMapping("/create")
    public ResponseEntity<CustomReport> createReport(
            @RequestParam String reportName,
            @RequestParam String description,
            @RequestParam Long userId,
            @RequestParam Long tenantId,
            @RequestParam ReportType reportType) {
        CustomReport report = reportService.createReport(reportName, description, userId, tenantId, reportType);
        return ResponseEntity.ok(report);
    }

    @PostMapping("/execute/{reportId}/user/{userId}")
    public ResponseEntity<ReportExecution> executeReport(
            @PathVariable Long reportId, @PathVariable Long userId) {
        ReportExecution execution = reportService.executeReport(reportId, userId);
        return ResponseEntity.ok(execution);
    }

    @PostMapping("/schedule/{reportId}")
    public ResponseEntity<String> scheduleReport(
            @PathVariable Long reportId,
            @RequestParam ScheduleFrequency frequency,
            @RequestParam String scheduleTime) {
        reportService.scheduleReport(reportId, frequency, scheduleTime);
        return ResponseEntity.ok("Report scheduled successfully");
    }

    @GetMapping("/scheduled")
    public ResponseEntity<List<CustomReport>> getScheduledReports() {
        List<CustomReport> reports = reportService.getScheduledReports();
        return ResponseEntity.ok(reports);
    }

    @GetMapping("/executions/{reportId}")
    public ResponseEntity<List<ReportExecution>> getExecutionHistory(@PathVariable Long reportId) {
        List<ReportExecution> executions = reportService.getReportExecutionHistory(reportId);
        return ResponseEntity.ok(executions);
    }

    @DeleteMapping("/{reportId}")
    public ResponseEntity<String> deleteReport(@PathVariable Long reportId) {
        reportService.deleteReport(reportId);
        return ResponseEntity.ok("Report deleted successfully");
    }
}
