package com.eduverse.lms.repository;

import com.eduverse.lms.entity.Content;
import com.eduverse.lms.entity.ContentType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ContentRepository extends JpaRepository<Content, Long> {
    
    List<Content> findByContentType(ContentType contentType);
    
    List<Content> findByCreatedById(Long createdById);
    
    List<Content> findByTenantId(Long tenantId);
    
    List<Content> findByIsPublicTrue();
    
    List<Content> findByIsReusableTrue();
    
    @Query("SELECT c FROM Content c JOIN c.tags t WHERE t.tagName = :tagName")
    List<Content> findByTagName(@Param("tagName") String tagName);
    
    @Query("SELECT c FROM Content c WHERE c.tenant.id = :tenantId AND c.contentType = :contentType")
    List<Content> findByTenantIdAndContentType(@Param("tenantId") Long tenantId, @Param("contentType") ContentType contentType);
    
    @Query("SELECT c FROM Content c WHERE c.title LIKE %:searchTerm% OR c.description LIKE %:searchTerm%")
    List<Content> searchByTitleOrDescription(@Param("searchTerm") String searchTerm);
    
    @Query("SELECT c FROM Content c JOIN c.classes cl WHERE cl.id = :classId")
    List<Content> findByClassId(@Param("classId") Long classId);
    
    @Query("SELECT c FROM Content c JOIN c.curriculumAlignments ca WHERE ca.standard = :standard")
    List<Content> findByStandard(@Param("standard") String standard);
    
    @Query("SELECT c FROM Content c WHERE c.createdBy.id = :creatorId")
    List<Content> findByCreatorId(@Param("creatorId") Long creatorId);
}
