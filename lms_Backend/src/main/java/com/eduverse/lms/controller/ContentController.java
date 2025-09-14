package com.eduverse.lms.controller;

import com.eduverse.lms.entity.Content;
import com.eduverse.lms.entity.ContentType;
import com.eduverse.lms.service.ContentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/content")
@CrossOrigin(origins = "*", maxAge = 3600)
public class ContentController {

    @Autowired
    private ContentService contentService;

    @GetMapping
    public ResponseEntity<List<Content>> getAllContent() {
        List<Content> content = contentService.getAllContent();
        return ResponseEntity.ok(content);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Content> getContentById(@PathVariable Long id) {
        return contentService.getContentById(id)
                .map(content -> ResponseEntity.ok().body(content))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/type/{contentType}")
    public ResponseEntity<List<Content>> getContentByType(@PathVariable ContentType contentType) {
        List<Content> content = contentService.getContentByType(contentType);
        return ResponseEntity.ok(content);
    }

    @GetMapping("/creator/{creatorId}")
    public ResponseEntity<List<Content>> getContentByCreator(@PathVariable Long creatorId) {
        List<Content> content = contentService.getContentByCreator(creatorId);
        return ResponseEntity.ok(content);
    }

    @GetMapping("/tenant/{tenantId}")
    public ResponseEntity<List<Content>> getContentByTenant(@PathVariable Long tenantId) {
        List<Content> content = contentService.getContentByTenant(tenantId);
        return ResponseEntity.ok(content);
    }

    @GetMapping("/public")
    public ResponseEntity<List<Content>> getPublicContent() {
        List<Content> content = contentService.getPublicContent();
        return ResponseEntity.ok(content);
    }

    @GetMapping("/reusable")
    public ResponseEntity<List<Content>> getReusableContent() {
        List<Content> content = contentService.getReusableContent();
        return ResponseEntity.ok(content);
    }

    @GetMapping("/search")
    public ResponseEntity<List<Content>> searchContent(@RequestParam String term) {
        List<Content> content = contentService.searchContent(term);
        return ResponseEntity.ok(content);
    }

    @GetMapping("/tag/{tagName}")
    public ResponseEntity<List<Content>> getContentByTag(@PathVariable String tagName) {
        List<Content> content = contentService.getContentByTag(tagName);
        return ResponseEntity.ok(content);
    }

    @GetMapping("/class/{classId}")
    public ResponseEntity<List<Content>> getContentByClass(@PathVariable Long classId) {
        List<Content> content = contentService.getContentByClass(classId);
        return ResponseEntity.ok(content);
    }

    @PostMapping
    public ResponseEntity<Content> createContent(@RequestBody Content content) {
        Content createdContent = contentService.createContent(content);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdContent);
    }

    @PostMapping("/upload")
    public ResponseEntity<Content> uploadContent(
            @RequestParam("file") MultipartFile file,
            @RequestParam("title") String title,
            @RequestParam("description") String description,
            @RequestParam("contentType") ContentType contentType,
            @RequestParam(value = "tags", required = false) String tags,
            @RequestParam(value = "isPublic", required = false) Boolean isPublic,
            @RequestParam(value = "isReusable", required = false) Boolean isReusable) {
        
        try {
            Content content = contentService.uploadContent(file, title, description, contentType, tags, isPublic, isReusable);
            return ResponseEntity.status(HttpStatus.CREATED).body(content);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @PostMapping("/text")
    public ResponseEntity<Content> createTextContent(@RequestBody TextContentRequest request) {
        try {
            Content content = contentService.createTextContent(
                request.getTitle(), 
                request.getDescription(), 
                request.getTextContent(), 
                request.getCreatorId(), 
                request.getTenantId()
            );
            return ResponseEntity.status(HttpStatus.CREATED).body(content);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    // Inner class for text content request
    public static class TextContentRequest {
        private String title;
        private String description;
        private String textContent;
        private Long creatorId;
        private Long tenantId;
        private String tags;
        private Boolean isPublic;
        private Boolean isReusable;

        // Getters and setters
        public String getTitle() { return title; }
        public void setTitle(String title) { this.title = title; }

        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }

        public String getTextContent() { return textContent; }
        public void setTextContent(String textContent) { this.textContent = textContent; }

        public Long getCreatorId() { return creatorId; }
        public void setCreatorId(Long creatorId) { this.creatorId = creatorId; }

        public Long getTenantId() { return tenantId; }
        public void setTenantId(Long tenantId) { this.tenantId = tenantId; }

        public String getTags() { return tags; }
        public void setTags(String tags) { this.tags = tags; }

        public Boolean getIsPublic() { return isPublic; }
        public void setIsPublic(Boolean isPublic) { this.isPublic = isPublic; }

        public Boolean getIsReusable() { return isReusable; }
        public void setIsReusable(Boolean isReusable) { this.isReusable = isReusable; }
    }

    @PutMapping("/{id}")
    public ResponseEntity<Content> updateContent(@PathVariable Long id, @RequestBody Content contentDetails) {
        try {
            Content updatedContent = contentService.updateContent(id, contentDetails);
            return ResponseEntity.ok(updatedContent);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteContent(@PathVariable Long id) {
        contentService.deleteContent(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{id}/tags")
    public ResponseEntity<?> addTag(@PathVariable Long id, @RequestParam String tagName) {
        contentService.addTagToContent(id, tagName);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{id}/tags")
    public ResponseEntity<?> removeTag(@PathVariable Long id, @RequestParam String tagName) {
        contentService.removeTagFromContent(id, tagName);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/tenant/{tenantId}/type/{contentType}")
    public ResponseEntity<List<Content>> getContentByTenantAndType(
            @PathVariable Long tenantId, 
            @PathVariable ContentType contentType) {
        List<Content> content = contentService.getContentByTenantAndType(tenantId, contentType);
        return ResponseEntity.ok(content);
    }
}
