package com.eduverse.lms.controller;

import com.eduverse.lms.entity.LearningPath;
import com.eduverse.lms.entity.UserLearningPathProgress;
import com.eduverse.lms.service.LearningPathService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/learning-paths")
@CrossOrigin(origins = "*")
public class LearningPathController {

    @Autowired
    private LearningPathService learningPathService;

    @GetMapping
    public ResponseEntity<List<LearningPath>> getAllLearningPaths() {
        return ResponseEntity.ok(learningPathService.getAllLearningPaths());
    }

    @GetMapping("/{id}")
    public ResponseEntity<LearningPath> getLearningPathById(@PathVariable Long id) {
        return learningPathService.getLearningPathById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/tenant/{tenantId}")
    public ResponseEntity<List<LearningPath>> getLearningPathsByTenant(@PathVariable Long tenantId) {
        return ResponseEntity.ok(learningPathService.getLearningPathsByTenant(tenantId));
    }

    @GetMapping("/search")
    public ResponseEntity<List<LearningPath>> searchLearningPaths(@RequestParam String term) {
        return ResponseEntity.ok(learningPathService.searchLearningPaths(term));
    }

    @PostMapping
    public ResponseEntity<LearningPath> createLearningPath(@RequestBody LearningPath learningPath) {
        return ResponseEntity.ok(learningPathService.createLearningPath(learningPath));
    }

    @PutMapping("/{id}")
    public ResponseEntity<LearningPath> updateLearningPath(@PathVariable Long id, @RequestBody LearningPath learningPath) {
        return ResponseEntity.ok(learningPathService.updateLearningPath(id, learningPath));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteLearningPath(@PathVariable Long id) {
        learningPathService.deleteLearningPath(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{pathId}/steps")
    public ResponseEntity<LearningPath> addStepToPath(
            @PathVariable Long pathId,
            @RequestParam Long contentId,
            @RequestParam Integer sequenceOrder,
            @RequestParam(required = false) String instructions) {
        return ResponseEntity.ok(learningPathService.addStepToPath(pathId, contentId, sequenceOrder, instructions));
    }

    @PostMapping("/{pathId}/start")
    public ResponseEntity<UserLearningPathProgress> startLearningPath(
            @PathVariable Long pathId,
            @RequestParam Long userId) {
        return ResponseEntity.ok(learningPathService.startLearningPath(userId, pathId));
    }

    @PutMapping("/{pathId}/progress")
    public ResponseEntity<UserLearningPathProgress> updateProgress(
            @PathVariable Long pathId,
            @RequestParam Long userId,
            @RequestParam Long completedStepId) {
        return ResponseEntity.ok(learningPathService.updateProgress(userId, pathId, completedStepId));
    }
}
