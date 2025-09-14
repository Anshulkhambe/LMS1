package com.eduverse.lms.service;

import com.eduverse.lms.entity.*;
import com.eduverse.lms.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class DiscussionForumService {

    @Autowired
    private DiscussionForumRepository forumRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private ClassBatchRepository classBatchRepository;

    public List<DiscussionForum> getAllForums() {
        return forumRepository.findAll();
    }

    public Optional<DiscussionForum> getForumById(Long id) {
        return forumRepository.findById(id);
    }

    public List<DiscussionForum> getForumsByClass(Long classId) {
        return forumRepository.findByClassBatchId(classId);
    }

    public List<DiscussionForum> getForumsByTenant(Long tenantId) {
        return forumRepository.findByTenantId(tenantId);
    }

    public List<DiscussionForum> searchForums(String searchTerm) {
        return forumRepository.searchByTitleOrDescription(searchTerm);
    }

    public DiscussionForum createForum(DiscussionForum forum) {
        return forumRepository.save(forum);
    }

    public DiscussionForum createForumForClass(Long classId, String title, String description, Long creatorId) {
        ClassBatch classBatch = classBatchRepository.findById(classId)
                .orElseThrow(() -> new RuntimeException("Class not found"));
        
        User creator = userRepository.findById(creatorId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        DiscussionForum forum = new DiscussionForum(title, description, creator);
        forum.setClassBatch(classBatch);
        forum.setTenant(classBatch.getTenantId());
        
        return forumRepository.save(forum);
    }

    public DiscussionForum updateForum(Long id, DiscussionForum forumDetails) {
        return forumRepository.findById(id)
                .map(forum -> {
                    forum.setTitle(forumDetails.getTitle());
                    forum.setDescription(forumDetails.getDescription());
                    forum.setIsActive(forumDetails.getIsActive());
                    forum.setIsModerated(forumDetails.getIsModerated());
                    return forumRepository.save(forum);
                })
                .orElseThrow(() -> new RuntimeException("Forum not found with id: " + id));
    }

    public void deleteForum(Long id) {
        forumRepository.deleteById(id);
    }

    public ForumPost createPost(Long forumId, String content, Long authorId, Long parentPostId) {
        DiscussionForum forum = forumRepository.findById(forumId)
                .orElseThrow(() -> new RuntimeException("Forum not found"));
        
        User author = userRepository.findById(authorId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        ForumPost post = new ForumPost(content, forum, author);
        
        if (parentPostId != null) {
            // This is a reply to another post
            ForumPost parentPost = forum.getPosts().stream()
                    .filter(p -> p.getId().equals(parentPostId))
                    .findFirst()
                    .orElseThrow(() -> new RuntimeException("Parent post not found"));
            post.setParentPost(parentPost);
        }

        forum.getPosts().add(post);
        forumRepository.save(forum);
        
        return post;
    }

    public ForumPost likePost(Long postId) {
        // Find the post in any forum
        Optional<DiscussionForum> forumWithPost = forumRepository.findAll().stream()
                .filter(forum -> forum.getPosts().stream().anyMatch(post -> post.getId().equals(postId)))
                .findFirst();
        
        if (forumWithPost.isPresent()) {
            ForumPost post = forumWithPost.get().getPosts().stream()
                    .filter(p -> p.getId().equals(postId))
                    .findFirst()
                    .orElseThrow(() -> new RuntimeException("Post not found"));
            
            post.setLikesCount(post.getLikesCount() + 1);
            forumRepository.save(forumWithPost.get());
            return post;
        }
        
        throw new RuntimeException("Post not found");
    }
}
