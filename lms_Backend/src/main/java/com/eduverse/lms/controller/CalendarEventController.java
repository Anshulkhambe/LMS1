package com.eduverse.lms.controller;

import com.eduverse.lms.entity.CalendarEvent;
import com.eduverse.lms.entity.EventType;
import com.eduverse.lms.service.CalendarEventService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/calendar")
@CrossOrigin(origins = "*", maxAge = 3600)
public class CalendarEventController {

    @Autowired
    private CalendarEventService calendarEventService;

    @GetMapping
    public ResponseEntity<List<CalendarEvent>> getAllEvents() {
        List<CalendarEvent> events = calendarEventService.getAllEvents();
        return ResponseEntity.ok(events);
    }

    @GetMapping("/{id}")
    public ResponseEntity<CalendarEvent> getEventById(@PathVariable Long id) {
        return calendarEventService.getEventById(id)
                .map(event -> ResponseEntity.ok().body(event))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<CalendarEvent> createEvent(@RequestBody CalendarEvent event) {
        CalendarEvent createdEvent = calendarEventService.createEvent(event);
        return ResponseEntity.ok(createdEvent);
    }

    @PutMapping("/{id}")
    public ResponseEntity<CalendarEvent> updateEvent(@PathVariable Long id, @RequestBody CalendarEvent eventDetails) {
        try {
            CalendarEvent updatedEvent = calendarEventService.updateEvent(id, eventDetails);
            return ResponseEntity.ok(updatedEvent);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteEvent(@PathVariable Long id) {
        try {
            calendarEventService.deleteEvent(id);
            return ResponseEntity.ok().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/class/{classId}")
    public ResponseEntity<List<CalendarEvent>> getEventsByClass(@PathVariable Long classId) {
        List<CalendarEvent> events = calendarEventService.getEventsByClass(classId);
        return ResponseEntity.ok(events);
    }

    @GetMapping("/range")
    public ResponseEntity<List<CalendarEvent>> getEventsBetweenDates(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate) {
        List<CalendarEvent> events = calendarEventService.getEventsBetweenDates(startDate, endDate);
        return ResponseEntity.ok(events);
    }

    @GetMapping("/user/{userId}/range")
    public ResponseEntity<List<CalendarEvent>> getUserEventsBetweenDates(
            @PathVariable Long userId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate) {
        List<CalendarEvent> events = calendarEventService.getUserEventsBetweenDates(userId, startDate, endDate);
        return ResponseEntity.ok(events);
    }

    @GetMapping("/type/{eventType}/range")
    public ResponseEntity<List<CalendarEvent>> getEventsByTypeAndDateRange(
            @PathVariable EventType eventType,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate) {
        List<CalendarEvent> events = calendarEventService.getEventsByTypeAndDateRange(eventType, startDate, endDate);
        return ResponseEntity.ok(events);
    }
}
