package com.eduverse.lms.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "student_progress_tracker")
public class StudentProgressTracker {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "student_id", nullable = false)
    private User student;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "class_id")
    private ClassBatch classBatch;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "tenant_id", nullable = false)
    private Tenant tenant;

    @Column(name = "overall_grade_percentage")
    private Double overallGradePercentage = 0.0;

    @Column(name = "attendance_percentage")
    private Double attendancePercentage = 0.0;

    @Column(name = "assignments_completed")
    private Integer assignmentsCompleted = 0;

    @Column(name = "total_assignments")
    private Integer totalAssignments = 0;

    @Column(name = "assessments_completed")
    private Integer assessmentsCompleted = 0;

    @Column(name = "total_assessments")
    private Integer totalAssessments = 0;

    @Column(name = "learning_paths_completed")
    private Integer learningPathsCompleted = 0;

    @Column(name = "total_learning_paths")
    private Integer totalLearningPaths = 0;

    @Column(name = "total_time_spent_minutes")
    private Long totalTimeSpentMinutes = 0L;

    @Column(name = "last_activity_date")
    private LocalDateTime lastActivityDate;

    @Column(name = "engagement_score")
    private Double engagementScore = 0.0;

    @Enumerated(EnumType.STRING)
    @Column(name = "risk_level")
    private RiskLevel riskLevel = RiskLevel.LOW;

    @Column(name = "consecutive_days_active")
    private Integer consecutiveDaysActive = 0;

    @Column(name = "total_points_earned")
    private Long totalPointsEarned = 0L;

    @Column(name = "completion_percentage")
    private Double completionPercentage = 0.0;

    @Column(name = "missed_assignments_count")
    private Integer missedAssignmentsCount = 0;

    @OneToMany(mappedBy = "progressTracker", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<StudentActivityLog> activityLogs = new ArrayList<>();

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    // Constructors
    public StudentProgressTracker() {}

    public StudentProgressTracker(User student, ClassBatch classBatch, Tenant tenant) {
        this.student = student;
        this.classBatch = classBatch;
        this.tenant = tenant;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getStudent() { return student; }
    public void setStudent(User student) { this.student = student; }

    public ClassBatch getClassBatch() { return classBatch; }
    public void setClassBatch(ClassBatch classBatch) { this.classBatch = classBatch; }

    public Tenant getTenant() { return tenant; }
    public void setTenant(Tenant tenant) { this.tenant = tenant; }

    public Double getOverallGradePercentage() { return overallGradePercentage; }
    public void setOverallGradePercentage(Double overallGradePercentage) { this.overallGradePercentage = overallGradePercentage; }

    public Double getAttendancePercentage() { return attendancePercentage; }
    public void setAttendancePercentage(Double attendancePercentage) { this.attendancePercentage = attendancePercentage; }

    public Integer getAssignmentsCompleted() { return assignmentsCompleted; }
    public void setAssignmentsCompleted(Integer assignmentsCompleted) { this.assignmentsCompleted = assignmentsCompleted; }

    public Integer getTotalAssignments() { return totalAssignments; }
    public void setTotalAssignments(Integer totalAssignments) { this.totalAssignments = totalAssignments; }

    public Integer getAssessmentsCompleted() { return assessmentsCompleted; }
    public void setAssessmentsCompleted(Integer assessmentsCompleted) { this.assessmentsCompleted = assessmentsCompleted; }

    public Integer getTotalAssessments() { return totalAssessments; }
    public void setTotalAssessments(Integer totalAssessments) { this.totalAssessments = totalAssessments; }

    public Integer getLearningPathsCompleted() { return learningPathsCompleted; }
    public void setLearningPathsCompleted(Integer learningPathsCompleted) { this.learningPathsCompleted = learningPathsCompleted; }

    public Integer getTotalLearningPaths() { return totalLearningPaths; }
    public void setTotalLearningPaths(Integer totalLearningPaths) { this.totalLearningPaths = totalLearningPaths; }

    public Long getTotalTimeSpentMinutes() { return totalTimeSpentMinutes; }
    public void setTotalTimeSpentMinutes(Long totalTimeSpentMinutes) { this.totalTimeSpentMinutes = totalTimeSpentMinutes; }

    public LocalDateTime getLastActivityDate() { return lastActivityDate; }
    public void setLastActivityDate(LocalDateTime lastActivityDate) { this.lastActivityDate = lastActivityDate; }

    public Double getEngagementScore() { return engagementScore; }
    public void setEngagementScore(Double engagementScore) { this.engagementScore = engagementScore; }

    public RiskLevel getRiskLevel() { return riskLevel; }
    public void setRiskLevel(RiskLevel riskLevel) { this.riskLevel = riskLevel; }

    public Integer getConsecutiveDaysActive() { return consecutiveDaysActive; }
    public void setConsecutiveDaysActive(Integer consecutiveDaysActive) { this.consecutiveDaysActive = consecutiveDaysActive; }

    public Long getTotalPointsEarned() { return totalPointsEarned; }
    public void setTotalPointsEarned(Long totalPointsEarned) { this.totalPointsEarned = totalPointsEarned; }

    public Double getCompletionPercentage() { return completionPercentage; }
    public void setCompletionPercentage(Double completionPercentage) { this.completionPercentage = completionPercentage; }

    public Integer getMissedAssignmentsCount() { return missedAssignmentsCount; }
    public void setMissedAssignmentsCount(Integer missedAssignmentsCount) { this.missedAssignmentsCount = missedAssignmentsCount; }

    public List<StudentActivityLog> getActivityLogs() { return activityLogs; }
    public void setActivityLogs(List<StudentActivityLog> activityLogs) { this.activityLogs = activityLogs; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
