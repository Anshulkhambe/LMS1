package com.eduverse.lms.controller;

import com.eduverse.lms.entity.*;
import com.eduverse.lms.service.QuestionBankService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/question-bank")
@CrossOrigin(origins = "*")
public class QuestionBankController {

    @Autowired
    private QuestionBankService questionBankService;

    @GetMapping
    public ResponseEntity<List<Question>> getAllQuestions(@RequestParam Long tenantId) {
        List<Question> questions = questionBankService.getQuestionsByTenant(tenantId);
        return ResponseEntity.ok(questions);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Question> getQuestionById(@PathVariable Long id) {
        Optional<Question> question = questionBankService.getQuestionById(id);
        return question.map(ResponseEntity::ok)
                      .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/type/{questionType}")
    public ResponseEntity<List<Question>> getQuestionsByType(@PathVariable QuestionType questionType, 
                                                           @RequestParam Long tenantId) {
        List<Question> questions = questionBankService.getQuestionsByType(questionType, tenantId);
        return ResponseEntity.ok(questions);
    }

    @GetMapping("/difficulty/{difficultyLevel}")
    public ResponseEntity<List<Question>> getQuestionsByDifficulty(@PathVariable DifficultyLevel difficultyLevel, 
                                                                 @RequestParam Long tenantId) {
        List<Question> questions = questionBankService.getQuestionsByDifficulty(difficultyLevel, tenantId);
        return ResponseEntity.ok(questions);
    }

    @GetMapping("/search")
    public ResponseEntity<Page<Question>> searchQuestions(@RequestParam String term, 
                                                        @RequestParam Long tenantId,
                                                        @RequestParam(defaultValue = "0") int page,
                                                        @RequestParam(defaultValue = "20") int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<Question> questions = questionBankService.searchQuestions(term, tenantId, pageable);
        return ResponseEntity.ok(questions);
    }

    @GetMapping("/tag/{tagName}")
    public ResponseEntity<List<Question>> getQuestionsByTag(@PathVariable String tagName, 
                                                          @RequestParam Long tenantId) {
        List<Question> questions = questionBankService.getQuestionsByTag(tagName, tenantId);
        return ResponseEntity.ok(questions);
    }

    @GetMapping("/random")
    public ResponseEntity<List<Question>> getRandomQuestions(@RequestParam QuestionType questionType,
                                                           @RequestParam DifficultyLevel difficultyLevel,
                                                           @RequestParam Long tenantId,
                                                           @RequestParam Integer count) {
        List<Question> questions = questionBankService.getRandomQuestions(questionType, difficultyLevel, tenantId, count);
        return ResponseEntity.ok(questions);
    }

    @GetMapping("/creator/{creatorId}")
    public ResponseEntity<List<Question>> getQuestionsByCreator(@PathVariable Long creatorId) {
        List<Question> questions = questionBankService.getQuestionsByCreator(creatorId);
        return ResponseEntity.ok(questions);
    }

    @PostMapping
    public ResponseEntity<Question> createQuestion(@RequestBody Question question) {
        Question createdQuestion = questionBankService.createQuestion(question);
        return ResponseEntity.ok(createdQuestion);
    }

    @PostMapping("/bulk")
    public ResponseEntity<List<Question>> createQuestions(@RequestBody List<Question> questions) {
        List<Question> createdQuestions = questionBankService.createQuestions(questions);
        return ResponseEntity.ok(createdQuestions);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Question> updateQuestion(@PathVariable Long id, @RequestBody Question question) {
        Question updatedQuestion = questionBankService.updateQuestion(id, question);
        return ResponseEntity.ok(updatedQuestion);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteQuestion(@PathVariable Long id) {
        questionBankService.deleteQuestion(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/stats")
    public ResponseEntity<Object> getQuestionStats(@RequestParam Long tenantId) {
        long mcqCount = questionBankService.getQuestionCountByType(QuestionType.MULTIPLE_CHOICE, tenantId);
        long tfCount = questionBankService.getQuestionCountByType(QuestionType.TRUE_FALSE, tenantId);
        long fibCount = questionBankService.getQuestionCountByType(QuestionType.FILL_IN_BLANKS, tenantId);
        long matchingCount = questionBankService.getQuestionCountByType(QuestionType.MATCHING, tenantId);
        long essayCount = questionBankService.getQuestionCountByType(QuestionType.ESSAY, tenantId);
        
        return ResponseEntity.ok(new Object() {
            public final long multipleChoice = mcqCount;
            public final long trueFalse = tfCount;
            public final long fillInBlanks = fibCount;
            public final long matching = matchingCount;
            public final long essay = essayCount;
            public final long total = mcqCount + tfCount + fibCount + matchingCount + essayCount;
        });
    }
}
