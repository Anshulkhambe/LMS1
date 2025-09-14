package com.eduverse.lms.repository;

import com.eduverse.lms.entity.Badge;
import com.eduverse.lms.entity.BadgeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BadgeRepository extends JpaRepository<Badge, Long> {
    
    List<Badge> findByTenantId(Long tenantId);
    
    List<Badge> findByIsActiveTrue();
    
    List<Badge> findByBadgeType(BadgeType badgeType);
    
    @Query("SELECT b FROM Badge b WHERE b.pointsRequired <= :points AND b.isActive = true")
    List<Badge> findEligibleBadges(@Param("points") Integer points);
    
    @Query("SELECT b FROM Badge b WHERE b.tenant.id = :tenantId AND b.isActive = true")
    List<Badge> findActiveBadgesByTenant(@Param("tenantId") Long tenantId);
}
