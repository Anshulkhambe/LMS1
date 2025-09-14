package com.eduverse.lms.dto;

public class SystemAnalyticsDTO {
    private Long totalUsers;
    private Long atRiskStudents;
    private Long recentActivity;
    private Long totalAssessments;
    private Double averageEngagement;
    private Long activeClasses;
    private Long totalStudents;
    private Long totalTeachers;

    public SystemAnalyticsDTO() {}

    public Long getTotalUsers() {
        return totalUsers;
    }

    public void setTotalUsers(Long totalUsers) {
        this.totalUsers = totalUsers;
    }

    public Long getAtRiskStudents() {
        return atRiskStudents;
    }

    public void setAtRiskStudents(Long atRiskStudents) {
        this.atRiskStudents = atRiskStudents;
    }

    public Long getRecentActivity() {
        return recentActivity;
    }

    public void setRecentActivity(Long recentActivity) {
        this.recentActivity = recentActivity;
    }

    public Long getTotalAssessments() {
        return totalAssessments;
    }

    public void setTotalAssessments(Long totalAssessments) {
        this.totalAssessments = totalAssessments;
    }

    public Double getAverageEngagement() {
        return averageEngagement;
    }

    public void setAverageEngagement(Double averageEngagement) {
        this.averageEngagement = averageEngagement;
    }

    public Long getActiveClasses() {
        return activeClasses;
    }

    public void setActiveClasses(Long activeClasses) {
        this.activeClasses = activeClasses;
    }

    public Long getTotalStudents() {
        return totalStudents;
    }

    public void setTotalStudents(Long totalStudents) {
        this.totalStudents = totalStudents;
    }

    public Long getTotalTeachers() {
        return totalTeachers;
    }

    public void setTotalTeachers(Long totalTeachers) {
        this.totalTeachers = totalTeachers;
    }
}
