package com.eduverse.lms.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "instructor_dashboard_metrics")
public class InstructorDashboardMetrics {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "instructor_id", nullable = false)
    private User instructor;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "class_id", nullable = false)
    private ClassBatch classBatch;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "tenant_id", nullable = false)
    private Tenant tenant;

    @Column(name = "total_students")
    private Integer totalStudents = 0;

    @Column(name = "active_students")
    private Integer activeStudents = 0;

    @Column(name = "average_completion_rate")
    private Double averageCompletionRate = 0.0;

    @Column(name = "average_grade_percentage")
    private Double averageGradePercentage = 0.0;

    @Column(name = "total_assessments")
    private Integer totalAssessments = 0;

    @Column(name = "pending_grading")
    private Integer pendingGrading = 0;

    @Column(name = "total_assignments")
    private Integer totalAssignments = 0;

    @Column(name = "late_submissions")
    private Integer lateSubmissions = 0;

    @Column(name = "forum_posts_count")
    private Integer forumPostsCount = 0;

    @Column(name = "average_engagement_score")
    private Double averageEngagementScore = 0.0;

    @Column(name = "at_risk_students_count")
    private Integer atRiskStudentsCount = 0;

    @Column(name = "top_performer_count")
    private Integer topPerformerCount = 0;

    @Column(name = "content_completion_rate")
    private Double contentCompletionRate = 0.0;

    @Column(name = "average_time_spent_minutes")
    private Double averageTimeSpentMinutes = 0.0;

    @Column(name = "last_calculated")
    private LocalDateTime lastCalculated;

    @Column(name = "last_updated")
    private LocalDateTime lastUpdated;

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
    public InstructorDashboardMetrics() {}

    public InstructorDashboardMetrics(User instructor, ClassBatch classBatch, Tenant tenant) {
        this.instructor = instructor;
        this.classBatch = classBatch;
        this.tenant = tenant;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getInstructor() { return instructor; }
    public void setInstructor(User instructor) { this.instructor = instructor; }

    public ClassBatch getClassBatch() { return classBatch; }
    public void setClassBatch(ClassBatch classBatch) { this.classBatch = classBatch; }

    public Tenant getTenant() { return tenant; }
    public void setTenant(Tenant tenant) { this.tenant = tenant; }

    public Integer getTotalStudents() { return totalStudents; }
    public void setTotalStudents(Integer totalStudents) { this.totalStudents = totalStudents; }

    public Integer getActiveStudents() { return activeStudents; }
    public void setActiveStudents(Integer activeStudents) { this.activeStudents = activeStudents; }

    public Double getAverageCompletionRate() { return averageCompletionRate; }
    public void setAverageCompletionRate(Double averageCompletionRate) { this.averageCompletionRate = averageCompletionRate; }

    public Double getAverageGradePercentage() { return averageGradePercentage; }
    public void setAverageGradePercentage(Double averageGradePercentage) { this.averageGradePercentage = averageGradePercentage; }

    public Integer getTotalAssessments() { return totalAssessments; }
    public void setTotalAssessments(Integer totalAssessments) { this.totalAssessments = totalAssessments; }

    public Integer getPendingGrading() { return pendingGrading; }
    public void setPendingGrading(Integer pendingGrading) { this.pendingGrading = pendingGrading; }

    public Integer getTotalAssignments() { return totalAssignments; }
    public void setTotalAssignments(Integer totalAssignments) { this.totalAssignments = totalAssignments; }

    public Integer getLateSubmissions() { return lateSubmissions; }
    public void setLateSubmissions(Integer lateSubmissions) { this.lateSubmissions = lateSubmissions; }

    public Integer getForumPostsCount() { return forumPostsCount; }
    public void setForumPostsCount(Integer forumPostsCount) { this.forumPostsCount = forumPostsCount; }

    public Double getAverageEngagementScore() { return averageEngagementScore; }
    public void setAverageEngagementScore(Double averageEngagementScore) { this.averageEngagementScore = averageEngagementScore; }

    public Integer getAtRiskStudentsCount() { return atRiskStudentsCount; }
    public void setAtRiskStudentsCount(Integer atRiskStudentsCount) { this.atRiskStudentsCount = atRiskStudentsCount; }

    public Integer getTopPerformerCount() { return topPerformerCount; }
    public void setTopPerformerCount(Integer topPerformerCount) { this.topPerformerCount = topPerformerCount; }

    public Double getContentCompletionRate() { return contentCompletionRate; }
    public void setContentCompletionRate(Double contentCompletionRate) { this.contentCompletionRate = contentCompletionRate; }

    public Double getAverageTimeSpentMinutes() { return averageTimeSpentMinutes; }
    public void setAverageTimeSpentMinutes(Double averageTimeSpentMinutes) { this.averageTimeSpentMinutes = averageTimeSpentMinutes; }

    public LocalDateTime getLastCalculated() { return lastCalculated; }
    public void setLastCalculated(LocalDateTime lastCalculated) { this.lastCalculated = lastCalculated; }

    public LocalDateTime getLastUpdated() { return lastUpdated; }
    public void setLastUpdated(LocalDateTime lastUpdated) { this.lastUpdated = lastUpdated; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
