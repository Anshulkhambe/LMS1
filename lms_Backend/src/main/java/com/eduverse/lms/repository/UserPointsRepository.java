package com.eduverse.lms.repository;

import com.eduverse.lms.entity.UserPoints;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserPointsRepository extends JpaRepository<UserPoints, Long> {
    
    Optional<UserPoints> findByUserId(Long userId);
    
    @Query("SELECT up FROM UserPoints up ORDER BY up.totalPoints DESC")
    List<UserPoints> findTopUsersByTotalPoints();
    
    @Query("SELECT up FROM UserPoints up ORDER BY up.weeklyPoints DESC")
    List<UserPoints> findTopUsersByWeeklyPoints();
    
    @Query("SELECT up FROM UserPoints up ORDER BY up.monthlyPoints DESC")
    List<UserPoints> findTopUsersByMonthlyPoints();
    
    @Query("SELECT up FROM UserPoints up ORDER BY up.streakDays DESC")
    List<UserPoints> findTopUsersByStreak();
    
    @Query("SELECT up FROM UserPoints up JOIN up.user u WHERE u.tenant.id = :tenantId ORDER BY up.totalPoints DESC")
    List<UserPoints> findLeaderboardByTenant(@Param("tenantId") Long tenantId);
}
