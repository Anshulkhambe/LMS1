package com.eduverse.lms.repository;

import com.eduverse.lms.entity.StudentProgressTracker;
import com.eduverse.lms.entity.RiskLevel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface StudentProgressTrackerRepository extends JpaRepository<StudentProgressTracker, Long> {
    
    Optional<StudentProgressTracker> findByStudentIdAndClassBatchId(Long studentId, Long classId);
    
    List<StudentProgressTracker> findByStudentId(Long studentId);
    
    List<StudentProgressTracker> findByTenantId(Long tenantId);
    
    List<StudentProgressTracker> findByClassBatchId(Long classId);
    
    List<StudentProgressTracker> findByRiskLevel(RiskLevel riskLevel);
    
    List<StudentProgressTracker> findByTenantIdAndRiskLevel(Long tenantId, RiskLevel riskLevel);
    
    @Query("SELECT spt FROM StudentProgressTracker spt WHERE spt.tenant.id = :tenantId AND spt.overallGradePercentage < :threshold")
    List<StudentProgressTracker> findStudentsWithLowGrades(@Param("tenantId") Long tenantId, @Param("threshold") Double threshold);
    
    @Query("SELECT spt FROM StudentProgressTracker spt WHERE spt.tenant.id = :tenantId AND spt.attendancePercentage < :threshold")
    List<StudentProgressTracker> findStudentsWithPoorAttendance(@Param("tenantId") Long tenantId, @Param("threshold") Double threshold);
    
    @Query("SELECT spt FROM StudentProgressTracker spt WHERE spt.tenant.id = :tenantId AND spt.lastActivityDate < :cutoffDate")
    List<StudentProgressTracker> findInactiveStudents(@Param("tenantId") Long tenantId, @Param("cutoffDate") LocalDateTime cutoffDate);
    
    @Query("SELECT spt FROM StudentProgressTracker spt WHERE spt.classBatch.id = :classId ORDER BY spt.overallGradePercentage DESC")
    List<StudentProgressTracker> findTopPerformersByClass(@Param("classId") Long classId);
    
    @Query("SELECT AVG(spt.overallGradePercentage) FROM StudentProgressTracker spt WHERE spt.classBatch.id = :classId")
    Double getAverageGradeByClass(@Param("classId") Long classId);
    
    @Query("SELECT AVG(spt.attendancePercentage) FROM StudentProgressTracker spt WHERE spt.classBatch.id = :classId")
    Double getAverageAttendanceByClass(@Param("classId") Long classId);
    
    @Query("SELECT COUNT(spt) FROM StudentProgressTracker spt WHERE spt.tenant.id = :tenantId AND spt.riskLevel IN :riskLevels")
    Long countStudentsByRiskLevels(@Param("tenantId") Long tenantId, @Param("riskLevels") List<RiskLevel> riskLevels);
    
    @Query("SELECT spt FROM StudentProgressTracker spt WHERE spt.tenant.id = :tenantId AND spt.engagementScore >= :minScore ORDER BY spt.engagementScore DESC")
    List<StudentProgressTracker> findHighEngagementStudents(@Param("tenantId") Long tenantId, @Param("minScore") Double minScore);
}
