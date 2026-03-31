package supadev.example.MBSTU_StudySync.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Document {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;          // primary key

    @Column(unique = true)
    private String uniqueId;    // optional secondary identifier

    private String filename;
    private String url;
    private Long size;

    // New fields
    private String uploaderId;
    @Column(nullable = true)
    private String courseCode;

    // Flags to classify the document
    private boolean isBook;
    private boolean isNote;
    private boolean isQuestion;
    
    @Column(nullable = true)
    private Boolean isProfile;

    // was 'isAddedByTeacher' - renamed to 'addedByTeacher' for conventional Lombok naming
    private boolean addedByTeacher;
}