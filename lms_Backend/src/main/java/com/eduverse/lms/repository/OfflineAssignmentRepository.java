package com.eduverse.lms.repository;

import com.eduverse.lms.entity.OfflineAssignment;
import com.eduverse.lms.entity.OfflineAssignmentType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface OfflineAssignmentRepository extends JpaRepository<OfflineAssignment, Long> {
    
    List<OfflineAssignment> findByTenantIdAndIsActiveTrue(Long tenantId);
    
    List<OfflineAssignment> findByCreatorIdAndIsActiveTrue(Long creatorId);
    
    List<OfflineAssignment> findByClassBatchIdAndIsActiveTrue(Long classBatchId);
    
    List<OfflineAssignment> findByAssignmentTypeAndTenantIdAndIsActiveTrue(OfflineAssignmentType assignmentType, Long tenantId);
    
    @Query("SELECT oa FROM OfflineAssignment oa WHERE oa.tenant.id = :tenantId AND oa.isActive = true AND " +
           "(LOWER(oa.title) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "LOWER(oa.description) LIKE LOWER(CONCAT('%', :searchTerm, '%')))")
    Page<OfflineAssignment> searchAssignments(@Param("searchTerm") String searchTerm, @Param("tenantId") Long tenantId, Pageable pageable);
    
    @Query("SELECT oa FROM OfflineAssignment oa WHERE oa.tenant.id = :tenantId AND oa.isActive = true AND " +
           "oa.dueDate >= :now ORDER BY oa.dueDate ASC")
    List<OfflineAssignment> findUpcomingAssignments(@Param("tenantId") Long tenantId, @Param("now") LocalDateTime now);
    
    @Query("SELECT oa FROM OfflineAssignment oa WHERE oa.tenant.id = :tenantId AND oa.isActive = true AND " +
           "oa.dueDate < :now")
    List<OfflineAssignment> findOverdueAssignments(@Param("tenantId") Long tenantId, @Param("now") LocalDateTime now);
}
