package com.eduverse.lms.repository;

import com.eduverse.lms.entity.Assessment;
import com.eduverse.lms.entity.AssessmentType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AssessmentRepository extends JpaRepository<Assessment, Long> {
    
    List<Assessment> findByTenantIdAndIsActiveTrue(Long tenantId);
    
    List<Assessment> findByCreatorIdAndIsActiveTrue(Long creatorId);
    
    List<Assessment> findByClassBatchIdAndIsActiveTrue(Long classBatchId);
    
    List<Assessment> findByAssessmentTypeAndTenantIdAndIsActiveTrue(AssessmentType assessmentType, Long tenantId);
    
    @Query("SELECT a FROM Assessment a WHERE a.tenant.id = :tenantId AND a.isActive = true AND " +
           "(LOWER(a.title) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "LOWER(a.description) LIKE LOWER(CONCAT('%', :searchTerm, '%')))")
    Page<Assessment> searchAssessments(@Param("searchTerm") String searchTerm, @Param("tenantId") Long tenantId, Pageable pageable);
    
    @Query("SELECT a FROM Assessment a WHERE a.tenant.id = :tenantId AND a.isActive = true AND " +
           "a.startDate <= :now AND (a.endDate IS NULL OR a.endDate >= :now)")
    List<Assessment> findActiveAssessments(@Param("tenantId") Long tenantId, @Param("now") LocalDateTime now);
    
    @Query("SELECT a FROM Assessment a WHERE a.tenant.id = :tenantId AND a.isActive = true AND " +
           "a.endDate < :now")
    List<Assessment> findExpiredAssessments(@Param("tenantId") Long tenantId, @Param("now") LocalDateTime now);
}
