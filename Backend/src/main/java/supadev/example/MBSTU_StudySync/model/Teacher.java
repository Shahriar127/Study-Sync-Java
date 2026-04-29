package supadev.example.MBSTU_StudySync.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Entity
@Table(name = "teachers")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Teacher {
        @Id
        @Column(name = "teachers_id", length = 10)
        private String teachersId;
        @Column(name = "teachers_name")
        private String teachersName;
        @Column(unique = true)
        private String phone;
        @Column(unique = true)
        private String email;
        private String department;
        private String address;
        @Column(name = "profile_path")
        private String profilePath;

//        @Column(name = "profile_picture")
//        private String profilePicture;
}
