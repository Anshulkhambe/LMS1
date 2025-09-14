package com.eduverse.lms.repository;

import com.eduverse.lms.entity.Question;
import com.eduverse.lms.entity.QuestionType;
import com.eduverse.lms.entity.DifficultyLevel;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface QuestionRepository extends JpaRepository<Question, Long> {
    
    List<Question> findByTenantIdAndIsActiveTrue(Long tenantId);
    
    List<Question> findByCreatorIdAndIsActiveTrue(Long creatorId);
    
    List<Question> findByQuestionTypeAndTenantIdAndIsActiveTrue(QuestionType questionType, Long tenantId);
    
    List<Question> findByDifficultyLevelAndTenantIdAndIsActiveTrue(DifficultyLevel difficultyLevel, Long tenantId);
    
    @Query("SELECT q FROM Question q WHERE q.tenant.id = :tenantId AND q.isActive = true AND " +
           "(LOWER(q.questionText) LIKE LOWER(CONCAT('%', :searchTerm, '%')))")
    Page<Question> searchQuestions(@Param("searchTerm") String searchTerm, @Param("tenantId") Long tenantId, Pageable pageable);
    
    @Query("SELECT q FROM Question q JOIN q.tags t WHERE t.tagName = :tagName AND q.tenant.id = :tenantId AND q.isActive = true")
    List<Question> findByTagAndTenant(@Param("tagName") String tagName, @Param("tenantId") Long tenantId);
    
    @Query(value = "SELECT * FROM question q WHERE q.question_type = :questionType AND q.difficulty_level = :difficultyLevel " +
           "AND q.tenant_id = :tenantId AND q.is_active = true ORDER BY RAND() LIMIT :limit", nativeQuery = true)
    List<Question> findRandomQuestionsByTypeAndDifficulty(@Param("questionType") String questionType, 
                                                         @Param("difficultyLevel") String difficultyLevel,
                                                         @Param("tenantId") Long tenantId,
                                                         @Param("limit") Integer limit);
}
