package com.eduverse.lms.repository;

import com.eduverse.lms.entity.AtRiskStudentAlert;
import com.eduverse.lms.entity.RiskLevel;
import com.eduverse.lms.entity.AlertType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AtRiskStudentAlertRepository extends JpaRepository<AtRiskStudentAlert, Long> {
    
    List<AtRiskStudentAlert> findByStudentIdOrderByCreatedAtDesc(Long studentId);
    
    List<AtRiskStudentAlert> findByTenantIdAndIsAcknowledged(Long tenantId, Boolean isAcknowledged);
    
    List<AtRiskStudentAlert> findByClassBatchIdAndIsResolved(Long classId, Boolean isResolved);
    
    List<AtRiskStudentAlert> findByRiskLevelAndIsResolved(RiskLevel riskLevel, Boolean isResolved);
    
    List<AtRiskStudentAlert> findByAlertTypeAndIsAcknowledged(AlertType alertType, Boolean isAcknowledged);
    
    @Query("SELECT ara FROM AtRiskStudentAlert ara WHERE ara.tenant.id = :tenantId AND ara.isAcknowledged = false ORDER BY ara.priorityLevel DESC, ara.createdAt DESC")
    List<AtRiskStudentAlert> findUnacknowledgedAlertsByPriority(@Param("tenantId") Long tenantId);
    
    @Query("SELECT ara FROM AtRiskStudentAlert ara WHERE ara.student.id = :studentId AND ara.isResolved = false ORDER BY ara.createdAt DESC")
    List<AtRiskStudentAlert> findUnresolvedAlertsByStudent(@Param("studentId") Long studentId);
    
    @Query("SELECT COUNT(ara) FROM AtRiskStudentAlert ara WHERE ara.tenant.id = :tenantId AND ara.createdAt >= :since")
    Long countAlertsSince(@Param("tenantId") Long tenantId, @Param("since") LocalDateTime since);
    
    @Query("SELECT ara.alertType, COUNT(ara) FROM AtRiskStudentAlert ara WHERE ara.tenant.id = :tenantId AND ara.createdAt >= :since GROUP BY ara.alertType")
    List<Object[]> getAlertTypeCountsByTenant(@Param("tenantId") Long tenantId, @Param("since") LocalDateTime since);
}
