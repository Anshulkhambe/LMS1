package com.eduverse.lms.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "report_execution")
public class ReportExecution {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "report_id", nullable = false)
    private CustomReport report;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "executed_by")
    private User executedBy;

    @Enumerated(EnumType.STRING)
    @Column(name = "execution_status", nullable = false)
    private ExecutionStatus executionStatus = ExecutionStatus.PENDING;

    @Column(name = "execution_start")
    private LocalDateTime executionStart;

    @Column(name = "execution_end")
    private LocalDateTime executionEnd;

    @Column(name = "execution_time_seconds")
    private Long executionTimeSeconds;

    @Column(name = "rows_generated")
    private Integer rowsGenerated = 0;

    @Column(name = "file_path")
    private String filePath;

    @Column(name = "file_size_bytes")
    private Long fileSizeBytes;

    @Enumerated(EnumType.STRING)
    @Column(name = "output_format")
    private OutputFormat outputFormat = OutputFormat.CSV;

    @Column(name = "error_message", length = 2000)
    private String errorMessage;

    @Column(name = "parameters", length = 2000)
    private String parameters; // JSON string of execution parameters

    @Column(name = "is_scheduled")
    private Boolean isScheduled = false;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        if (executionStart == null) {
            executionStart = LocalDateTime.now();
        }
    }

    // Constructors
    public ReportExecution() {}

    public ReportExecution(CustomReport report, User executedBy) {
        this.report = report;
        this.executedBy = executedBy;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public CustomReport getReport() { return report; }
    public void setReport(CustomReport report) { this.report = report; }

    public User getExecutedBy() { return executedBy; }
    public void setExecutedBy(User executedBy) { this.executedBy = executedBy; }

    public ExecutionStatus getExecutionStatus() { return executionStatus; }
    public void setExecutionStatus(ExecutionStatus executionStatus) { this.executionStatus = executionStatus; }

    public LocalDateTime getExecutionStart() { return executionStart; }
    public void setExecutionStart(LocalDateTime executionStart) { this.executionStart = executionStart; }

    public LocalDateTime getExecutionEnd() { return executionEnd; }
    public void setExecutionEnd(LocalDateTime executionEnd) { this.executionEnd = executionEnd; }

    public Long getExecutionTimeSeconds() { return executionTimeSeconds; }
    public void setExecutionTimeSeconds(Long executionTimeSeconds) { this.executionTimeSeconds = executionTimeSeconds; }

    public Integer getRowsGenerated() { return rowsGenerated; }
    public void setRowsGenerated(Integer rowsGenerated) { this.rowsGenerated = rowsGenerated; }

    public String getFilePath() { return filePath; }
    public void setFilePath(String filePath) { this.filePath = filePath; }

    public Long getFileSizeBytes() { return fileSizeBytes; }
    public void setFileSizeBytes(Long fileSizeBytes) { this.fileSizeBytes = fileSizeBytes; }

    public OutputFormat getOutputFormat() { return outputFormat; }
    public void setOutputFormat(OutputFormat outputFormat) { this.outputFormat = outputFormat; }

    public String getErrorMessage() { return errorMessage; }
    public void setErrorMessage(String errorMessage) { this.errorMessage = errorMessage; }

    public String getParameters() { return parameters; }
    public void setParameters(String parameters) { this.parameters = parameters; }

    public Boolean getIsScheduled() { return isScheduled; }
    public void setIsScheduled(Boolean isScheduled) { this.isScheduled = isScheduled; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
