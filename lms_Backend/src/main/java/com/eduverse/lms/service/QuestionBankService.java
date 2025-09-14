package com.eduverse.lms.service;

import com.eduverse.lms.entity.*;
import com.eduverse.lms.repository.QuestionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class QuestionBankService {

    @Autowired
    private QuestionRepository questionRepository;

    // Create a new question
    public Question createQuestion(Question question) {
        return questionRepository.save(question);
    }

    // Get all questions for a tenant
    public List<Question> getQuestionsByTenant(Long tenantId) {
        return questionRepository.findByTenantIdAndIsActiveTrue(tenantId);
    }

    // Get questions by type
    public List<Question> getQuestionsByType(QuestionType questionType, Long tenantId) {
        return questionRepository.findByQuestionTypeAndTenantIdAndIsActiveTrue(questionType, tenantId);
    }

    // Get questions by difficulty
    public List<Question> getQuestionsByDifficulty(DifficultyLevel difficultyLevel, Long tenantId) {
        return questionRepository.findByDifficultyLevelAndTenantIdAndIsActiveTrue(difficultyLevel, tenantId);
    }

    // Search questions
    public Page<Question> searchQuestions(String searchTerm, Long tenantId, Pageable pageable) {
        return questionRepository.searchQuestions(searchTerm, tenantId, pageable);
    }

    // Get questions by tag
    public List<Question> getQuestionsByTag(String tagName, Long tenantId) {
        return questionRepository.findByTagAndTenant(tagName, tenantId);
    }

    // Get random questions for assessment generation
    public List<Question> getRandomQuestions(QuestionType questionType, DifficultyLevel difficultyLevel, 
                                           Long tenantId, Integer limit) {
        return questionRepository.findRandomQuestionsByTypeAndDifficulty(questionType.name(), difficultyLevel.name(), tenantId, limit);
    }

    // Get question by ID
    public Optional<Question> getQuestionById(Long id) {
        return questionRepository.findById(id);
    }

    // Update question
    public Question updateQuestion(Long id, Question updatedQuestion) {
        Optional<Question> existingQuestion = questionRepository.findById(id);
        if (existingQuestion.isPresent()) {
            Question question = existingQuestion.get();
            question.setQuestionText(updatedQuestion.getQuestionText());
            question.setQuestionType(updatedQuestion.getQuestionType());
            question.setDifficultyLevel(updatedQuestion.getDifficultyLevel());
            question.setExplanation(updatedQuestion.getExplanation());
            question.setPoints(updatedQuestion.getPoints());
            question.setTimeLimitSeconds(updatedQuestion.getTimeLimitSeconds());
            return questionRepository.save(question);
        }
        throw new RuntimeException("Question not found with id: " + id);
    }

    // Delete question (soft delete)
    public void deleteQuestion(Long id) {
        Optional<Question> question = questionRepository.findById(id);
        if (question.isPresent()) {
            Question q = question.get();
            q.setIsActive(false);
            questionRepository.save(q);
        } else {
            throw new RuntimeException("Question not found with id: " + id);
        }
    }

    // Get questions by creator
    public List<Question> getQuestionsByCreator(Long creatorId) {
        return questionRepository.findByCreatorIdAndIsActiveTrue(creatorId);
    }

    // Bulk create questions
    public List<Question> createQuestions(List<Question> questions) {
        return questionRepository.saveAll(questions);
    }

    // Get question count by type
    public long getQuestionCountByType(QuestionType questionType, Long tenantId) {
        return questionRepository.findByQuestionTypeAndTenantIdAndIsActiveTrue(questionType, tenantId).size();
    }

    // Get question count by difficulty
    public long getQuestionCountByDifficulty(DifficultyLevel difficultyLevel, Long tenantId) {
        return questionRepository.findByDifficultyLevelAndTenantIdAndIsActiveTrue(difficultyLevel, tenantId).size();
    }
}
