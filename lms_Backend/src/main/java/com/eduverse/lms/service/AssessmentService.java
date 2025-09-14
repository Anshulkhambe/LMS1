package com.eduverse.lms.service;

import com.eduverse.lms.entity.*;
import com.eduverse.lms.repository.AssessmentRepository;
import com.eduverse.lms.repository.QuestionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class AssessmentService {

    @Autowired
    private AssessmentRepository assessmentRepository;

    @Autowired
    private QuestionRepository questionRepository;

    @Autowired
    private GamificationService gamificationService;

    // Create assessment
    public Assessment createAssessment(Assessment assessment) {
        // Calculate total points from questions
        Integer totalPoints = assessment.getQuestions().stream()
            .mapToInt(q -> q.getPoints() != null ? q.getPoints() : 1)
            .sum();
        assessment.setTotalPoints(totalPoints);
        
        return assessmentRepository.save(assessment);
    }

    // Get all assessments for tenant
    public List<Assessment> getAssessmentsByTenant(Long tenantId) {
        return assessmentRepository.findByTenantIdAndIsActiveTrue(tenantId);
    }

    // Get assessments by class
    public List<Assessment> getAssessmentsByClass(Long classBatchId) {
        return assessmentRepository.findByClassBatchIdAndIsActiveTrue(classBatchId);
    }

    // Get assessments by type
    public List<Assessment> getAssessmentsByType(AssessmentType assessmentType, Long tenantId) {
        return assessmentRepository.findByAssessmentTypeAndTenantIdAndIsActiveTrue(assessmentType, tenantId);
    }

    // Search assessments
    public Page<Assessment> searchAssessments(String searchTerm, Long tenantId, Pageable pageable) {
        return assessmentRepository.searchAssessments(searchTerm, tenantId, pageable);
    }

    // Get active assessments
    public List<Assessment> getActiveAssessments(Long tenantId) {
        return assessmentRepository.findActiveAssessments(tenantId, LocalDateTime.now());
    }

    // Get expired assessments
    public List<Assessment> getExpiredAssessments(Long tenantId) {
        return assessmentRepository.findExpiredAssessments(tenantId, LocalDateTime.now());
    }

    // Get assessment by ID
    public Optional<Assessment> getAssessmentById(Long id) {
        return assessmentRepository.findById(id);
    }

    // Update assessment
    public Assessment updateAssessment(Long id, Assessment updatedAssessment) {
        Optional<Assessment> existingAssessment = assessmentRepository.findById(id);
        if (existingAssessment.isPresent()) {
            Assessment assessment = existingAssessment.get();
            assessment.setTitle(updatedAssessment.getTitle());
            assessment.setDescription(updatedAssessment.getDescription());
            assessment.setAssessmentType(updatedAssessment.getAssessmentType());
            assessment.setTimeLimitMinutes(updatedAssessment.getTimeLimitMinutes());
            assessment.setMaxAttempts(updatedAssessment.getMaxAttempts());
            assessment.setShuffleQuestions(updatedAssessment.getShuffleQuestions());
            assessment.setShowResultsImmediately(updatedAssessment.getShowResultsImmediately());
            assessment.setPassingScorePercentage(updatedAssessment.getPassingScorePercentage());
            assessment.setStartDate(updatedAssessment.getStartDate());
            assessment.setEndDate(updatedAssessment.getEndDate());
            
            // Recalculate total points if questions changed
            if (updatedAssessment.getQuestions() != null) {
                assessment.setQuestions(updatedAssessment.getQuestions());
                Integer totalPoints = assessment.getQuestions().stream()
                    .mapToInt(q -> q.getPoints() != null ? q.getPoints() : 1)
                    .sum();
                assessment.setTotalPoints(totalPoints);
            }
            
            return assessmentRepository.save(assessment);
        }
        throw new RuntimeException("Assessment not found with id: " + id);
    }

    // Delete assessment (soft delete)
    public void deleteAssessment(Long id) {
        Optional<Assessment> assessment = assessmentRepository.findById(id);
        if (assessment.isPresent()) {
            Assessment a = assessment.get();
            a.setIsActive(false);
            assessmentRepository.save(a);
        } else {
            throw new RuntimeException("Assessment not found with id: " + id);
        }
    }

    // Auto-grade assessment attempt
    public AssessmentAttempt autoGradeAttempt(AssessmentAttempt attempt) {
        int totalPoints = 0;
        int earnedPoints = 0;

        for (UserResponse response : attempt.getResponses()) {
            Question question = response.getQuestion();
            totalPoints += question.getPoints() != null ? question.getPoints() : 1;

            if (isResponseCorrect(response)) {
                response.setIsCorrect(true);
                response.setPointsEarned(question.getPoints() != null ? question.getPoints() : 1);
                earnedPoints += response.getPointsEarned();
            } else {
                response.setIsCorrect(false);
                response.setPointsEarned(0);
            }
            response.setIsAutoGraded(true);
        }

        attempt.setScorePoints(earnedPoints);
        attempt.setScorePercentage(totalPoints > 0 ? (double) earnedPoints / totalPoints * 100 : 0.0);
        attempt.setStatus(AttemptStatus.GRADED);
        attempt.setGradedAt(LocalDateTime.now());
        attempt.setIsAutoGraded(true);

        // Award points for gamification
        if (earnedPoints > 0) {
            gamificationService.addPoints(attempt.getUser().getId(), earnedPoints, 
                "Assessment: " + attempt.getAssessment().getTitle());
        }

        return attempt;
    }

    // Check if response is correct based on question type
    private boolean isResponseCorrect(UserResponse response) {
        Question question = response.getQuestion();
        
        switch (question.getQuestionType()) {
            case MULTIPLE_CHOICE:
                return checkMultipleChoiceAnswer(response);
            case TRUE_FALSE:
                return checkTrueFalseAnswer(response);
            case FILL_IN_BLANKS:
                return checkFillInBlanksAnswer(response);
            case MATCHING:
                return checkMatchingAnswer(response);
            case ESSAY:
            case SHORT_ANSWER:
                // These require manual grading
                return false;
            default:
                return false;
        }
    }

    private boolean checkMultipleChoiceAnswer(UserResponse response) {
        List<QuestionOption> correctOptions = response.getQuestion().getOptions().stream()
            .filter(QuestionOption::getIsCorrect)
            .toList();
        
        return response.getSelectedOptions().size() == correctOptions.size() &&
               response.getSelectedOptions().containsAll(correctOptions);
    }

    private boolean checkTrueFalseAnswer(UserResponse response) {
        List<QuestionAnswer> correctAnswers = response.getQuestion().getAnswers();
        if (correctAnswers.isEmpty()) return false;
        
        String correctAnswer = correctAnswers.get(0).getAnswerText().toLowerCase();
        String userAnswer = response.getResponseText() != null ? response.getResponseText().toLowerCase() : "";
        
        return correctAnswer.equals(userAnswer);
    }

    private boolean checkFillInBlanksAnswer(UserResponse response) {
        List<QuestionAnswer> correctAnswers = response.getQuestion().getAnswers();
        String userAnswer = response.getResponseText() != null ? response.getResponseText().trim() : "";
        
        return correctAnswers.stream().anyMatch(answer -> {
            String correctAnswer = answer.getAnswerText();
            if (answer.getCaseSensitive() != null && !answer.getCaseSensitive()) {
                return correctAnswer.equalsIgnoreCase(userAnswer);
            }
            return correctAnswer.equals(userAnswer);
        });
    }

    private boolean checkMatchingAnswer(UserResponse response) {
        // For matching questions, check if all selected options have correct match pairs
        return response.getSelectedOptions().stream()
            .allMatch(option -> option.getMatchText() != null && 
                     option.getMatchText().equals(response.getResponseText()));
    }

    // Get questions by creator
    public List<Question> getQuestionsByCreator(Long creatorId) {
        return questionRepository.findByCreatorIdAndIsActiveTrue(creatorId);
    }

    // Get random questions for auto-generation
    public List<Question> getRandomQuestions(QuestionType questionType, DifficultyLevel difficultyLevel, 
                                           Long tenantId, Integer count) {
        return questionRepository.findRandomQuestionsByTypeAndDifficulty(questionType.name(), difficultyLevel.name(), tenantId, count);
    }
}
