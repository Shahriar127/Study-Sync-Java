package supadev.example.MBSTU_StudySync.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import supadev.example.MBSTU_StudySync.model.ProfilePictureUpload;

public interface ProfilePictureUploadRepository extends JpaRepository<ProfilePictureUpload, String> {
}
