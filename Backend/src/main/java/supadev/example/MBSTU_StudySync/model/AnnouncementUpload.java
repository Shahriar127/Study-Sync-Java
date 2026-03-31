package supadev.example.MBSTU_StudySync.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "AssignmentUploads")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AnnouncementUpload {
    @Id
    private String id;

    private String filename;
    private String url;
    private Long size;
}
