package supadev.example.MBSTU_StudySync.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import supadev.example.MBSTU_StudySync.model.Calender;

import java.util.List;

public interface CalenderRepository extends JpaRepository<Calender, Long> {
    // Find calendars by creator id (string)
    List<Calender> findByCreaterId(String createrId);

    // NOTE: Removed findByEvents / findByEventsContaining because
    // `events` is stored via an AttributeConverter (JSON in a text column)
    // and is not a JPA plural path. Derived queries using 'Containing' on
    // such a field cause repository initialization failure. If you need
    // search-by-event, implement a custom @Query using LIKE or a native query.
}
