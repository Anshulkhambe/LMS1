package com.eduverse.lms.repository;

import com.eduverse.lms.entity.User;
import com.eduverse.lms.entity.RoleName;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    
    Optional<User> findByUsername(String username);
    
    Optional<User> findByEmail(String email);
    
    Boolean existsByUsername(String username);
    
    Boolean existsByEmail(String email);
    
    @Query("SELECT u FROM User u JOIN u.roles r WHERE r.name = :roleName")
    List<User> findByRoleName(@Param("roleName") RoleName roleName);
    
    @Query("SELECT u FROM User u WHERE u.tenant.id = :tenantId")
    List<User> findByTenantId(@Param("tenantId") Long tenantId);
    
    @Query("SELECT u FROM User u JOIN u.roles r WHERE u.tenant.id = :tenantId AND r.name = :roleName")
    List<User> findByTenantIdAndRoleName(@Param("tenantId") Long tenantId, @Param("roleName") RoleName roleName);
    
    @Query("SELECT pcl.child FROM ParentChildLink pcl WHERE pcl.parent.id = :parentId AND pcl.approvedAt IS NOT NULL")
    List<User> findChildrenByParentId(@Param("parentId") Long parentId);
    
    @Query("SELECT pcl.parent FROM ParentChildLink pcl WHERE pcl.child.id = :childId AND pcl.approvedAt IS NOT NULL")
    List<User> findParentsByChildId(@Param("childId") Long childId);
    
    @Query("SELECT u FROM User u WHERE u.tenant.id = :tenantId AND (u.firstName LIKE %:searchTerm% OR u.lastName LIKE %:searchTerm% OR u.username LIKE %:searchTerm% OR u.email LIKE %:searchTerm%)")
    List<User> searchUsersByTenant(@Param("tenantId") Long tenantId, @Param("searchTerm") String searchTerm);
    
    @Query("SELECT COUNT(u) FROM User u JOIN u.roles r WHERE r.name = :roleName AND u.isActive = true")
    long countByRolesNameAndIsActiveTrue(@Param("roleName") RoleName roleName);
}
