package com.eduverse.lms.controller;

import com.eduverse.lms.entity.DiscussionForum;
import com.eduverse.lms.entity.ForumPost;
import com.eduverse.lms.service.DiscussionForumService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/forums")
@CrossOrigin(origins = "*")
public class DiscussionForumController {

    @Autowired
    private DiscussionForumService forumService;

    @GetMapping
    public ResponseEntity<List<DiscussionForum>> getAllForums() {
        return ResponseEntity.ok(forumService.getAllForums());
    }

    @GetMapping("/{id}")
    public ResponseEntity<DiscussionForum> getForumById(@PathVariable Long id) {
        return forumService.getForumById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/class/{classId}")
    public ResponseEntity<List<DiscussionForum>> getForumsByClass(@PathVariable Long classId) {
        return ResponseEntity.ok(forumService.getForumsByClass(classId));
    }

    @GetMapping("/tenant/{tenantId}")
    public ResponseEntity<List<DiscussionForum>> getForumsByTenant(@PathVariable Long tenantId) {
        return ResponseEntity.ok(forumService.getForumsByTenant(tenantId));
    }

    @GetMapping("/search")
    public ResponseEntity<List<DiscussionForum>> searchForums(@RequestParam String term) {
        return ResponseEntity.ok(forumService.searchForums(term));
    }

    @PostMapping
    public ResponseEntity<DiscussionForum> createForum(@RequestBody DiscussionForum forum) {
        return ResponseEntity.ok(forumService.createForum(forum));
    }

    @PostMapping("/class/{classId}")
    public ResponseEntity<DiscussionForum> createForumForClass(
            @PathVariable Long classId,
            @RequestParam String title,
            @RequestParam String description,
            @RequestParam Long creatorId) {
        return ResponseEntity.ok(forumService.createForumForClass(classId, title, description, creatorId));
    }

    @PutMapping("/{id}")
    public ResponseEntity<DiscussionForum> updateForum(@PathVariable Long id, @RequestBody DiscussionForum forum) {
        return ResponseEntity.ok(forumService.updateForum(id, forum));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteForum(@PathVariable Long id) {
        forumService.deleteForum(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{forumId}/posts")
    public ResponseEntity<ForumPost> createPost(
            @PathVariable Long forumId,
            @RequestParam String content,
            @RequestParam Long authorId,
            @RequestParam(required = false) Long parentPostId) {
        return ResponseEntity.ok(forumService.createPost(forumId, content, authorId, parentPostId));
    }

    @PostMapping("/posts/{postId}/like")
    public ResponseEntity<ForumPost> likePost(@PathVariable Long postId) {
        return ResponseEntity.ok(forumService.likePost(postId));
    }
}
