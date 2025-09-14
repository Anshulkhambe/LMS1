package com.eduverse.lms.service;

import com.eduverse.lms.entity.Content;
import com.eduverse.lms.entity.ContentType;
import com.eduverse.lms.entity.ContentTag;
import com.eduverse.lms.entity.User;
import com.eduverse.lms.repository.ContentRepository;
import com.eduverse.lms.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.HashSet;
import java.util.List;
import java.util.Optional;
import java.util.Set;
import java.util.UUID;

@Service
public class ContentService {

    @Autowired
    private ContentRepository contentRepository;
    
    @Autowired
    private UserRepository userRepository;

    private final String uploadDir = "uploads/content/";

    public List<Content> getAllContent() {
        return contentRepository.findAll();
    }

    public Optional<Content> getContentById(Long id) {
        return contentRepository.findById(id);
    }

    public List<Content> getContentByType(ContentType contentType) {
        return contentRepository.findByContentType(contentType);
    }

    public List<Content> getContentByCreator(Long creatorId) {
        return contentRepository.findByCreatorId(creatorId);
    }

    public List<Content> getContentByTenant(Long tenantId) {
        return contentRepository.findByTenantId(tenantId);
    }

    public List<Content> getPublicContent() {
        return contentRepository.findByIsPublicTrue();
    }

    public List<Content> getReusableContent() {
        return contentRepository.findByIsReusableTrue();
    }

    public List<Content> searchContent(String searchTerm) {
        return contentRepository.searchByTitleOrDescription(searchTerm);
    }

    public List<Content> getContentByTag(String tagName) {
        return contentRepository.findByTagName(tagName);
    }

    public List<Content> getContentByClass(Long classId) {
        return contentRepository.findByClassId(classId);
    }

    public Content createContent(Content content) {
        return contentRepository.save(content);
    }

    public Content updateContent(Long id, Content contentDetails) {
        return contentRepository.findById(id)
                .map(content -> {
                    content.setTitle(contentDetails.getTitle());
                    content.setDescription(contentDetails.getDescription());
                    content.setContentType(contentDetails.getContentType());
                    content.setTextContent(contentDetails.getTextContent());
                    content.setIsPublic(contentDetails.getIsPublic());
                    content.setIsReusable(contentDetails.getIsReusable());
                    return contentRepository.save(content);
                })
                .orElseThrow(() -> new RuntimeException("Content not found with id: " + id));
    }

    public void deleteContent(Long id) {
        contentRepository.deleteById(id);
    }

    public Content uploadContent(MultipartFile file, String title, String description, 
                             ContentType contentType, String tags, Boolean isPublic, Boolean isReusable) {
        try {
            if (file == null || file.isEmpty()) {
                throw new IllegalArgumentException("File cannot be empty");
            }
            
            if (title == null || title.trim().isEmpty()) {
                throw new IllegalArgumentException("Title is required");
            }
            
            // Generate unique filename
            String originalFilename = file.getOriginalFilename();
            if (originalFilename == null) {
                throw new IllegalArgumentException("Invalid file");
            }
            
            String fileExtension = originalFilename.contains(".") ? 
                originalFilename.substring(originalFilename.lastIndexOf(".")) : "";
            String uniqueFilename = UUID.randomUUID().toString() + fileExtension;
            
            // Create upload directory if it doesn't exist
            Path uploadPath = Paths.get(uploadDir);
            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }
            
            // Save file to disk
            Path filePath = uploadPath.resolve(uniqueFilename);
            Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);
            
            Content content = new Content();
            content.setTitle(title.trim());
            content.setDescription(description != null ? description.trim() : "");
            content.setContentType(contentType);
            content.setFileName(uniqueFilename);
            content.setFilePath(filePath.toString());
            content.setFileSize(file.getSize());
            content.setMimeType(file.getContentType());
            content.setIsPublic(isPublic != null ? isPublic : false);
            content.setIsReusable(isReusable != null ? isReusable : true);
            
            // Set a default user for now - get first admin user
            Optional<User> defaultUser = userRepository.findAll().stream().findFirst();
            if (defaultUser.isPresent()) {
                content.setCreatedBy(defaultUser.get());
            } else {
                throw new RuntimeException("No users found in system");
            }
            
            // Parse and add tags
            if (tags != null && !tags.trim().isEmpty()) {
                String[] tagArray = tags.split(",");
                Set<ContentTag> contentTags = new HashSet<>();
                for (String tag : tagArray) {
                    String trimmedTag = tag.trim();
                    if (!trimmedTag.isEmpty()) {
                        ContentTag contentTag = new ContentTag();
                        contentTag.setTagName(trimmedTag);
                        contentTag.setContent(content);
                        contentTags.add(contentTag);
                    }
                }
                content.setTags(contentTags);
            }
            
            return contentRepository.save(content);
        } catch (IllegalArgumentException e) {
            throw e;
        } catch (IOException e) {
            throw new RuntimeException("Failed to save file: " + e.getMessage());
        } catch (Exception e) {
            throw new RuntimeException("Failed to upload content: " + e.getMessage());
        }
    }

    public Content createTextContent(String title, String description, String textContent, 
                                   Long creatorId, Long tenantId) {
        if (title == null || title.trim().isEmpty()) {
            throw new IllegalArgumentException("Title is required");
        }
        
        if (textContent == null || textContent.trim().isEmpty()) {
            throw new IllegalArgumentException("Text content is required");
        }
        
        Content content = new Content();
        content.setTitle(title.trim());
        content.setDescription(description != null ? description.trim() : "");
        content.setContentType(ContentType.TEXT);
        content.setTextContent(textContent.trim());

        return contentRepository.save(content);
    }

    public void addTagToContent(Long contentId, String tagName) {
        contentRepository.findById(contentId).ifPresent(content -> {
            ContentTag tag = new ContentTag(tagName, content);
            content.getTags().add(tag);
            contentRepository.save(content);
        });
    }

    public void removeTagFromContent(Long contentId, String tagName) {
        contentRepository.findById(contentId).ifPresent(content -> {
            content.getTags().removeIf(tag -> tag.getTagName().equals(tagName));
            contentRepository.save(content);
        });
    }

    public List<Content> getContentByTenantAndType(Long tenantId, ContentType contentType) {
        return contentRepository.findByTenantIdAndContentType(tenantId, contentType);
    }
}
