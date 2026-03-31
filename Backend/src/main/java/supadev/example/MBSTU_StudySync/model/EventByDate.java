package supadev.example.MBSTU_StudySync.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class EventByDate {
    @JsonProperty("Date")
    private LocalDate date;

    // JSON uses 'event' (singular) containing a list of event strings for that date
    @JsonProperty("event")
    private List<String> event;
}
