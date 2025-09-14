package com.eduverse.lms.service;

import com.eduverse.lms.entity.CalendarEvent;
import com.eduverse.lms.entity.EventType;
import com.eduverse.lms.repository.CalendarEventRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class CalendarEventService {

    @Autowired
    private CalendarEventRepository calendarEventRepository;

    public List<CalendarEvent> getAllEvents() {
        return calendarEventRepository.findAll();
    }

    public Optional<CalendarEvent> getEventById(Long id) {
        return calendarEventRepository.findById(id);
    }

    public CalendarEvent createEvent(CalendarEvent event) {
        return calendarEventRepository.save(event);
    }

    public CalendarEvent updateEvent(Long id, CalendarEvent eventDetails) {
        CalendarEvent event = calendarEventRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Event not found with id: " + id));

        event.setTitle(eventDetails.getTitle());
        event.setDescription(eventDetails.getDescription());
        event.setEventType(eventDetails.getEventType());
        event.setStartTime(eventDetails.getStartTime());
        event.setEndTime(eventDetails.getEndTime());
        event.setIsAllDay(eventDetails.getIsAllDay());
        event.setLocation(eventDetails.getLocation());

        return calendarEventRepository.save(event);
    }

    public void deleteEvent(Long id) {
        calendarEventRepository.deleteById(id);
    }

    public List<CalendarEvent> getEventsByClass(Long classId) {
        return calendarEventRepository.findByClassBatchId(classId);
    }

    public List<CalendarEvent> getEventsBetweenDates(LocalDateTime startDate, LocalDateTime endDate) {
        return calendarEventRepository.findEventsBetweenDates(startDate, endDate);
    }

    public List<CalendarEvent> getUserEventsBetweenDates(Long userId, LocalDateTime startDate, LocalDateTime endDate) {
        return calendarEventRepository.findUserEventsBetweenDates(userId, startDate, endDate);
    }

    public List<CalendarEvent> getEventsByTypeAndDateRange(EventType eventType, LocalDateTime startDate, LocalDateTime endDate) {
        return calendarEventRepository.findByEventTypeAndStartTimeBetween(eventType, startDate, endDate);
    }
}
