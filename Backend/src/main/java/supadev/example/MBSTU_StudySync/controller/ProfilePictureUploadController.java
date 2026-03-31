package supadev.example.MBSTU_StudySync.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.multipart.MultipartHttpServletRequest;
import supadev.example.MBSTU_StudySync.model.ProfilePictureUpload;
import supadev.example.MBSTU_StudySync.service.ProfilePictureUploadService;

@RestController
@RequestMapping("/documents/profile-picture")
public class ProfilePictureUploadController {

    private final ProfilePictureUploadService profilePictureUploadService;

    public ProfilePictureUploadController(ProfilePictureUploadService profilePictureUploadService) {
        this.profilePictureUploadService = profilePictureUploadService;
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
            try {
                for (jakarta.servlet.http.Part p : request.getParts()) {
                    if (p.getSubmittedFileName() != null && p.getSize() > 0) {
                        ProfilePictureUpload saved = profilePictureUploadService.uploadFile(p.getInputStream(), p.getSubmittedFileName(), p.getSize(), id);
                        return ResponseEntity.ok(saved);
                    }
                }
            } catch (Exception ex) {
                // ignore and return error below
            }

            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Required part 'file' is not present or is empty. Send a multipart/form-data request with a 'file' part.");
        }

        try {
            ProfilePictureUpload saved = profilePictureUploadService.uploadFile(file, id);
            return ResponseEntity.ok(saved);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Failed to upload file: " + e.getMessage());
        }
    }

    @GetMapping("/{id}")
    public ProfilePictureUpload getDocument(@PathVariable String id) {
        return profilePictureUploadService.getById(id).orElse(null);
    }


    @DeleteMapping("/{id}")
    public String deleteDocument(@PathVariable String id) {
        profilePictureUploadService.deleteById(id);
        return "Profile picture with id " + id + " deleted successfully.";
    }
}

