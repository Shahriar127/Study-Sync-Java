package supadev.example.MBSTU_StudySync.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.multipart.MultipartHttpServletRequest;
import org.springframework.web.server.ResponseStatusException;
import supadev.example.MBSTU_StudySync.model.AnnouncementUpload;
import supadev.example.MBSTU_StudySync.service.AnnouncementUploadService;

@RestController
@RequestMapping("/documents/announcement")
public class AnnouncementUploadController {

    private final AnnouncementUploadService announcementUploadService;

    public AnnouncementUploadController(AnnouncementUploadService announcementUploadService) {
        this.announcementUploadService = announcementUploadService;
    }

    @PostMapping(value = "/upload/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> uploadFile(MultipartHttpServletRequest request, @PathVariable String id) throws Exception {
        MultipartFile file = request.getFile("file");
        if (file == null || file.isEmpty()) {
            var it = request.getFileNames();
            if (it.hasNext()) {
                file = request.getFile(it.next());
            }
        }

        if (file == null || file.isEmpty()) {
            // try servlet Parts fallback (when form field name is empty)
            try {
                for (jakarta.servlet.http.Part p : request.getParts()) {
                    if (p.getSubmittedFileName() != null && p.getSize() > 0) {
                        AnnouncementUpload saved = announcementUploadService.uploadFile(p.getInputStream(), p.getSubmittedFileName(), p.getSize(), id);
                        return ResponseEntity.ok(saved);
                    }
                }
            } catch (Exception ex) {
                // fall through to error response below
            }

            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Required part 'file' is not present or is empty. Send a multipart/form-data request with a 'file' part.");
        }

        try {
            AnnouncementUpload saved = announcementUploadService.uploadFile(file, id);
            return ResponseEntity.ok(saved);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Failed to upload file: " + e.getMessage());
        }
    }

    @GetMapping("/{id}")
    public AnnouncementUpload getDocument(@PathVariable String id) {
        return announcementUploadService.getById(id).orElse(null);
    }


    @DeleteMapping("/{id}")
    public String deleteDocument(@PathVariable String id) {
        announcementUploadService.deleteById(id);
        return "Announcement upload with id " + id + " deleted successfully.";
    }
}
