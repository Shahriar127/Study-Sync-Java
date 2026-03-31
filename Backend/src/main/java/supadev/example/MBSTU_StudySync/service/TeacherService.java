package supadev.example.MBSTU_StudySync.service;

import org.springframework.stereotype.Service;

import supadev.example.MBSTU_StudySync.model.Teacher;
import supadev.example.MBSTU_StudySync.repo.TeacherRepository;

//import java.io.IOException;
//import java.util.Optional;

@Service
public class TeacherService {
    private final TeacherRepository teacherRepository;
    @SuppressWarnings("unused")
    private final S3Service s3Service;

    public TeacherService(TeacherRepository teacherRepository, S3Service s3Service) {
        this.teacherRepository = teacherRepository;
        this.s3Service = s3Service;
    }

    public Teacher createTeacher(Teacher teacher) {
        // Normalize phone: trim and convert empty strings to null to avoid unique constraint
        if (teacher.getPhone() != null) {
            String p = teacher.getPhone().trim();
            teacher.setPhone(p.isEmpty() ? null : p);
        }
        return teacherRepository.save(teacher);
    } // Create

    public Iterable<Teacher> createMultipleTeachers(Iterable<Teacher> teachers) {
        // Normalize phones for each teacher before saving
        for (Teacher t : teachers) {
            if (t.getPhone() != null) {
                String p = t.getPhone().trim();
                t.setPhone(p.isEmpty() ? null : p);
            }
        }
        return teacherRepository.saveAll(teachers);
    } // Create Multiple

    public Teacher getTeacherById(String teachers_id) {
        return teacherRepository.findById(teachers_id).orElse(null);
    }

    public Teacher updateTeacher(String id, Teacher updatedTeacher) {
        return teacherRepository.findById(id)
                .map(teacher -> {
                    if (updatedTeacher.getTeachersName() != null) teacher.setTeachersName(updatedTeacher.getTeachersName());
                    if (updatedTeacher.getPhone() != null) {
                        String p = updatedTeacher.getPhone().trim();
                        teacher.setPhone(p.isEmpty() ? null : p);
                    }
                    if (updatedTeacher.getEmail() != null) teacher.setEmail(updatedTeacher.getEmail());
                    if (updatedTeacher.getDepartment() != null) teacher.setDepartment(updatedTeacher.getDepartment());
                    if (updatedTeacher.getAddress() != null) teacher.setAddress(updatedTeacher.getAddress());
                    if (updatedTeacher.getProfilePath() != null) teacher.setProfilePath(updatedTeacher.getProfilePath());
                    return teacherRepository.save(teacher);
                })
                .orElse(null);
    }
    // Delete

    public boolean deleteTeacher(String id) {
        if (teacherRepository.existsById(id)) {
            teacherRepository.deleteById(id);
            return true;
        } else {
            return false;
        }
    }

    public Iterable<Teacher> getAllTeachers() {
        return teacherRepository.findAll();
    }
    
    // Find by email
    public Teacher getTeacherByEmail(String email) {
        return teacherRepository.findByEmail(email).orElse(null);
    }
}

//    public String uploadProfilePicture(String teacherId, MultipartFile file) {
//        Optional<Teacher> teacherOptional = teacherRepository.findById(teacherId);
//        if (teacherOptional.isPresent()) {
//            Teacher teacher = teacherOptional.get();
//            try {
//                // Use S3Service to upload the file. We will use teacherId as the document id
//                Document doc = s3Service.uploadFile(file, teacherId);
//                String profilePictureUrl = doc.getUrl();
//                teacher.setProfilePicture(profilePictureUrl);
//                teacherRepository.save(teacher);
//                return profilePictureUrl;
//            } catch (IOException e) {
//                throw new RuntimeException("Failed to upload profile picture", e);
//            }
//        }
//        throw new IllegalArgumentException("Teacher not found");
//    }
//
//    public String getProfilePicture(String teacherId) {
//        Optional<Teacher> teacherOptional = teacherRepository.findById(teacherId);
//        if (teacherOptional.isPresent()) {
//            return teacherOptional.get().getProfilePicture();
//        }
//        throw new IllegalArgumentException("Teacher not found");
//    }
//}

