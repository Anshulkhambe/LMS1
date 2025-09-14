package com.eduverse.lms.repository;

import com.eduverse.lms.entity.PlagiarismCheck;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PlagiarismCheckRepository extends JpaRepository<PlagiarismCheck, Long> {
    
    Optional<PlagiarismCheck> findByContentHash(String contentHash);
    
    List<PlagiarismCheck> findBySubmittedById(Long submittedById);
    
    List<PlagiarismCheck> findByStatus(PlagiarismCheck.PlagiarismStatus status);
    
    @Query("SELECT p FROM PlagiarismCheck p WHERE p.similarityPercentage > :threshold")
    List<PlagiarismCheck> findBySimilarityPercentageGreaterThan(@Param("threshold") Double threshold);
    
    @Query("SELECT p FROM PlagiarismCheck p WHERE p.content.id = :contentId")
    List<PlagiarismCheck> findByContentId(@Param("contentId") Long contentId);
    
    @Query("SELECT p FROM PlagiarismCheck p WHERE p.submittedBy.id = :userId")
    List<PlagiarismCheck> findByUserId(@Param("userId") Long userId);
}
