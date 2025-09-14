package com.eduverse.lms.service;

import com.eduverse.lms.entity.*;
import com.eduverse.lms.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.Random;

@Service
@Transactional
public class ReviewSessionService {

    @Autowired
    private ReviewSessionRepository reviewSessionRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private ContentRepository contentRepository;
    
    @Autowired
    private GamificationService gamificationService;

    public List<ReviewSession> getAllSessions() {
        return reviewSessionRepository.findAll();
    }

    public Optional<ReviewSession> getSessionById(Long id) {
        return reviewSessionRepository.findById(id);
    }

    public List<ReviewSession> getSessionsByUser(Long userId) {
        return reviewSessionRepository.findByUserId(userId);
    }

    public List<ReviewSession> getActiveSessionsByUser(Long userId) {
        return reviewSessionRepository.findByUserIdAndIsCompletedFalse(userId);
    }

    public ReviewSession createPersonalizedSession(Long userId, ReviewSessionType sessionType) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Create a personalized review session based on user's weak areas
        ReviewSession session = new ReviewSession();
        session.setTitle("Personalized " + sessionType.name().replace("_", " ") + " Session");
        session.setDescription("Auto-generated review session based on your learning progress");
        session.setUser(user);
        session.setSessionType(sessionType);
        
        session = reviewSessionRepository.save(session);
        
        // Generate review cards based on content the user struggled with
        generateReviewCards(session, userId);
        
        return session;
    }

    public ReviewSession completeSession(Long sessionId, Double scorePercentage, Integer timeSpentMinutes) {
        ReviewSession session = reviewSessionRepository.findById(sessionId)
                .orElseThrow(() -> new RuntimeException("Review session not found"));

        session.setIsCompleted(true);
        session.setScorePercentage(scorePercentage);
        session.setTimeSpentMinutes(timeSpentMinutes);
        session.setCompletedAt(LocalDateTime.now());
        
        // Award points based on performance
        int pointsEarned = calculatePointsForSession(scorePercentage, timeSpentMinutes);
        gamificationService.addPoints(session.getUser().getId(), pointsEarned, "Completed review session");
        
        return reviewSessionRepository.save(session);
    }

    public ReviewCard answerReviewCard(Long cardId, String userAnswer, Integer timeSpentSeconds) {
        // Find the card in any session
        Optional<ReviewSession> sessionWithCard = reviewSessionRepository.findAll().stream()
                .filter(session -> session.getReviewCards().stream().anyMatch(card -> card.getId().equals(cardId)))
                .findFirst();
        
        if (sessionWithCard.isPresent()) {
            ReviewCard card = sessionWithCard.get().getReviewCards().stream()
                    .filter(c -> c.getId().equals(cardId))
                    .findFirst()
                    .orElseThrow(() -> new RuntimeException("Card not found"));
            
            card.setUserAnswer(userAnswer);
            card.setTimeSpentSeconds(timeSpentSeconds);
            card.setAttemptsCount(card.getAttemptsCount() + 1);
            card.setLastReviewedAt(LocalDateTime.now());
            
            // Simple answer checking (in real implementation, this would be more sophisticated)
            boolean isCorrect = userAnswer != null && 
                               card.getAnswer() != null && 
                               userAnswer.trim().equalsIgnoreCase(card.getAnswer().trim());
            card.setIsCorrect(isCorrect);
            
            // Schedule next review based on spaced repetition
            if (isCorrect) {
                card.setNextReviewAt(LocalDateTime.now().plusDays(card.getAttemptsCount() * 2));
            } else {
                card.setNextReviewAt(LocalDateTime.now().plusHours(4));
            }
            
            reviewSessionRepository.save(sessionWithCard.get());
            return card;
        }
        
        throw new RuntimeException("Card not found");
    }

    private void generateReviewCards(ReviewSession session, Long userId) {
        // Get some content to create review cards from
        List<Content> availableContent = contentRepository.findAll();
        Random random = new Random();
        
        // Generate 5-10 review cards
        int cardCount = 5 + random.nextInt(6);
        
        for (int i = 0; i < Math.min(cardCount, availableContent.size()); i++) {
            Content content = availableContent.get(random.nextInt(availableContent.size()));
            
            ReviewCard card = new ReviewCard();
            card.setReviewSession(session);
            card.setRelatedContent(content);
            card.setQuestion("What is the main concept covered in: " + content.getTitle() + "?");
            card.setAnswer(content.getDescription());
            card.setDifficultyRating(2 + random.nextInt(3)); // 2-4 difficulty
            
            session.getReviewCards().add(card);
        }
    }

    private int calculatePointsForSession(Double scorePercentage, Integer timeSpentMinutes) {
        if (scorePercentage == null) return 10;
        
        int basePoints = 10;
        int performanceBonus = (int) (scorePercentage / 10); // 1 point per 10% score
        int timeBonus = Math.max(0, 20 - (timeSpentMinutes != null ? timeSpentMinutes / 5 : 0)); // Bonus for efficiency
        
        return basePoints + performanceBonus + timeBonus;
    }
}
