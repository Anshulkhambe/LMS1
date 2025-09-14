package com.eduverse.lms.repository;

import com.eduverse.lms.entity.InstructorDashboardMetrics;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface InstructorDashboardMetricsRepository extends JpaRepository<InstructorDashboardMetrics, Long> {
    
    Optional<InstructorDashboardMetrics> findByInstructorIdAndClassBatchId(Long instructorId, Long classId);
    
    List<InstructorDashboardMetrics> findByInstructorId(Long instructorId);
    
    List<InstructorDashboardMetrics> findByClassBatchId(Long classId);
    
    List<InstructorDashboardMetrics> findByTenantId(Long tenantId);
    
    @Query("SELECT idm FROM InstructorDashboardMetrics idm WHERE idm.instructor.id = :instructorId AND idm.lastCalculated >= :since")
    List<InstructorDashboardMetrics> findRecentMetricsByInstructor(@Param("instructorId") Long instructorId, @Param("since") LocalDateTime since);
    
    @Query("SELECT idm FROM InstructorDashboardMetrics idm WHERE idm.tenant.id = :tenantId AND idm.atRiskStudentsCount > :threshold")
    List<InstructorDashboardMetrics> findClassesWithHighRiskStudents(@Param("tenantId") Long tenantId, @Param("threshold") Integer threshold);
    
    @Query("SELECT AVG(idm.averageGradePercentage) FROM InstructorDashboardMetrics idm WHERE idm.tenant.id = :tenantId")
    Double getOverallAverageGrade(@Param("tenantId") Long tenantId);
    
    @Query("SELECT SUM(idm.pendingGrading) FROM InstructorDashboardMetrics idm WHERE idm.instructor.id = :instructorId")
    Integer getTotalPendingGradingByInstructor(@Param("instructorId") Long instructorId);
}
