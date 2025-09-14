package com.eduverse.lms.repository;

import com.eduverse.lms.entity.CalendarEvent;
import com.eduverse.lms.entity.EventType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface CalendarEventRepository extends JpaRepository<CalendarEvent, Long> {
    List<CalendarEvent> findByClassBatchId(Long classBatchId);
    
    @Query("SELECT e FROM CalendarEvent e WHERE e.startTime >= :startDate AND e.endTime <= :endDate")
    List<CalendarEvent> findEventsBetweenDates(@Param("startDate") LocalDateTime startDate, 
                                               @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT e FROM CalendarEvent e JOIN e.classBatch c JOIN c.students s WHERE s.id = :userId AND e.startTime >= :startDate AND e.endTime <= :endDate")
    List<CalendarEvent> findUserEventsBetweenDates(@Param("userId") Long userId,
                                                   @Param("startDate") LocalDateTime startDate,
                                                   @Param("endDate") LocalDateTime endDate);
    
    List<CalendarEvent> findByEventTypeAndStartTimeBetween(EventType eventType, LocalDateTime startDate, LocalDateTime endDate);
}
