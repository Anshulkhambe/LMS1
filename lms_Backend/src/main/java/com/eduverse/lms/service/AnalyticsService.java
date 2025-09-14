package com.eduverse.lms.service;

import com.eduverse.lms.dto.SystemAnalyticsDTO;
import com.eduverse.lms.entity.*;
import com.eduverse.lms.repository.*;
import com.eduverse.lms.repository.UserRepository;
import com.eduverse.lms.repository.ClassBatchRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@Transactional
public class AnalyticsService {

    @Autowired
    private CohortAnalyticsRepository cohortAnalyticsRepository;
    
    @Autowired
    private InstructorDashboardMetricsRepository instructorMetricsRepository;
    
    @Autowired
    private StudentProgressTrackerRepository progressRepository;
    
    @Autowired
    private StudentActivityLogRepository activityLogRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private AssessmentRepository assessmentRepository;
   
    @Autowired
    private ClassBatchRepository classBatchRepository;

    public CohortAnalytics calculateCohortAnalytics(Long classId) {
        List<StudentProgressTracker> students = progressRepository.findByClassBatchId(classId);
        
        if (students.isEmpty()) {
            return null;
        }

        CohortAnalytics analytics = cohortAnalyticsRepository.findByClassBatchId(classId)
                .orElse(new CohortAnalytics());

        // Set basic entity relationships
        if (analytics.getId() == null) {
            ClassBatch classBatch = classBatchRepository.findById(classId)
                    .orElseThrow(() -> new RuntimeException("Class not found"));
            analytics.setClassBatch(classBatch);
            Tenant tenant = new Tenant();
            tenant.setId(classBatch.getTenantId());
            analytics.setTenant(tenant);
            analytics.setAnalysisDate(LocalDateTime.now());
        }

        // Basic metrics
        analytics.setTotalStudents(students.size());
        analytics.setActiveStudents((int) students.stream()
                .filter(s -> s.getLastActivityDate() != null && 
                           s.getLastActivityDate().isAfter(LocalDateTime.now().minusWeeks(1)))
                .count());

        // Grade statistics
        List<Double> grades = students.stream()
                .map(StudentProgressTracker::getOverallGradePercentage)
                .filter(grade -> grade != null)
                .sorted()
                .collect(Collectors.toList());

        if (!grades.isEmpty()) {
            analytics.setAverageGradePercentage(grades.stream().mapToDouble(Double::doubleValue).average().orElse(0.0));
            analytics.setMedianGradePercentage(grades.get(grades.size() / 2));
            analytics.setHighestGradePercentage(grades.get(grades.size() - 1));
            analytics.setLowestGradePercentage(grades.get(0));
        }

        // Attendance metrics
        Double avgAttendance = students.stream()
                .map(StudentProgressTracker::getAttendancePercentage)
                .filter(att -> att != null)
                .mapToDouble(Double::doubleValue)
                .average()
                .orElse(0.0);
        analytics.setAverageAttendancePercentage(avgAttendance);

        // Risk analysis
        Map<RiskLevel, Long> riskCounts = students.stream()
                .filter(s -> s.getRiskLevel() != null)
                .collect(Collectors.groupingBy(StudentProgressTracker::getRiskLevel, Collectors.counting()));

        analytics.setAtRiskStudentsCount(
                riskCounts.getOrDefault(RiskLevel.HIGH, 0L).intValue() + 
                riskCounts.getOrDefault(RiskLevel.CRITICAL, 0L).intValue()
        );
        analytics.setTopPerformersCount(riskCounts.getOrDefault(RiskLevel.LOW, 0L).intValue());

        // Engagement metrics
        Double avgEngagement = students.stream()
                .map(StudentProgressTracker::getEngagementScore)
                .filter(eng -> eng != null)
                .mapToDouble(Double::doubleValue)
                .average()
                .orElse(0.0);
        analytics.setEngagementScore(avgEngagement);

        // Completion rates
        Double completionRate = students.stream()
                .map(StudentProgressTracker::getCompletionPercentage)
                .filter(comp -> comp != null)
                .mapToDouble(Double::doubleValue)
                .average()
                .orElse(0.0);
        analytics.setCompletionRate(completionRate);

        return cohortAnalyticsRepository.save(analytics);
    }

    public InstructorDashboardMetrics calculateInstructorMetrics(Long instructorId, Long classId) {
        InstructorDashboardMetrics metrics = instructorMetricsRepository
                .findByInstructorIdAndClassBatchId(instructorId, classId)
                .orElse(new InstructorDashboardMetrics());

        // Set basic entity relationships if new metrics
        if (metrics.getId() == null) {
            User instructor = userRepository.findById(instructorId)
                    .orElseThrow(() -> new RuntimeException("Instructor not found"));
            ClassBatch classBatch = classBatchRepository.findById(classId)
                    .orElseThrow(() -> new RuntimeException("Class not found"));
            
            metrics.setInstructor(instructor);
            metrics.setClassBatch(classBatch);
            metrics.setTenant(instructor.getTenant());
            metrics.setLastUpdated(LocalDateTime.now());
        }

        List<StudentProgressTracker> students = progressRepository.findByClassBatchId(classId);

        // Basic counts
        metrics.setTotalStudents(students.size());
        metrics.setActiveStudents((int) students.stream()
                .filter(s -> s.getLastActivityDate() != null && 
                           s.getLastActivityDate().isAfter(LocalDateTime.now().minusWeeks(1)))
                .count());

        // Performance metrics
        Double avgGrade = students.stream()
                .map(StudentProgressTracker::getOverallGradePercentage)
                .filter(grade -> grade != null)
                .mapToDouble(Double::doubleValue)
                .average()
                .orElse(0.0);
        metrics.setAverageGradePercentage(avgGrade);

        Double avgCompletion = students.stream()
                .map(StudentProgressTracker::getCompletionPercentage)
                .filter(comp -> comp != null)
                .mapToDouble(Double::doubleValue)
                .average()
                .orElse(0.0);
        metrics.setAverageCompletionRate(avgCompletion);

        // Risk analysis
        int atRiskCount = (int) students.stream()
                .filter(s -> s.getRiskLevel() == RiskLevel.HIGH || s.getRiskLevel() == RiskLevel.CRITICAL)
                .count();
        metrics.setAtRiskStudentsCount(atRiskCount);

        int topPerformers = (int) students.stream()
                .filter(s -> s.getOverallGradePercentage() != null && s.getOverallGradePercentage() >= 90)
                .count();
        metrics.setTopPerformerCount(topPerformers);

        // Engagement
        Double avgEngagement = students.stream()
                .map(StudentProgressTracker::getEngagementScore)
                .filter(eng -> eng != null)
                .mapToDouble(Double::doubleValue)
                .average()
                .orElse(0.0);
        metrics.setAverageEngagementScore(avgEngagement);

        return instructorMetricsRepository.save(metrics);
    }

    public List<StudentProgressTracker> getAtRiskStudents(Long tenantId) {
        return progressRepository.findByTenantIdAndRiskLevel(tenantId, RiskLevel.HIGH)
                .stream()
                .collect(Collectors.toList());
    }

    public List<StudentProgressTracker> getCriticalRiskStudents(Long tenantId) {
        return progressRepository.findByTenantIdAndRiskLevel(tenantId, RiskLevel.CRITICAL);
    }

    public Map<ActivityType, Long> getActivitySummary(Long tenantId, int days) {
        LocalDateTime since = LocalDateTime.now().minusDays(days);
        List<Object[]> results = activityLogRepository.getActivityTypeCountsByTenant(tenantId, since);
        
        return results.stream()
                .collect(Collectors.toMap(
                        result -> (ActivityType) result[0],
                        result -> (Long) result[1]
                ));
    }

    public Double getTenantEngagementTrend(Long tenantId, int days) {
        LocalDateTime since = LocalDateTime.now().minusDays(days);
        List<StudentProgressTracker> students = progressRepository.findByTenantId(tenantId);
        
        return students.stream()
                .map(StudentProgressTracker::getEngagementScore)
                .filter(score -> score != null)
                .mapToDouble(Double::doubleValue)
                .average()
                .orElse(0.0);
    }

    public List<StudentProgressTracker> getTopPerformers(Long tenantId, int limit) {
        return progressRepository.findByTenantId(tenantId).stream()
                .filter(s -> s.getOverallGradePercentage() != null)
                .sorted((s1, s2) -> Double.compare(s2.getOverallGradePercentage(), s1.getOverallGradePercentage()))
                .limit(limit)
                .collect(Collectors.toList());
    }

    public SystemAnalyticsDTO getSystemAnalytics() {
        try {
            SystemAnalyticsDTO analytics = new SystemAnalyticsDTO();
            
            // Get total users count
            analytics.setTotalUsers(userRepository.count());
            
            // Get at-risk students count
            long atRiskStudents = progressRepository.findByRiskLevel(RiskLevel.HIGH).size();
            analytics.setAtRiskStudents(atRiskStudents);
            
            // Get recent activity (last 24 hours)
            LocalDateTime yesterday = LocalDateTime.now().minusDays(1);
            analytics.setRecentActivity(activityLogRepository.countByActivityTimestampAfter(yesterday));
            
            // Get total assessments
            analytics.setTotalAssessments(assessmentRepository.count());
            
            // Calculate average engagement (simplified)
            double averageEngagement = progressRepository.findAll().stream()
                    .filter(p -> p.getEngagementScore() != null)
                    .mapToDouble(StudentProgressTracker::getEngagementScore)
                    .average()
                    .orElse(0.0);
            analytics.setAverageEngagement(averageEngagement);
            
            return analytics;
                
        } catch (Exception e) {
            SystemAnalyticsDTO fallback = new SystemAnalyticsDTO();
            fallback.setTotalUsers(0L);
            fallback.setAtRiskStudents(0L);
            fallback.setRecentActivity(0L);
            fallback.setTotalAssessments(0L);
            fallback.setAverageEngagement(0.0);
            return fallback;
        }
    }
}
