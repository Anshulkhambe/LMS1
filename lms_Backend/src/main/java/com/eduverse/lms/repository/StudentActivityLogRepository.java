package com.eduverse.lms.repository;

import com.eduverse.lms.entity.StudentActivityLog;
import com.eduverse.lms.entity.ActivityType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface StudentActivityLogRepository extends JpaRepository<StudentActivityLog, Long> {
    
    List<StudentActivityLog> findByStudentIdOrderByActivityTimeDesc(Long studentId);
    
    List<StudentActivityLog> findByStudentIdAndActivityType(Long studentId, ActivityType activityType);
    
    List<StudentActivityLog> findByTenantIdAndActivityTimeBetween(Long tenantId, LocalDateTime startTime, LocalDateTime endTime);
    
    List<StudentActivityLog> findByClassBatchIdAndActivityTimeBetween(Long classId, LocalDateTime startTime, LocalDateTime endTime);
    
    @Query("SELECT sal FROM StudentActivityLog sal WHERE sal.student.id = :studentId AND sal.activityTime >= :since ORDER BY sal.activityTime DESC")
    List<StudentActivityLog> findRecentActivityByStudent(@Param("studentId") Long studentId, @Param("since") LocalDateTime since);
    
    @Query("SELECT COUNT(sal) FROM StudentActivityLog sal WHERE sal.student.id = :studentId AND sal.activityType = :activityType AND sal.activityTime >= :since")
    Long countActivityByStudentAndType(@Param("studentId") Long studentId, @Param("activityType") ActivityType activityType, @Param("since") LocalDateTime since);
    
    @Query("SELECT SUM(sal.timeSpentMinutes) FROM StudentActivityLog sal WHERE sal.student.id = :studentId AND sal.activityTime >= :since")
    Double getTotalTimeSpentByStudent(@Param("studentId") Long studentId, @Param("since") LocalDateTime since);
    
    @Query("SELECT sal.activityType, COUNT(sal) FROM StudentActivityLog sal WHERE sal.tenant.id = :tenantId AND sal.activityTime >= :since GROUP BY sal.activityType")
    List<Object[]> getActivityTypeCountsByTenant(@Param("tenantId") Long tenantId, @Param("since") LocalDateTime since);
    
    @Query("SELECT sal FROM StudentActivityLog sal WHERE sal.classBatch.id = :classId AND sal.activityType = :activityType ORDER BY sal.activityTime DESC")
    List<StudentActivityLog> findClassActivityByType(@Param("classId") Long classId, @Param("activityType") ActivityType activityType);
    
    @Query("SELECT COUNT(sal) FROM StudentActivityLog sal WHERE sal.activityTime >= :since")
    long countByActivityTimestampAfter(@Param("since") LocalDateTime since);
}
