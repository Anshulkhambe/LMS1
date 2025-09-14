package com.eduverse.lms.controller;

import com.eduverse.lms.entity.Badge;
import com.eduverse.lms.entity.UserPoints;
import com.eduverse.lms.service.GamificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/gamification")
@CrossOrigin(origins = "*")
public class GamificationController {

    @Autowired
    private GamificationService gamificationService;

    @GetMapping("/points/{userId}")
    public ResponseEntity<UserPoints> getUserPoints(@PathVariable Long userId) {
        return ResponseEntity.ok(gamificationService.getUserPoints(userId));
    }

    @PostMapping("/points/{userId}")
    public ResponseEntity<UserPoints> addPoints(
            @PathVariable Long userId,
            @RequestParam Integer points,
            @RequestParam(required = false) String reason) {
        return ResponseEntity.ok(gamificationService.addPoints(userId, points, reason));
    }

    @GetMapping("/leaderboard")
    public ResponseEntity<List<UserPoints>> getLeaderboard(@RequestParam(required = false) Long tenantId) {
        return ResponseEntity.ok(gamificationService.getLeaderboard(tenantId));
    }

    @GetMapping("/leaderboard/weekly")
    public ResponseEntity<List<UserPoints>> getWeeklyLeaderboard() {
        return ResponseEntity.ok(gamificationService.getWeeklyLeaderboard());
    }

    @GetMapping("/badges")
    public ResponseEntity<List<Badge>> getAllBadges(@RequestParam(required = false) Long tenantId) {
        return ResponseEntity.ok(gamificationService.getActiveBadges(tenantId));
    }

    @PostMapping("/badges")
    public ResponseEntity<Badge> createBadge(@RequestBody Badge badge) {
        return ResponseEntity.ok(gamificationService.createBadge(badge));
    }

    @PostMapping("/reset/weekly")
    public ResponseEntity<Void> resetWeeklyPoints() {
        gamificationService.resetWeeklyPoints();
        return ResponseEntity.ok().build();
    }

    @PostMapping("/reset/monthly")
    public ResponseEntity<Void> resetMonthlyPoints() {
        gamificationService.resetMonthlyPoints();
        return ResponseEntity.ok().build();
    }
}
