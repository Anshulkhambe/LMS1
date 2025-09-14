package com.eduverse.lms.repository;

import com.eduverse.lms.entity.CohortAnalytics;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface CohortAnalyticsRepository extends JpaRepository<CohortAnalytics, Long> {
    
    Optional<CohortAnalytics> findByClassBatchId(Long classId);
    
    List<CohortAnalytics> findByTenant_Id(Long tenantId);
    
    List<CohortAnalytics> findByCohortNameContainingIgnoreCase(String cohortName);
    
    @Query("SELECT ca FROM CohortAnalytics ca WHERE ca.tenant.id = :tenantId AND ca.averageGradePercentage < :threshold")
    List<CohortAnalytics> findUnderperformingCohorts(@Param("tenantId") Long tenantId, @Param("threshold") Double threshold);
    
    @Query("SELECT ca FROM CohortAnalytics ca WHERE ca.tenant.id = :tenantId AND ca.atRiskStudentsCount > :threshold")
    List<CohortAnalytics> findCohortsWithHighRiskStudents(@Param("tenantId") Long tenantId, @Param("threshold") Integer threshold);
    
    @Query("SELECT ca FROM CohortAnalytics ca WHERE ca.tenant.id = :tenantId ORDER BY ca.averageGradePercentage DESC")
    List<CohortAnalytics> findCohortsByPerformance(@Param("tenantId") Long tenantId);
    
    @Query("SELECT ca FROM CohortAnalytics ca WHERE ca.tenant.id = :tenantId AND ca.periodStart >= :startDate AND ca.periodEnd <= :endDate")
    List<CohortAnalytics> findCohortsByPeriod(@Param("tenantId") Long tenantId, @Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT AVG(ca.averageGradePercentage) FROM CohortAnalytics ca WHERE ca.tenant.id = :tenantId")
    Double getOverallAverageGrade(@Param("tenantId") Long tenantId);
    
    @Query("SELECT AVG(ca.completionRate) FROM CohortAnalytics ca WHERE ca.tenant.id = :tenantId")
    Double getOverallCompletionRate(@Param("tenantId") Long tenantId);
}
