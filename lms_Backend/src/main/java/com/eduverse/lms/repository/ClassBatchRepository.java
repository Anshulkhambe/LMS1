package com.eduverse.lms.repository;

import com.eduverse.lms.entity.ClassBatch;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ClassBatchRepository extends JpaRepository<ClassBatch, Long> {
    List<ClassBatch> findByTenantIdAndIsActiveTrue(Long tenantId);
    List<ClassBatch> findByInstructorIdAndIsActiveTrue(Long instructorId);
    
    @Query("SELECT c FROM ClassBatch c JOIN c.students s WHERE s.id = :studentId AND c.isActive = true")
    List<ClassBatch> findByStudentId(@Param("studentId") Long studentId);
    
    Boolean existsByCodeAndTenantId(String code, Long tenantId);
    
    @Query("SELECT c FROM ClassBatch c WHERE c.tenantId = :tenantId AND c.isActive = true")
    List<ClassBatch> findByTenantId(@Param("tenantId") Long tenantId);
    
    @Query("SELECT c FROM ClassBatch c WHERE c.instructor.id = :instructorId")
    List<ClassBatch> findByInstructorId(@Param("instructorId") Long instructorId);
    
    @Query("SELECT c FROM ClassBatch c WHERE c.isActive = true AND c.tenantId = :tenantId AND c.id NOT IN " +
           "(SELECT cb.id FROM ClassBatch cb JOIN cb.students s WHERE s.id = :studentId)")
    List<ClassBatch> findAvailableClassesForStudent(@Param("studentId") Long studentId, @Param("tenantId") Long tenantId);
}
