package com.eduverse.lms.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "cohort_analytics")
public class CohortAnalytics {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "class_id", nullable = false)
    private ClassBatch classBatch;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "tenant_id", nullable = false)
    private Tenant tenant;

    @Column(name = "cohort_name")
    private String cohortName;

    @Column(name = "total_students")
    private Integer totalStudents = 0;

    @Column(name = "active_students")
    private Integer activeStudents = 0;

    @Column(name = "average_grade_percentage")
    private Double averageGradePercentage = 0.0;

    @Column(name = "median_grade_percentage")
    private Double medianGradePercentage = 0.0;

    @Column(name = "highest_grade_percentage")
    private Double highestGradePercentage = 0.0;

    @Column(name = "lowest_grade_percentage")
    private Double lowestGradePercentage = 0.0;

    @Column(name = "completion_rate")
    private Double completionRate = 0.0;

    @Column(name = "average_attendance_percentage")
    private Double averageAttendancePercentage = 0.0;

    @Column(name = "dropout_rate")
    private Double dropoutRate = 0.0;

    @Column(name = "at_risk_students_count")
    private Integer atRiskStudentsCount = 0;

    @Column(name = "top_performers_count")
    private Integer topPerformersCount = 0;

    @Column(name = "struggling_students_count")
    private Integer strugglingStudentsCount = 0;

    @Column(name = "average_time_spent_minutes")
    private Double averageTimeSpentMinutes = 0.0;

    @Column(name = "total_assessments_completed")
    private Integer totalAssessmentsCompleted = 0;

    @Column(name = "total_assignments_submitted")
    private Integer totalAssignmentsSubmitted = 0;

    @Column(name = "forum_participation_rate")
    private Double forumParticipationRate = 0.0;

    @Column(name = "learning_path_completion_rate")
    private Double learningPathCompletionRate = 0.0;

    @Column(name = "engagement_score")
    private Double engagementScore = 0.0;

    @Column(name = "period_start")
    private LocalDateTime periodStart;

    @Column(name = "period_end")
    private LocalDateTime periodEnd;

    @Column(name = "last_calculated")
    private LocalDateTime lastCalculated;

    @Column(name = "analysis_date")
    private LocalDateTime analysisDate;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        lastCalculated = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
        lastCalculated = LocalDateTime.now();
    }

    // Constructors
    public CohortAnalytics() {}

    public CohortAnalytics(ClassBatch classBatch, Tenant tenant, String cohortName) {
        this.classBatch = classBatch;
        this.tenant = tenant;
        this.cohortName = cohortName;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public ClassBatch getClassBatch() { return classBatch; }
    public void setClassBatch(ClassBatch classBatch) { this.classBatch = classBatch; }

    public Tenant getTenant() { return tenant; }
    public void setTenant(Tenant tenant) { this.tenant = tenant; }

    public String getCohortName() { return cohortName; }
    public void setCohortName(String cohortName) { this.cohortName = cohortName; }

    public Integer getTotalStudents() { return totalStudents; }
    public void setTotalStudents(Integer totalStudents) { this.totalStudents = totalStudents; }

    public Integer getActiveStudents() { return activeStudents; }
    public void setActiveStudents(Integer activeStudents) { this.activeStudents = activeStudents; }

    public Double getAverageGradePercentage() { return averageGradePercentage; }
    public void setAverageGradePercentage(Double averageGradePercentage) { this.averageGradePercentage = averageGradePercentage; }

    public Double getMedianGradePercentage() { return medianGradePercentage; }
    public void setMedianGradePercentage(Double medianGradePercentage) { this.medianGradePercentage = medianGradePercentage; }

    public Double getHighestGradePercentage() { return highestGradePercentage; }
    public void setHighestGradePercentage(Double highestGradePercentage) { this.highestGradePercentage = highestGradePercentage; }

    public Double getLowestGradePercentage() { return lowestGradePercentage; }
    public void setLowestGradePercentage(Double lowestGradePercentage) { this.lowestGradePercentage = lowestGradePercentage; }

    public Double getCompletionRate() { return completionRate; }
    public void setCompletionRate(Double completionRate) { this.completionRate = completionRate; }

    public Double getAverageAttendancePercentage() { return averageAttendancePercentage; }
    public void setAverageAttendancePercentage(Double averageAttendancePercentage) { this.averageAttendancePercentage = averageAttendancePercentage; }

    public Double getDropoutRate() { return dropoutRate; }
    public void setDropoutRate(Double dropoutRate) { this.dropoutRate = dropoutRate; }

    public Integer getAtRiskStudentsCount() { return atRiskStudentsCount; }
    public void setAtRiskStudentsCount(Integer atRiskStudentsCount) { this.atRiskStudentsCount = atRiskStudentsCount; }

    public Integer getTopPerformersCount() { return topPerformersCount; }
    public void setTopPerformersCount(Integer topPerformersCount) { this.topPerformersCount = topPerformersCount; }

    public Integer getStrugglingStudentsCount() { return strugglingStudentsCount; }
    public void setStrugglingStudentsCount(Integer strugglingStudentsCount) { this.strugglingStudentsCount = strugglingStudentsCount; }

    public Double getAverageTimeSpentMinutes() { return averageTimeSpentMinutes; }
    public void setAverageTimeSpentMinutes(Double averageTimeSpentMinutes) { this.averageTimeSpentMinutes = averageTimeSpentMinutes; }

    public Integer getTotalAssessmentsCompleted() { return totalAssessmentsCompleted; }
    public void setTotalAssessmentsCompleted(Integer totalAssessmentsCompleted) { this.totalAssessmentsCompleted = totalAssessmentsCompleted; }

    public Integer getTotalAssignmentsSubmitted() { return totalAssignmentsSubmitted; }
    public void setTotalAssignmentsSubmitted(Integer totalAssignmentsSubmitted) { this.totalAssignmentsSubmitted = totalAssignmentsSubmitted; }

    public Double getForumParticipationRate() { return forumParticipationRate; }
    public void setForumParticipationRate(Double forumParticipationRate) { this.forumParticipationRate = forumParticipationRate; }

    public Double getLearningPathCompletionRate() { return learningPathCompletionRate; }
    public void setLearningPathCompletionRate(Double learningPathCompletionRate) { this.learningPathCompletionRate = learningPathCompletionRate; }

    public Double getEngagementScore() { return engagementScore; }
    public void setEngagementScore(Double engagementScore) { this.engagementScore = engagementScore; }

    public LocalDateTime getPeriodStart() { return periodStart; }
    public void setPeriodStart(LocalDateTime periodStart) { this.periodStart = periodStart; }

    public LocalDateTime getPeriodEnd() { return periodEnd; }
    public void setPeriodEnd(LocalDateTime periodEnd) { this.periodEnd = periodEnd; }

    public LocalDateTime getLastCalculated() { return lastCalculated; }
    public void setLastCalculated(LocalDateTime lastCalculated) { this.lastCalculated = lastCalculated; }

    public LocalDateTime getAnalysisDate() { return analysisDate; }
    public void setAnalysisDate(LocalDateTime analysisDate) { this.analysisDate = analysisDate; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
