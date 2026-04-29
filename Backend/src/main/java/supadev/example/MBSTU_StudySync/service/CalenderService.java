package supadev.example.MBSTU_StudySync.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import supadev.example.MBSTU_StudySync.model.Calender;
import supadev.example.MBSTU_StudySync.repo.CalenderRepository;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class CalenderService {

    private final CalenderRepository calenderRepository;

    @Autowired
    public CalenderService(CalenderRepository calenderRepository) {
        this.calenderRepository = calenderRepository;
    }

    // helper to normalize event values coming from JSON (List or single value)
    private List<String> normalizeEventList(Object value) {
        if (value == null) return null;
        if (value instanceof List<?> raw) {
            List<String> out = new ArrayList<>();
            for (Object o : raw) {
                if (o == null) continue;
                String s = String.valueOf(o).trim();
                if (!s.isEmpty()) out.add(s);
            }
            return out.isEmpty() ? null : out;
        } else {
            String s = String.valueOf(value).trim();
            return s.isEmpty() ? null : List.of(s);
        }
    }

    @Transactional
    public Calender createCalender(Calender calender) {
        // Ignore any client-supplied id for creates to avoid identity/merge conflicts
        try {
            calender.setId(null);
        } catch (Exception ignored) {
            // If model changes or no setter, ignore — proceed to save
        }
        return calenderRepository.save(calender);
    }

    public List<Calender> getAllCalenders() {
        return calenderRepository.findAll();
    }

    public Optional<Calender> getCalenderById(Long id) {
        return calenderRepository.findById(id);
    }

    public List<Calender> getCalendersByCreaterId(String createrId) {
        return calenderRepository.findByCreaterId(createrId);
    }

    // Return CreatorEvents DTO grouped by date for a given createrId (preserves existing logic)
    public supadev.example.MBSTU_StudySync.model.CreatorEvents getGroupedEventsByCreaterId(String createrId) {
        List<Calender> list = calenderRepository.findByCreaterId(createrId);
        // group by date
        java.util.Map<java.time.LocalDate, java.util.List<Calender>> grouped = new java.util.HashMap<>();
        for (Calender c : list) {
            grouped.computeIfAbsent(c.getDate(), k -> new java.util.ArrayList<>()).add(c);
        }
        java.util.List<supadev.example.MBSTU_StudySync.model.EventByDate> events = new java.util.ArrayList<>();
        for (java.util.Map.Entry<java.time.LocalDate, java.util.List<Calender>> e : grouped.entrySet()) {
            java.time.LocalDate date = e.getKey();
            java.util.List<String> eventStrings = new java.util.ArrayList<>();
            for (Calender c : e.getValue()) {
                if (c.getEvents() != null) {
                    eventStrings.addAll(c.getEvents());
                }
            }
            events.add(new supadev.example.MBSTU_StudySync.model.EventByDate(date, eventStrings));
        }
        return new supadev.example.MBSTU_StudySync.model.CreatorEvents(createrId, events);
    }

    @Transactional
    public Calender updateCalender(Long id, Calender updatedCalender) {
        return calenderRepository.findById(id)
                .map(existing -> {
                    // update events list, date and createrId
                    existing.setEvents(updatedCalender.getEvents());
                    existing.setDate(updatedCalender.getDate());
                    existing.setCreaterId(updatedCalender.getCreaterId());
                    return calenderRepository.save(existing);
                })
                .orElseThrow(() -> new RuntimeException("Calender not found with id: " + id));
    }

    @Transactional
    public Calender patchCalender(Long id, Map<String, Object> updates) {
        Optional<Calender> optionalCalender = calenderRepository.findById(id);
        if (optionalCalender.isEmpty()) {
            throw new RuntimeException("Calender not found with id: " + id);
        }

        Calender calender = optionalCalender.get();

        // only support specific fields: events/date/createrId (accept both 'event' and 'events')
        for (Map.Entry<String, Object> e : updates.entrySet()) {
            String key = e.getKey();
            Object value = e.getValue();
            if ("id".equalsIgnoreCase(key)) continue;
            if ("events".equalsIgnoreCase(key) || "event".equalsIgnoreCase(key)) {
                List<String> ev = normalizeEventList(value);
                calender.setEvents(ev);
            } else if ("date".equalsIgnoreCase(key) && value instanceof String) {
                calender.setDate(LocalDate.parse((String) value));
            } else if ("createrId".equalsIgnoreCase(key) || "createrid".equalsIgnoreCase(key)) {
                calender.setCreaterId(String.valueOf(value));
            }
        }

        return calenderRepository.save(calender);
    }

    @Transactional
    public void deleteCalender(Long id) {
        if (!calenderRepository.existsById(id)) {
            throw new RuntimeException("Calender not found with id: " + id);
        }
        calenderRepository.deleteById(id);
    }

    public void deleteCalendersByCreaterId(String createrId) {
        List<Calender> toDelete = calenderRepository.findByCreaterId(createrId);
        calenderRepository.deleteAll(toDelete);
    }

    // Patch calendars by creator id using allowed update keys
    @Transactional
    public int patchCalendersByCreaterId(String createrId, Map<String, Object> updates) {
        List<Calender> list = calenderRepository.findByCreaterId(createrId);
        if (list.isEmpty()) return 0;

        for (Calender calender : list) {
            for (Map.Entry<String, Object> e : updates.entrySet()) {
                String key = e.getKey();
                Object value = e.getValue();
                if ("id".equalsIgnoreCase(key)) continue;
                if ("events".equalsIgnoreCase(key) || "event".equalsIgnoreCase(key)) {
                    calender.setEvents(normalizeEventList(value));
                } else if ("date".equalsIgnoreCase(key) && value instanceof String) {
                    calender.setDate(LocalDate.parse((String) value));
                } else if ("createrId".equalsIgnoreCase(key) || "createrid".equalsIgnoreCase(key)) {
                    calender.setCreaterId(String.valueOf(value));
                }
            }
        }

        calenderRepository.saveAll(list);
        return list.size();
    }

        /**
         * Save a list of Calender entities. Convenience wrapper used by controller-level batch updates.
         */
        @Transactional
        public List<Calender> saveAll(List<Calender> calenders) {
            return calenderRepository.saveAll(calenders);
        }
}
