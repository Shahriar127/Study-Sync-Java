package supadev.example.MBSTU_StudySync.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import supadev.example.MBSTU_StudySync.model.Calender;
import supadev.example.MBSTU_StudySync.model.CreatorEvents;
import supadev.example.MBSTU_StudySync.service.CalenderService;

@RestController
@RequestMapping("/api/calenders")
public class CalenderController {

    private final CalenderService calenderService;

    @Autowired
    public CalenderController(CalenderService calenderService) {
        this.calenderService = calenderService;
    }

    /** Create a new calendar entry */
    @PostMapping
    public ResponseEntity<Calender> create(@RequestBody Calender calender) {
        // sanitize events list: remove nulls and empty strings, trim strings
        if (calender.getEvents() != null) {
            List<String> events = calender.getEvents();
            events.removeIf(s -> s == null || s.trim().isEmpty());
            events.replaceAll(String::trim);
            calender.setEvents(events);
        }
        Calender created = calenderService.createCalender(calender);
        return ResponseEntity.ok(created);
    }

    /** Get all calendar entries */
    @GetMapping
    public ResponseEntity<List<Calender>> getAll() {
        return ResponseEntity.ok(calenderService.getAllCalenders());
    }

    /** Get grouped events by creator ID */
    @GetMapping("/creator/{createrId}")
    public ResponseEntity<CreatorEvents> getGroupedByCreator(@PathVariable String createrId) {
        CreatorEvents grouped = calenderService.getGroupedEventsByCreaterId(createrId);
        return ResponseEntity.ok(grouped);
    }

    /** ✅ Upsert calendar entry for a specific creator and date
     *  Validates creator IDs match, then updates/creates entry for specific date only */
    @PutMapping("/creator/{createrId}")
    public ResponseEntity<?> upsertByCreatorId(
            @PathVariable String createrId,
            @RequestBody Calender calenderData
    ) {
        // Validate that path createrId matches request body createrId
        if (calenderData.getCreaterId() == null || !createrId.equals(calenderData.getCreaterId())) {
            return ResponseEntity.badRequest().body("Creator ID mismatch: path parameter and request body must match");
        }

        // Validate that date is provided
        if (calenderData.getDate() == null) {
            return ResponseEntity.badRequest().body("Date is required");
        }

        // Sanitize incoming events if present
        if (calenderData.getEvents() != null) {
            calenderData.getEvents().removeIf(s -> s == null || s.trim().isEmpty());
            calenderData.getEvents().replaceAll(String::trim);
        }

        // Find existing calendar entry for this creator and specific date
        List<Calender> allCreatorCalendars = calenderService.getCalendersByCreaterId(createrId);
        Calender existingForDate = null;
        
        if (allCreatorCalendars != null && !allCreatorCalendars.isEmpty()) {
            existingForDate = allCreatorCalendars.stream()
                    .filter(c -> c.getDate() != null && c.getDate().equals(calenderData.getDate()))
                    .findFirst()
                    .orElse(null);
        }

        // If events array is empty after sanitization, delete the entry for this date
        if (calenderData.getEvents() == null || calenderData.getEvents().isEmpty()) {
            if (existingForDate != null) {
                calenderService.deleteCalender(existingForDate.getId());
                return ResponseEntity.ok().body("Calendar entry deleted for date: " + calenderData.getDate());
            }
            return ResponseEntity.ok().body("No calendar entry exists for this date");
        }

        if (existingForDate != null) {
            // Update existing entry for this date using the proper update method
            calenderData.setId(existingForDate.getId()); // Preserve the ID
            Calender updated = calenderService.updateCalender(existingForDate.getId(), calenderData);
            return ResponseEntity.ok(updated);
        } else {
            // Create new entry for this date (other dates remain unchanged)
            Calender toCreate = new Calender();
            toCreate.setCreaterId(createrId);
            toCreate.setEvents(calenderData.getEvents());
            toCreate.setDate(calenderData.getDate());
            Calender created = calenderService.createCalender(toCreate);
            return ResponseEntity.ok(created);
        }
    }

    /** Upsert calendar entry by creatorId included in request body (PUT /api/calenders)
     *  Updates/creates entry for specific date only, preserving other dates */
    @PutMapping
    public ResponseEntity<?> upsertByCreatorInBody(@RequestBody Calender calenderData) {
        if (calenderData == null || calenderData.getCreaterId() == null || calenderData.getCreaterId().isBlank()) {
            return ResponseEntity.badRequest().body("Creator ID is required");
        }
        
        // Validate that date is provided
        if (calenderData.getDate() == null) {
            return ResponseEntity.badRequest().body("Date is required");
        }

        String createrId = calenderData.getCreaterId();

        // Sanitize incoming events if present
        if (calenderData.getEvents() != null) {
            calenderData.getEvents().removeIf(s -> s == null || s.trim().isEmpty());
            calenderData.getEvents().replaceAll(String::trim);
        }

        // Find existing calendar entry for this creator and specific date
        List<Calender> allCreatorCalendars = calenderService.getCalendersByCreaterId(createrId);
        Calender existingForDate = null;
        
        if (allCreatorCalendars != null && !allCreatorCalendars.isEmpty()) {
            existingForDate = allCreatorCalendars.stream()
                    .filter(c -> c.getDate() != null && c.getDate().equals(calenderData.getDate()))
                    .findFirst()
                    .orElse(null);
        }

        // If events array is empty after sanitization, delete the entry for this date
        if (calenderData.getEvents() == null || calenderData.getEvents().isEmpty()) {
            if (existingForDate != null) {
                calenderService.deleteCalender(existingForDate.getId());
                return ResponseEntity.ok().body("Calendar entry deleted for date: " + calenderData.getDate());
            }
            return ResponseEntity.ok().body("No calendar entry exists for this date");
        }

        if (existingForDate != null) {
            // Update existing entry for this date using the proper update method
            calenderData.setId(existingForDate.getId()); // Preserve the ID
            Calender updated = calenderService.updateCalender(existingForDate.getId(), calenderData);
            return ResponseEntity.ok(updated);
        } else {
            // Create new entry for this date (other dates remain unchanged)
            Calender toCreate = new Calender();
            toCreate.setCreaterId(createrId);
            toCreate.setEvents(calenderData.getEvents());
            toCreate.setDate(calenderData.getDate());
            Calender created = calenderService.createCalender(toCreate);
            return ResponseEntity.ok(created);
        }
    }

    /** Optional: Delete all calendars for a specific creator */
    @DeleteMapping("/creator/{createrId}")
    public ResponseEntity<Void> deleteByCreator(@PathVariable String createrId) {
        calenderService.deleteCalendersByCreaterId(createrId);
        return ResponseEntity.noContent().build();
    }
}
