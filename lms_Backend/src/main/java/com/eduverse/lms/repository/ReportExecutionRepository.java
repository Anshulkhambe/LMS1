package com.eduverse.lms.repository;

import com.eduverse.lms.entity.ReportExecution;
import com.eduverse.lms.entity.ExecutionStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface ReportExecutionRepository extends JpaRepository<ReportExecution, Long> {
    
    List<ReportExecution> findByReportIdOrderByCreatedAtDesc(Long reportId);
    
    List<ReportExecution> findByExecutedByIdOrderByCreatedAtDesc(Long userId);
    
    List<ReportExecution> findByExecutionStatus(ExecutionStatus status);
    
    @Query("SELECT re FROM ReportExecution re WHERE re.report.tenant.id = :tenantId AND re.createdAt >= :since ORDER BY re.createdAt DESC")
    List<ReportExecution> findRecentExecutionsByTenant(@Param("tenantId") Long tenantId, @Param("since") LocalDateTime since);
    
    @Query("SELECT re FROM ReportExecution re WHERE re.executionStatus = 'RUNNING' AND re.executionStart < :timeout")
    List<ReportExecution> findTimedOutExecutions(@Param("timeout") LocalDateTime timeout);
    
    @Query("SELECT AVG(re.executionTimeSeconds) FROM ReportExecution re WHERE re.report.id = :reportId AND re.executionStatus = 'COMPLETED'")
    Double getAverageExecutionTime(@Param("reportId") Long reportId);
}
