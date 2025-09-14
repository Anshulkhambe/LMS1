package com.eduverse.lms.service;

import com.eduverse.lms.entity.*;
import com.eduverse.lms.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class GamificationService {

    @Autowired
    private UserPointsRepository userPointsRepository;
    
    @Autowired
    private BadgeRepository badgeRepository;
    
    @Autowired
    private UserRepository userRepository;

    public UserPoints getUserPoints(Long userId) {
        return userPointsRepository.findByUserId(userId)
                .orElseGet(() -> {
                    User user = userRepository.findById(userId)
                            .orElseThrow(() -> new RuntimeException("User not found"));
                    UserPoints newPoints = new UserPoints(user);
                    return userPointsRepository.save(newPoints);
                });
    }

    public UserPoints addPoints(Long userId, Integer points, String reason) {
        UserPoints userPoints = getUserPoints(userId);
        
        userPoints.setTotalPoints(userPoints.getTotalPoints() + points);
        userPoints.setWeeklyPoints(userPoints.getWeeklyPoints() + points);
        userPoints.setMonthlyPoints(userPoints.getMonthlyPoints() + points);
        
        // Update streak
        LocalDateTime now = LocalDateTime.now();
        LocalDateTime lastActivity = userPoints.getLastActivityDate();
        
        if (lastActivity == null || ChronoUnit.DAYS.between(lastActivity, now) >= 1) {
            if (lastActivity != null && ChronoUnit.DAYS.between(lastActivity, now) == 1) {
                userPoints.setStreakDays(userPoints.getStreakDays() + 1);
            } else if (lastActivity == null || ChronoUnit.DAYS.between(lastActivity, now) > 1) {
                userPoints.setStreakDays(1);
            }
        }
        
        userPoints.setLastActivityDate(now);
        userPoints = userPointsRepository.save(userPoints);
        
        // Check for new badges
        checkAndAwardBadges(userId, userPoints.getTotalPoints());
        
        return userPoints;
    }

    public List<UserPoints> getLeaderboard(Long tenantId) {
        if (tenantId != null) {
            return userPointsRepository.findLeaderboardByTenant(tenantId);
        }
        return userPointsRepository.findTopUsersByTotalPoints();
    }

    public List<UserPoints> getWeeklyLeaderboard() {
        return userPointsRepository.findTopUsersByWeeklyPoints();
    }

    public List<Badge> getAllBadges() {
        return badgeRepository.findAll();
    }

    public List<Badge> getActiveBadges(Long tenantId) {
        if (tenantId != null) {
            return badgeRepository.findActiveBadgesByTenant(tenantId);
        }
        return badgeRepository.findByIsActiveTrue();
    }

    public Badge createBadge(Badge badge) {
        return badgeRepository.save(badge);
    }

    private void checkAndAwardBadges(Long userId, Integer totalPoints) {
        List<Badge> eligibleBadges = badgeRepository.findEligibleBadges(totalPoints);
        User user = userRepository.findById(userId).orElse(null);
        
        if (user != null) {
            for (Badge badge : eligibleBadges) {
                // Check if user already has this badge
                boolean alreadyHasBadge = badge.getUserBadges().stream()
                        .anyMatch(ub -> ub.getUser().getId().equals(userId));
                
                if (!alreadyHasBadge) {
                    UserBadge userBadge = new UserBadge(user, badge);
                    userBadge.setPointsAtEarning(totalPoints);
                    badge.getUserBadges().add(userBadge);
                    badgeRepository.save(badge);
                }
            }
        }
    }

    public void resetWeeklyPoints() {
        List<UserPoints> allUserPoints = userPointsRepository.findAll();
        for (UserPoints userPoints : allUserPoints) {
            userPoints.setWeeklyPoints(0);
            userPointsRepository.save(userPoints);
        }
    }

    public void resetMonthlyPoints() {
        List<UserPoints> allUserPoints = userPointsRepository.findAll();
        for (UserPoints userPoints : allUserPoints) {
            userPoints.setMonthlyPoints(0);
            userPointsRepository.save(userPoints);
        }
    }
}
