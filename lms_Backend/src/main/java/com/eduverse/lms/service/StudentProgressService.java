package com.eduverse.lms.service;

import com.eduverse.lms.entity.*;
import com.eduverse.lms.repository.*;
import com.eduverse.lms.repository.UserRepository;
import com.eduverse.lms.repository.ClassBatchRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class StudentProgressService {

    @Autowired
    private StudentProgressTrackerRepository progressRepository;
    
    @Autowired
    private StudentActivityLogRepository activityLogRepository;
    
    @Autowired
    private AtRiskStudentAlertRepository alertRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private ClassBatchRepository classBatchRepository;

    public StudentProgressTracker getOrCreateStudentProgress(Long studentId, Long classId) {
        Optional<StudentProgressTracker> existing = progressRepository.findByStudentIdAndClassBatchId(studentId, classId);
        return existing.orElseGet(() -> {
            StudentProgressTracker tracker = new StudentProgressTracker();
            
            User student = userRepository.findById(studentId)
                    .orElseThrow(() -> new RuntimeException("Student not found"));
            ClassBatch classBatch = classBatchRepository.findById(classId)
                    .orElseThrow(() -> new RuntimeException("Class not found"));
            
            tracker.setStudent(student);
            tracker.setClassBatch(classBatch);
            tracker.setTenant(student.getTenant());
            tracker.setOverallGradePercentage(0.0);
            tracker.setAttendancePercentage(100.0);
            tracker.setCompletionPercentage(0.0);
            tracker.setEngagementScore(50.0);
            tracker.setMissedAssignmentsCount(0);
            tracker.setRiskLevel(RiskLevel.LOW);
            tracker.setLastActivityDate(LocalDateTime.now());
            
            return progressRepository.save(tracker);
        });
    }

    public void updateStudentGrade(Long studentId, Long classId, Double newGrade) {
        StudentProgressTracker tracker = getOrCreateStudentProgress(studentId, classId);
        tracker.setOverallGradePercentage(newGrade);
        
        // Recalculate risk level based on new grade
        updateRiskLevel(tracker);
        progressRepository.save(tracker);
        
        // Log the grade update activity
        logStudentActivity(studentId, classId, ActivityType.GRADE_UPDATE, null, null);
    }

    public void updateAttendance(Long studentId, Long classId, Double attendancePercentage) {
        StudentProgressTracker tracker = getOrCreateStudentProgress(studentId, classId);
        tracker.setAttendancePercentage(attendancePercentage);
        
        updateRiskLevel(tracker);
        progressRepository.save(tracker);
    }

    public void logStudentActivity(Long studentId, Long classId, ActivityType activityType, String details, Integer timeSpent) {
        StudentActivityLog log = new StudentActivityLog();
        
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));
        ClassBatch classBatch = classBatchRepository.findById(classId)
                .orElseThrow(() -> new RuntimeException("Class not found"));
        
        log.setStudent(student);
        log.setClassBatch(classBatch);
        log.setTenant(student.getTenant());
        log.setActivityType(activityType);
        log.setActivityDetails(details);
        log.setTimeSpentMinutes(timeSpent);
        log.setActivityTime(LocalDateTime.now());
        
        activityLogRepository.save(log);
        
        // Update last activity in progress tracker
        StudentProgressTracker tracker = getOrCreateStudentProgress(studentId, classId);
        tracker.setLastActivityDate(LocalDateTime.now());
        progressRepository.save(tracker);
    }

    public void updateEngagementScore(Long studentId, Long classId) {
        StudentProgressTracker tracker = getOrCreateStudentProgress(studentId, classId);
        
        // Calculate engagement based on recent activities
        LocalDateTime weekAgo = LocalDateTime.now().minusWeeks(1);
        List<StudentActivityLog> recentActivities = activityLogRepository.findRecentActivityByStudent(studentId, weekAgo);
        
        Double engagementScore = calculateEngagementScore(recentActivities);
        tracker.setEngagementScore(engagementScore);
        
        updateRiskLevel(tracker);
        progressRepository.save(tracker);
    }

    private Double calculateEngagementScore(List<StudentActivityLog> activities) {
        if (activities.isEmpty()) return 0.0;
        
        double score = 0.0;
        for (StudentActivityLog activity : activities) {
            switch (activity.getActivityType()) {
                case LOGIN -> score += 1.0;
                case CONTENT_VIEW -> score += 2.0;
                case ASSESSMENT_SUBMIT -> score += 5.0;
                case ASSIGNMENT_SUBMIT -> score += 4.0;
                case FORUM_POST -> score += 3.0;
                case LEARNING_PATH_PROGRESS -> score += 3.0;
                default -> score += 0.5;
            }
        }
        
        // Normalize to 0-100 scale
        return Math.min(100.0, score / activities.size() * 10);
    }

    private void updateRiskLevel(StudentProgressTracker tracker) {
        Double grade = tracker.getOverallGradePercentage();
        Double attendance = tracker.getAttendancePercentage();
        Double engagement = tracker.getEngagementScore();
        Integer missedAssignments = tracker.getMissedAssignmentsCount();
        
        RiskLevel newRiskLevel = calculateRiskLevel(grade, attendance, engagement, missedAssignments);
        RiskLevel currentRiskLevel = tracker.getRiskLevel();
        
        tracker.setRiskLevel(newRiskLevel);
        
        // Create alert if risk level increased
        if (currentRiskLevel != null && newRiskLevel.ordinal() > currentRiskLevel.ordinal()) {
            createRiskAlert(tracker, newRiskLevel);
        }
    }

    private RiskLevel calculateRiskLevel(Double grade, Double attendance, Double engagement, Integer missedAssignments) {
        int riskPoints = 0;
        
        if (grade != null && grade < 60) riskPoints += 3;
        else if (grade != null && grade < 70) riskPoints += 2;
        else if (grade != null && grade < 80) riskPoints += 1;
        
        if (attendance != null && attendance < 70) riskPoints += 3;
        else if (attendance != null && attendance < 80) riskPoints += 2;
        else if (attendance != null && attendance < 90) riskPoints += 1;
        
        if (engagement != null && engagement < 30) riskPoints += 2;
        else if (engagement != null && engagement < 50) riskPoints += 1;
        
        if (missedAssignments != null && missedAssignments > 5) riskPoints += 3;
        else if (missedAssignments != null && missedAssignments > 2) riskPoints += 2;
        else if (missedAssignments != null && missedAssignments > 0) riskPoints += 1;
        
        if (riskPoints >= 8) return RiskLevel.CRITICAL;
        else if (riskPoints >= 5) return RiskLevel.HIGH;
        else if (riskPoints >= 3) return RiskLevel.MEDIUM;
        else return RiskLevel.LOW;
    }

    private void createRiskAlert(StudentProgressTracker tracker, RiskLevel riskLevel) {
        AtRiskStudentAlert alert = new AtRiskStudentAlert();
        alert.setStudent(tracker.getStudent());
        alert.setClassBatch(tracker.getClassBatch());
        alert.setTenant(tracker.getTenant());
        alert.setRiskLevel(riskLevel);
        
        // Determine alert type based on contributing factors
        AlertType alertType = determineAlertType(tracker);
        alert.setAlertType(alertType);
        
        alert.setRiskScore(calculateRiskScore(tracker));
        alert.setAlertMessage(generateAlertMessage(tracker, riskLevel));
        alert.setPriorityLevel(riskLevel.ordinal() + 1);
        
        alertRepository.save(alert);
    }

    private AlertType determineAlertType(StudentProgressTracker tracker) {
        if (tracker.getOverallGradePercentage() != null && tracker.getOverallGradePercentage() < 60) {
            return AlertType.LOW_GRADES;
        }
        if (tracker.getAttendancePercentage() != null && tracker.getAttendancePercentage() < 70) {
            return AlertType.POOR_ATTENDANCE;
        }
        if (tracker.getMissedAssignmentsCount() != null && tracker.getMissedAssignmentsCount() > 3) {
            return AlertType.MISSING_ASSIGNMENTS;
        }
        if (tracker.getEngagementScore() != null && tracker.getEngagementScore() < 30) {
            return AlertType.INACTIVE_ENGAGEMENT;
        }
        return AlertType.DECLINING_PERFORMANCE;
    }

    private Double calculateRiskScore(StudentProgressTracker tracker) {
        double score = 0.0;
        int factors = 0;
        
        if (tracker.getOverallGradePercentage() != null) {
            score += Math.max(0, 100 - tracker.getOverallGradePercentage());
            factors++;
        }
        if (tracker.getAttendancePercentage() != null) {
            score += Math.max(0, 100 - tracker.getAttendancePercentage());
            factors++;
        }
        if (tracker.getEngagementScore() != null) {
            score += Math.max(0, 100 - tracker.getEngagementScore());
            factors++;
        }
        
        return factors > 0 ? score / factors : 0.0;
    }

    private String generateAlertMessage(StudentProgressTracker tracker, RiskLevel riskLevel) {
        StringBuilder message = new StringBuilder();
        message.append("Student ").append(tracker.getStudent().getUsername()).append(" is at ").append(riskLevel).append(" risk. ");
        
        if (tracker.getOverallGradePercentage() != null && tracker.getOverallGradePercentage() < 70) {
            message.append("Current grade: ").append(String.format("%.1f%%", tracker.getOverallGradePercentage())).append(". ");
        }
        if (tracker.getAttendancePercentage() != null && tracker.getAttendancePercentage() < 80) {
            message.append("Attendance: ").append(String.format("%.1f%%", tracker.getAttendancePercentage())).append(". ");
        }
        if (tracker.getMissedAssignmentsCount() != null && tracker.getMissedAssignmentsCount() > 0) {
            message.append("Missed assignments: ").append(tracker.getMissedAssignmentsCount()).append(". ");
        }
        
        return message.toString();
    }

    public List<StudentProgressTracker> getStudentsByRiskLevel(Long tenantId, RiskLevel riskLevel) {
        return progressRepository.findByTenantIdAndRiskLevel(tenantId, riskLevel);
    }

    public List<StudentProgressTracker> getClassProgress(Long classId) {
        return progressRepository.findByClassBatchId(classId);
    }

    public List<StudentActivityLog> getStudentActivityHistory(Long studentId, int days) {
        LocalDateTime since = LocalDateTime.now().minusDays(days);
        return activityLogRepository.findRecentActivityByStudent(studentId, since);
    }

    public List<StudentProgressTracker> getAtRiskStudents(Long tenantId) {
        return progressRepository.findByTenantIdAndRiskLevel(tenantId, RiskLevel.HIGH);
    }

    public List<StudentProgressTracker> getCriticalRiskStudents(Long tenantId) {
        return progressRepository.findByTenantIdAndRiskLevel(tenantId, RiskLevel.CRITICAL);
    }
}
