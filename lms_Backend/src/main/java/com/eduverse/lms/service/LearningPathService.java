package com.eduverse.lms.service;

import com.eduverse.lms.entity.*;
import com.eduverse.lms.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class LearningPathService {

    @Autowired
    private LearningPathRepository learningPathRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private ContentRepository contentRepository;

    public List<LearningPath> getAllLearningPaths() {
        return learningPathRepository.findAll();
    }

    public Optional<LearningPath> getLearningPathById(Long id) {
        return learningPathRepository.findById(id);
    }

    public List<LearningPath> getLearningPathsByTenant(Long tenantId) {
        return learningPathRepository.findByTenantId(tenantId);
    }

    public List<LearningPath> getActiveLearningPaths() {
        return learningPathRepository.findByIsActiveTrue();
    }

    public List<LearningPath> searchLearningPaths(String searchTerm) {
        return learningPathRepository.searchByTitleOrDescription(searchTerm);
    }

    public LearningPath createLearningPath(LearningPath learningPath) {
        return learningPathRepository.save(learningPath);
    }

    public LearningPath updateLearningPath(Long id, LearningPath pathDetails) {
        return learningPathRepository.findById(id)
                .map(path -> {
                    path.setTitle(pathDetails.getTitle());
                    path.setDescription(pathDetails.getDescription());
                    path.setGoal(pathDetails.getGoal());
                    path.setDifficultyLevel(pathDetails.getDifficultyLevel());
                    path.setEstimatedDurationHours(pathDetails.getEstimatedDurationHours());
                    path.setIsActive(pathDetails.getIsActive());
                    return learningPathRepository.save(path);
                })
                .orElseThrow(() -> new RuntimeException("Learning path not found with id: " + id));
    }

    public void deleteLearningPath(Long id) {
        learningPathRepository.deleteById(id);
    }

    public LearningPath addStepToPath(Long pathId, Long contentId, Integer sequenceOrder, String instructions) {
        LearningPath path = learningPathRepository.findById(pathId)
                .orElseThrow(() -> new RuntimeException("Learning path not found"));
        
        Content content = contentRepository.findById(contentId)
                .orElseThrow(() -> new RuntimeException("Content not found"));

        LearningPathStep step = new LearningPathStep(path, content, sequenceOrder);
        step.setInstructions(instructions);
        
        path.getSteps().add(step);
        return learningPathRepository.save(path);
    }

    public UserLearningPathProgress startLearningPath(Long userId, Long pathId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        LearningPath path = learningPathRepository.findById(pathId)
                .orElseThrow(() -> new RuntimeException("Learning path not found"));

        UserLearningPathProgress progress = new UserLearningPathProgress(user, path);
        progress.setStatus(ProgressStatus.IN_PROGRESS);
        progress.setStartedAt(LocalDateTime.now());
        
        if (!path.getSteps().isEmpty()) {
            progress.setCurrentStep(path.getSteps().get(0));
        }
        
        path.getUserProgress().add(progress);
        learningPathRepository.save(path);
        
        return progress;
    }

    public UserLearningPathProgress updateProgress(Long userId, Long pathId, Long completedStepId) {
        LearningPath path = learningPathRepository.findById(pathId)
                .orElseThrow(() -> new RuntimeException("Learning path not found"));

        UserLearningPathProgress progress = path.getUserProgress().stream()
                .filter(p -> p.getUser().getId().equals(userId))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Progress not found"));

        progress.setCompletedSteps(progress.getCompletedSteps() + 1);
        progress.setProgressPercentage((double) progress.getCompletedSteps() / progress.getTotalSteps() * 100);
        progress.setLastAccessedAt(LocalDateTime.now());

        if (progress.getCompletedSteps().equals(progress.getTotalSteps())) {
            progress.setStatus(ProgressStatus.COMPLETED);
            progress.setCompletedAt(LocalDateTime.now());
        }

        return learningPathRepository.save(path).getUserProgress().stream()
                .filter(p -> p.getUser().getId().equals(userId))
                .findFirst()
                .orElse(progress);
    }
}
