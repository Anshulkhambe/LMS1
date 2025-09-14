package com.eduverse.lms.controller;

import com.eduverse.lms.entity.ReviewSession;
import com.eduverse.lms.entity.ReviewCard;
import com.eduverse.lms.entity.ReviewSessionType;
import com.eduverse.lms.service.ReviewSessionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/review-sessions")
@CrossOrigin(origins = "*")
public class ReviewSessionController {

    @Autowired
    private ReviewSessionService reviewSessionService;

    @GetMapping
    public ResponseEntity<List<ReviewSession>> getAllSessions() {
        return ResponseEntity.ok(reviewSessionService.getAllSessions());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ReviewSession> getSessionById(@PathVariable Long id) {
        return reviewSessionService.getSessionById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<ReviewSession>> getSessionsByUser(@PathVariable Long userId) {
        return ResponseEntity.ok(reviewSessionService.getSessionsByUser(userId));
    }

    @GetMapping("/user/{userId}/active")
    public ResponseEntity<List<ReviewSession>> getActiveSessionsByUser(@PathVariable Long userId) {
        return ResponseEntity.ok(reviewSessionService.getActiveSessionsByUser(userId));
    }

    @PostMapping("/personalized")
    public ResponseEntity<ReviewSession> createPersonalizedSession(
            @RequestParam Long userId,
            @RequestParam ReviewSessionType sessionType) {
        return ResponseEntity.ok(reviewSessionService.createPersonalizedSession(userId, sessionType));
    }

    @PutMapping("/{sessionId}/complete")
    public ResponseEntity<ReviewSession> completeSession(
            @PathVariable Long sessionId,
            @RequestParam Double scorePercentage,
            @RequestParam Integer timeSpentMinutes) {
        return ResponseEntity.ok(reviewSessionService.completeSession(sessionId, scorePercentage, timeSpentMinutes));
    }

    @PostMapping("/cards/{cardId}/answer")
    public ResponseEntity<ReviewCard> answerReviewCard(
            @PathVariable Long cardId,
            @RequestParam String userAnswer,
            @RequestParam Integer timeSpentSeconds) {
        return ResponseEntity.ok(reviewSessionService.answerReviewCard(cardId, userAnswer, timeSpentSeconds));
    }
}
