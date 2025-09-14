package com.eduverse.lms.repository;

import com.eduverse.lms.entity.ParentPortalAccess;
import com.eduverse.lms.entity.ParentAccessLevel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface ParentPortalAccessRepository extends JpaRepository<ParentPortalAccess, Long> {
    
    List<ParentPortalAccess> findByParentIdAndIsActive(Long parentId, Boolean isActive);
    
    List<ParentPortalAccess> findByChildIdAndIsActive(Long childId, Boolean isActive);
    
    Optional<ParentPortalAccess> findByParentIdAndChildIdAndIsActive(Long parentId, Long childId, Boolean isActive);
    
    List<ParentPortalAccess> findByTenantIdAndIsActive(Long tenantId, Boolean isActive);
    
    List<ParentPortalAccess> findByAccessLevelAndIsActive(ParentAccessLevel accessLevel, Boolean isActive);
    
    @Query("SELECT ppa FROM ParentPortalAccess ppa WHERE ppa.parent.id = :parentId AND ppa.isActive = true")
    List<ParentPortalAccess> findActiveAccessByParent(@Param("parentId") Long parentId);
    
    @Query("SELECT ppa FROM ParentPortalAccess ppa WHERE ppa.child.id = :childId AND ppa.isActive = true")
    List<ParentPortalAccess> findActiveAccessByChild(@Param("childId") Long childId);
    
    @Query("SELECT COUNT(ppa) FROM ParentPortalAccess ppa WHERE ppa.tenant.id = :tenantId AND ppa.lastLogin >= :since")
    Long countActiveParentsSince(@Param("tenantId") Long tenantId, @Param("since") LocalDateTime since);
    
    @Query("SELECT ppa FROM ParentPortalAccess ppa WHERE ppa.tenant.id = :tenantId AND ppa.canCommunicateTeachers = true AND ppa.isActive = true")
    List<ParentPortalAccess> findParentsWithCommunicationAccess(@Param("tenantId") Long tenantId);
}
