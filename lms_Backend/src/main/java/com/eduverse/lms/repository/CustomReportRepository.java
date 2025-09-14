package com.eduverse.lms.repository;

import com.eduverse.lms.entity.CustomReport;
import com.eduverse.lms.entity.ReportType;
import com.eduverse.lms.entity.ScheduleFrequency;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface CustomReportRepository extends JpaRepository<CustomReport, Long> {
    
    List<CustomReport> findByCreatedByIdAndIsActive(Long userId, Boolean isActive);
    
    List<CustomReport> findByTenantIdAndIsActive(Long tenantId, Boolean isActive);
    
    List<CustomReport> findByReportTypeAndIsActive(ReportType reportType, Boolean isActive);
    
    List<CustomReport> findByIsPublicAndIsActive(Boolean isPublic, Boolean isActive);
    
    List<CustomReport> findByScheduleFrequencyAndIsActive(ScheduleFrequency frequency, Boolean isActive);
    
    @Query("SELECT cr FROM CustomReport cr WHERE cr.tenant.id = :tenantId AND cr.reportName LIKE %:name% AND cr.isActive = true")
    List<CustomReport> findByNameContaining(@Param("tenantId") Long tenantId, @Param("name") String name);
    
    @Query("SELECT cr FROM CustomReport cr WHERE cr.scheduleFrequency != 'MANUAL' AND cr.nextExecution <= :currentTime AND cr.isActive = true")
    List<CustomReport> findReportsReadyForExecution(@Param("currentTime") LocalDateTime currentTime);
    
    @Query("SELECT cr FROM CustomReport cr WHERE cr.tenant.id = :tenantId AND (cr.createdBy.id = :userId OR cr.isPublic = true) AND cr.isActive = true")
    List<CustomReport> findAccessibleReports(@Param("tenantId") Long tenantId, @Param("userId") Long userId);
}
