package com.eduverse.lms.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDateTime;

@Entity
@Table(name = "curriculum_alignments")
public class CurriculumAlignment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private CurriculumStandard standard;

    @NotBlank
    @Size(max = 100)
    @Column(name = "standard_code", nullable = false)
    private String standardCode;

    @NotBlank
    @Size(max = 500)
    @Column(name = "standard_description", nullable = false)
    private String standardDescription;

    @Size(max = 50)
    @Column(name = "grade_level")
    private String gradeLevel;

    @Size(max = 100)
    @Column(name = "subject_area")
    private String subjectArea;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "content_id", nullable = false)
    private Content content;

    @Column(name = "alignment_strength")
    private Integer alignmentStrength; // 1-5 scale

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }

    // Constructors
    public CurriculumAlignment() {}

    public CurriculumAlignment(CurriculumStandard standard, String standardCode, 
                             String standardDescription, Content content) {
        this.standard = standard;
        this.standardCode = standardCode;
        this.standardDescription = standardDescription;
        this.content = content;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public CurriculumStandard getStandard() {
        return standard;
    }

    public void setStandard(CurriculumStandard standard) {
        this.standard = standard;
    }

    public String getStandardCode() {
        return standardCode;
    }

    public void setStandardCode(String standardCode) {
        this.standardCode = standardCode;
    }

    public String getStandardDescription() {
        return standardDescription;
    }

    public void setStandardDescription(String standardDescription) {
        this.standardDescription = standardDescription;
    }

    public String getGradeLevel() {
        return gradeLevel;
    }

    public void setGradeLevel(String gradeLevel) {
        this.gradeLevel = gradeLevel;
    }

    public String getSubjectArea() {
        return subjectArea;
    }

    public void setSubjectArea(String subjectArea) {
        this.subjectArea = subjectArea;
    }

    public Content getContent() {
        return content;
    }

    public void setContent(Content content) {
        this.content = content;
    }

    public Integer getAlignmentStrength() {
        return alignmentStrength;
    }

    public void setAlignmentStrength(Integer alignmentStrength) {
        this.alignmentStrength = alignmentStrength;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
