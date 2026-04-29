package supadev.example.MBSTU_StudySync.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CreatorEvents {
    @JsonProperty("CreaterId")
    private String createrId;

    @JsonProperty("Events")
    private List<EventByDate> events;
}

