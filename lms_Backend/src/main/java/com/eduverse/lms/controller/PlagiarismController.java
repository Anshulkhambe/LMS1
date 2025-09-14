package com.eduverse.lms.controller;

import com.eduverse.lms.entity.PlagiarismCheck;
import com.eduverse.lms.service.PlagiarismService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/plagiarism")
@CrossOrigin(origins = "*", maxAge = 3600)
public class PlagiarismController {

    @Autowired
    private PlagiarismService plagiarismService;

    @GetMapping
    public ResponseEntity<List<PlagiarismCheck>> getAllChecks() {
        List<PlagiarismCheck> checks = plagiarismService.getAllChecks();
        return ResponseEntity.ok(checks);
    }

    @GetMapping("/{id}")
    public ResponseEntity<PlagiarismCheck> getCheckById(@PathVariable Long id) {
        return plagiarismService.getCheckById(id)
                .map(check -> ResponseEntity.ok().body(check))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<PlagiarismCheck>> getChecksByUser(@PathVariable Long userId) {
        List<PlagiarismCheck> checks = plagiarismService.getChecksByUser(userId);
        return ResponseEntity.ok(checks);
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<PlagiarismCheck>> getChecksByStatus(@PathVariable PlagiarismCheck.PlagiarismStatus status) {
        List<PlagiarismCheck> checks = plagiarismService.getChecksByStatus(status);
        return ResponseEntity.ok(checks);
    }

    @GetMapping("/high-similarity")
    public ResponseEntity<List<PlagiarismCheck>> getHighSimilarityChecks(@RequestParam(defaultValue = "70.0") Double threshold) {
        List<PlagiarismCheck> checks = plagiarismService.getHighSimilarityChecks(threshold);
        return ResponseEntity.ok(checks);
    }

    @PostMapping("/check")
    public ResponseEntity<PlagiarismCheck> createPlagiarismCheck(
            @RequestParam("text") String text,
            @RequestParam("userId") Long userId) {
        
        try {
            PlagiarismCheck check = plagiarismService.createCheck(text, userId);
            return ResponseEntity.status(HttpStatus.CREATED).body(check);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @PostMapping("/{id}/process")
    public ResponseEntity<PlagiarismCheck> processPlagiarismCheck(@PathVariable Long id) {
        try {
            PlagiarismCheck processedCheck = plagiarismService.processPlagiarismCheck(id);
            return ResponseEntity.ok(processedCheck);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deletePlagiarismCheck(@PathVariable Long id) {
        plagiarismService.deletePlagiarismCheck(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/content/{contentId}")
    public ResponseEntity<List<PlagiarismCheck>> getChecksByContent(@PathVariable Long contentId) {
        List<PlagiarismCheck> checks = plagiarismService.getChecksByContent(contentId);
        return ResponseEntity.ok(checks);
    }
}
