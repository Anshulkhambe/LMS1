package com.eduverse.lms.repository;

import com.eduverse.lms.entity.ReviewSession;
import com.eduverse.lms.entity.ReviewSessionType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ReviewSessionRepository extends JpaRepository<ReviewSession, Long> {
    
    List<ReviewSession> findByUserId(Long userId);
    
    List<ReviewSession> findBySessionType(ReviewSessionType sessionType);
    
    List<ReviewSession> findByIsCompletedFalse();
    
    List<ReviewSession> findByUserIdAndIsCompletedFalse(Long userId);
    
    @Query("SELECT rs FROM ReviewSession rs WHERE rs.user.id = :userId ORDER BY rs.createdAt DESC")
    List<ReviewSession> findRecentSessionsByUser(@Param("userId") Long userId);
    
    @Query("SELECT rs FROM ReviewSession rs WHERE rs.user.id = :userId AND rs.sessionType = :type")
    List<ReviewSession> findByUserAndType(@Param("userId") Long userId, @Param("type") ReviewSessionType type);
}
