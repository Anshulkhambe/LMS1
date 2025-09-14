package com.eduverse.lms.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "parent_portal_access")
public class ParentPortalAccess {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "parent_id", nullable = false)
    private User parent;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "child_id", nullable = false)
    private User child;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "tenant_id", nullable = false)
    private Tenant tenant;

    @Column(name = "access_level")
    @Enumerated(EnumType.STRING)
    private ParentAccessLevel accessLevel = ParentAccessLevel.FULL;

    @Column(name = "can_view_grades")
    private Boolean canViewGrades = true;

    @Column(name = "can_view_attendance")
    private Boolean canViewAttendance = true;

    @Column(name = "can_view_assignments")
    private Boolean canViewAssignments = true;

    @Column(name = "can_communicate_teachers")
    private Boolean canCommunicateTeachers = true;

    @Column(name = "can_view_behavior_reports")
    private Boolean canViewBehaviorReports = true;

    @Column(name = "notification_preferences")
    private String notificationPreferences; // JSON string for email, SMS, push preferences

    @Column(name = "last_login")
    private LocalDateTime lastLogin;

    @Column(name = "is_active")
    private Boolean isActive = true;

    @Column(name = "access_granted_date")
    private LocalDateTime accessGrantedDate;

    @Column(name = "access_revoked_date")
    private LocalDateTime accessRevokedDate;

    @Column(name = "can_view_progress")
    private Boolean canViewProgress = true;

    @Column(name = "can_receive_notifications")
    private Boolean canReceiveNotifications = true;

    @Column(name = "login_count")
    private Integer loginCount = 0;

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
    public ParentPortalAccess() {}

    public ParentPortalAccess(User parent, User child, Tenant tenant) {
        this.parent = parent;
        this.child = child;
        this.tenant = tenant;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getParent() { return parent; }
    public void setParent(User parent) { this.parent = parent; }

    public User getChild() { return child; }
    public void setChild(User child) { this.child = child; }

    public Tenant getTenant() { return tenant; }
    public void setTenant(Tenant tenant) { this.tenant = tenant; }

    public ParentAccessLevel getAccessLevel() { return accessLevel; }
    public void setAccessLevel(ParentAccessLevel accessLevel) { this.accessLevel = accessLevel; }

    public Boolean getCanViewGrades() { return canViewGrades; }
    public void setCanViewGrades(Boolean canViewGrades) { this.canViewGrades = canViewGrades; }

    public Boolean getCanViewAttendance() { return canViewAttendance; }
    public void setCanViewAttendance(Boolean canViewAttendance) { this.canViewAttendance = canViewAttendance; }

    public Boolean getCanViewAssignments() { return canViewAssignments; }
    public void setCanViewAssignments(Boolean canViewAssignments) { this.canViewAssignments = canViewAssignments; }

    public Boolean getCanCommunicateTeachers() { return canCommunicateTeachers; }
    public void setCanCommunicateTeachers(Boolean canCommunicateTeachers) { this.canCommunicateTeachers = canCommunicateTeachers; }

    public Boolean getCanViewBehaviorReports() { return canViewBehaviorReports; }
    public void setCanViewBehaviorReports(Boolean canViewBehaviorReports) { this.canViewBehaviorReports = canViewBehaviorReports; }

    public String getNotificationPreferences() { return notificationPreferences; }
    public void setNotificationPreferences(String notificationPreferences) { this.notificationPreferences = notificationPreferences; }

    public LocalDateTime getLastLogin() { return lastLogin; }
    public void setLastLogin(LocalDateTime lastLogin) { this.lastLogin = lastLogin; }

    public Boolean getIsActive() { return isActive; }
    public void setIsActive(Boolean isActive) { this.isActive = isActive; }

    public LocalDateTime getAccessGrantedDate() { return accessGrantedDate; }
    public void setAccessGrantedDate(LocalDateTime accessGrantedDate) { this.accessGrantedDate = accessGrantedDate; }

    public LocalDateTime getAccessRevokedDate() { return accessRevokedDate; }
    public void setAccessRevokedDate(LocalDateTime accessRevokedDate) { this.accessRevokedDate = accessRevokedDate; }

    public Boolean getCanViewProgress() { return canViewProgress; }
    public void setCanViewProgress(Boolean canViewProgress) { this.canViewProgress = canViewProgress; }

    public Boolean getCanReceiveNotifications() { return canReceiveNotifications; }
    public void setCanReceiveNotifications(Boolean canReceiveNotifications) { this.canReceiveNotifications = canReceiveNotifications; }

    public Integer getLoginCount() { return loginCount; }
    public void setLoginCount(Integer loginCount) { this.loginCount = loginCount; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
