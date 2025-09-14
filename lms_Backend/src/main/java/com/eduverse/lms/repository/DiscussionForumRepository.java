package com.eduverse.lms.repository;

import com.eduverse.lms.entity.DiscussionForum;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DiscussionForumRepository extends JpaRepository<DiscussionForum, Long> {
    
    List<DiscussionForum> findByTenantId(Long tenantId);
    
    List<DiscussionForum> findByClassBatchId(Long classBatchId);
    
    List<DiscussionForum> findByCreatedById(Long createdById);
    
    List<DiscussionForum> findByIsActiveTrue();
    
    @Query("SELECT df FROM DiscussionForum df WHERE df.title LIKE %:searchTerm% OR df.description LIKE %:searchTerm%")
    List<DiscussionForum> searchByTitleOrDescription(@Param("searchTerm") String searchTerm);
    
    @Query("SELECT df FROM DiscussionForum df WHERE df.tenant.id = :tenantId AND df.isActive = true")
    List<DiscussionForum> findActiveForumsByTenant(@Param("tenantId") Long tenantId);
}
