package com.eduverse.lms.service;

import com.eduverse.lms.entity.*;
import com.eduverse.lms.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.HashMap;

@Service
@Transactional
public class CustomReportService {

    @Autowired
    private CustomReportRepository reportRepository;
    
    @Autowired
    private ReportExecutionRepository executionRepository;
    
    @Autowired
    private StudentProgressTrackerRepository progressRepository;
    
    @Autowired
    private StudentActivityLogRepository activityLogRepository;

    public CustomReport createReport(String reportName, String description, Long userId, Long tenantId, ReportType reportType) {
        CustomReport report = new CustomReport();
        report.setReportName(reportName);
        report.setDescription(description);
        report.setReportType(reportType);
        // Set createdBy and tenant - would need actual entities
        
        return reportRepository.save(report);
    }

    public List<CustomReport> getUserReports(Long userId, Long tenantId) {
        return reportRepository.findAccessibleReports(tenantId, userId);
    }

    public ReportExecution executeReport(Long reportId, Long userId) {
        CustomReport report = reportRepository.findById(reportId)
                .orElseThrow(() -> new RuntimeException("Report not found"));

        ReportExecution execution = new ReportExecution(report, null); // Would need User entity
        execution.setExecutionStatus(ExecutionStatus.RUNNING);
        execution.setExecutionStart(LocalDateTime.now());
        
        execution = executionRepository.save(execution);

        try {
            // Execute report based on type
            Map<String, Object> reportData = generateReportData(report);
            
            // Simulate file generation
            String filePath = generateReportFile(reportData, execution.getId(), report.getReportType());
            
            execution.setExecutionStatus(ExecutionStatus.COMPLETED);
            execution.setExecutionEnd(LocalDateTime.now());
            execution.setFilePath(filePath);
            execution.setRowsGenerated(reportData.size());
            
            // Update report last executed time
            report.setLastExecuted(LocalDateTime.now());
            reportRepository.save(report);
            
        } catch (Exception e) {
            execution.setExecutionStatus(ExecutionStatus.FAILED);
            execution.setErrorMessage(e.getMessage());
            execution.setExecutionEnd(LocalDateTime.now());
        }

        return executionRepository.save(execution);
    }

    private Map<String, Object> generateReportData(CustomReport report) {
        Map<String, Object> data = new HashMap<>();
        
        switch (report.getReportType()) {
            case STUDENT_PROGRESS:
                data.put("students", progressRepository.findByTenantId(report.getTenant().getId()));
                break;
            case CLASS_PERFORMANCE:
                // Would implement class-specific queries
                break;
            case ATTENDANCE_SUMMARY:
                List<StudentProgressTracker> students = progressRepository.findByTenantId(report.getTenant().getId());
                data.put("attendance_data", students.stream()
                        .filter(s -> s.getAttendancePercentage() != null)
                        .toList());
                break;
            case AT_RISK_STUDENTS:
                data.put("at_risk", progressRepository.findByTenantIdAndRiskLevel(report.getTenant().getId(), RiskLevel.HIGH));
                data.put("critical_risk", progressRepository.findByTenantIdAndRiskLevel(report.getTenant().getId(), RiskLevel.CRITICAL));
                break;
            case ENGAGEMENT_METRICS:
                LocalDateTime weekAgo = LocalDateTime.now().minusWeeks(1);
                data.put("activities", activityLogRepository.findByTenantIdAndActivityTimeBetween(
                        report.getTenant().getId(), weekAgo, LocalDateTime.now()));
                break;
            default:
                data.put("message", "Report type not implemented yet");
        }
        
        return data;
    }

    private String generateReportFile(Map<String, Object> data, Long executionId, ReportType reportType) {
        // Simulate file generation - in real implementation would generate CSV/Excel/PDF
        String fileName = String.format("report_%s_%d.csv", reportType.name().toLowerCase(), executionId);
        String filePath = "/reports/" + fileName;
        
        // Here you would implement actual file generation logic
        // For now, just return the simulated path
        return filePath;
    }

    public void scheduleReport(Long reportId, ScheduleFrequency frequency, String scheduleTime) {
        CustomReport report = reportRepository.findById(reportId)
                .orElseThrow(() -> new RuntimeException("Report not found"));

        report.setScheduleFrequency(frequency);
        report.setScheduleTime(scheduleTime);
        
        // Calculate next execution time based on frequency
        LocalDateTime nextExecution = calculateNextExecution(frequency, scheduleTime);
        report.setNextExecution(nextExecution);
        
        reportRepository.save(report);
    }

    private LocalDateTime calculateNextExecution(ScheduleFrequency frequency, String scheduleTime) {
        LocalDateTime now = LocalDateTime.now();
        
        return switch (frequency) {
            case DAILY -> now.plusDays(1);
            case WEEKLY -> now.plusWeeks(1);
            case MONTHLY -> now.plusMonths(1);
            case QUARTERLY -> now.plusMonths(3);
            case ANNUALLY -> now.plusYears(1);
            default -> null;
        };
    }

    public List<CustomReport> getScheduledReports() {
        return reportRepository.findReportsReadyForExecution(LocalDateTime.now());
    }

    public void deleteReport(Long reportId) {
        CustomReport report = reportRepository.findById(reportId)
                .orElseThrow(() -> new RuntimeException("Report not found"));
        
        report.setIsActive(false);
        reportRepository.save(report);
    }

    public List<ReportExecution> getReportExecutionHistory(Long reportId) {
        return executionRepository.findByReportIdOrderByCreatedAtDesc(reportId);
    }
}
