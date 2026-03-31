package supadev.example.MBSTU_StudySync.model;

import com.fasterxml.jackson.annotation.JsonAlias;
import jakarta.persistence.Convert;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Column;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;
import java.util.List;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor


public class Calender {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
        private Long id;

        @JsonAlias({"event","events"})
        @Convert(converter = ListToStringConverter.class)
        @Column(name = "events", columnDefinition = "text")
        private List<String> events;

        private LocalDate date;
        private String createrId;
}
