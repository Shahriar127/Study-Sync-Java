package supadev.example.MBSTU_StudySync.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import supadev.example.MBSTU_StudySync.model.AnnouncementUpload;

public interface AnnouncementUploadRepository extends JpaRepository<AnnouncementUpload, String> {
}
