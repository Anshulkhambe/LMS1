package com.eduverse.lms.service;

import com.eduverse.lms.entity.PlagiarismCheck;
import com.eduverse.lms.entity.PlagiarismMatch;
import com.eduverse.lms.repository.PlagiarismCheckRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class PlagiarismService {

    @Autowired
    private PlagiarismCheckRepository plagiarismCheckRepository;

    public List<PlagiarismCheck> getAllChecks() {
        return plagiarismCheckRepository.findAll();
    }

    public Optional<PlagiarismCheck> getCheckById(Long id) {
        return plagiarismCheckRepository.findById(id);
    }

    public List<PlagiarismCheck> getChecksByUser(Long userId) {
        return plagiarismCheckRepository.findByUserId(userId);
    }

    public List<PlagiarismCheck> getChecksByStatus(PlagiarismCheck.PlagiarismStatus status) {
        return plagiarismCheckRepository.findByStatus(status);
    }

    public List<PlagiarismCheck> getHighSimilarityChecks(Double threshold) {
        return plagiarismCheckRepository.findBySimilarityPercentageGreaterThan(threshold);
    }

    public PlagiarismCheck createCheck(String text, Long userId) {
        if (text == null || text.trim().isEmpty()) {
            throw new IllegalArgumentException("Text content is required for plagiarism check");
        }
        
        if (userId == null) {
            throw new IllegalArgumentException("User ID is required");
        }
        
        String contentHash = generateHash(text.trim());
        
        // Check if content already exists
        Optional<PlagiarismCheck> existingCheck = plagiarismCheckRepository.findByContentHash(contentHash);
        if (existingCheck.isPresent()) {
            return existingCheck.get();
        }
        
        PlagiarismCheck check = new PlagiarismCheck();
        check.setOriginalText(text.trim());
        check.setContentHash(contentHash);
        check.setStatus(PlagiarismCheck.PlagiarismStatus.PENDING);
        
        return plagiarismCheckRepository.save(check);
    }

    public PlagiarismCheck processPlagiarismCheck(Long checkId) {
        return plagiarismCheckRepository.findById(checkId)
                .map(check -> {
                    check.setStatus(PlagiarismCheck.PlagiarismStatus.PROCESSING);
                    plagiarismCheckRepository.save(check);

                    // Simulate plagiarism detection process
                    double similarityScore = simulatePlagiarismDetection(check.getOriginalText());
                    
                    check.setSimilarityPercentage(similarityScore);
                    check.setStatus(PlagiarismCheck.PlagiarismStatus.COMPLETED);
                    check.setCheckedAt(LocalDateTime.now());

                    return plagiarismCheckRepository.save(check);
                })
                .orElseThrow(() -> new RuntimeException("Plagiarism check not found with id: " + checkId));
    }

    private double simulatePlagiarismDetection(String text) {
        // This is a mock implementation
        // In a real system, this would integrate with external plagiarism detection APIs
        // like Turnitin, Copyscape, or custom algorithms
        
        // Simple simulation based on text length and common phrases
        int textLength = text.length();
        double baseSimilarity = Math.random() * 30; // Random base similarity 0-30%
        
        // Check for common academic phrases that might increase similarity
        String[] commonPhrases = {
            "in conclusion", "furthermore", "however", "therefore", 
            "according to", "research shows", "studies indicate"
        };
        
        int phraseCount = 0;
        String lowerText = text.toLowerCase();
        for (String phrase : commonPhrases) {
            if (lowerText.contains(phrase)) {
                phraseCount++;
            }
        }
        
        // Add similarity based on common phrases
        double phraseSimilarity = phraseCount * 2.5;
        
        return Math.min(baseSimilarity + phraseSimilarity, 100.0);
    }

    private String generateHash(String text) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(text.getBytes());
            StringBuilder hexString = new StringBuilder();
            
            for (byte b : hash) {
                String hex = Integer.toHexString(0xff & b);
                if (hex.length() == 1) {
                    hexString.append('0');
                }
                hexString.append(hex);
            }
            
            return hexString.toString();
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException("Error generating hash", e);
        }
    }

    public void deletePlagiarismCheck(Long id) {
        plagiarismCheckRepository.deleteById(id);
    }

    public List<PlagiarismCheck> getChecksByContent(Long contentId) {
        return plagiarismCheckRepository.findByContentId(contentId);
    }
}
