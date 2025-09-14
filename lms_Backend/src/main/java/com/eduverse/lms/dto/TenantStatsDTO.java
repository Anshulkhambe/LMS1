package com.eduverse.lms.dto;

public class TenantStatsDTO {
    private Long totalClasses;
    private Long activeStudents;
    private Long totalTenants;
    private Long totalUsers;
    private Long activeTeachers;
    private Long completedAssessments;

    public TenantStatsDTO() {}

    public Long getTotalClasses() {
        return totalClasses;
    }

    public void setTotalClasses(Long totalClasses) {
        this.totalClasses = totalClasses;
    }

    public Long getActiveStudents() {
        return activeStudents;
    }

    public void setActiveStudents(Long activeStudents) {
        this.activeStudents = activeStudents;
    }

    public Long getTotalTenants() {
        return totalTenants;
    }

    public void setTotalTenants(Long totalTenants) {
        this.totalTenants = totalTenants;
    }

    public Long getTotalUsers() {
        return totalUsers;
    }

    public void setTotalUsers(Long totalUsers) {
        this.totalUsers = totalUsers;
    }

    public Long getActiveTeachers() {
        return activeTeachers;
    }

    public void setActiveTeachers(Long activeTeachers) {
        this.activeTeachers = activeTeachers;
    }

    public Long getCompletedAssessments() {
        return completedAssessments;
    }

    public void setCompletedAssessments(Long completedAssessments) {
        this.completedAssessments = completedAssessments;
    }
}
