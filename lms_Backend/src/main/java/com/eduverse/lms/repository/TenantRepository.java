package com.eduverse.lms.repository;

import com.eduverse.lms.entity.Tenant;
import com.eduverse.lms.entity.TenantType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TenantRepository extends JpaRepository<Tenant, Long> {
    Optional<Tenant> findBySubdomain(String subdomain);
    Boolean existsBySubdomain(String subdomain);
    List<Tenant> findByTenantTypeAndIsActiveTrue(TenantType tenantType);
    List<Tenant> findByIsActiveTrue();
    
    @Query("SELECT COUNT(c) FROM ClassBatch c WHERE c.isActive = true")
    long getTotalClassesCount();
    
    @Query("SELECT COUNT(DISTINCT u) FROM User u JOIN u.roles r WHERE r.name = 'STUDENT' AND u.isActive = true")
    long getActiveStudentsCount();
}
