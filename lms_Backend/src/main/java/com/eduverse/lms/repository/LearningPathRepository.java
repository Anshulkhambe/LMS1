package com.eduverse.lms.repository;

import com.eduverse.lms.entity.LearningPath;
import com.eduverse.lms.entity.DifficultyLevel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LearningPathRepository extends JpaRepository<LearningPath, Long> {
    
    List<LearningPath> findByTenantId(Long tenantId);
    
    List<LearningPath> findByCreatedById(Long createdById);
    
    List<LearningPath> findByIsActiveTrue();
    
    List<LearningPath> findByDifficultyLevel(DifficultyLevel difficultyLevel);
    
    @Query("SELECT lp FROM LearningPath lp WHERE lp.title LIKE %:searchTerm% OR lp.description LIKE %:searchTerm%")
    List<LearningPath> searchByTitleOrDescription(@Param("searchTerm") String searchTerm);
    
    @Query("SELECT lp FROM LearningPath lp WHERE lp.tenant.id = :tenantId AND lp.isActive = true")
    List<LearningPath> findActiveLearningPathsByTenant(@Param("tenantId") Long tenantId);
}
