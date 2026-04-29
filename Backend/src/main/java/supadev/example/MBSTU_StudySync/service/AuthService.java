package supadev.example.MBSTU_StudySync.service;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import supadev.example.MBSTU_StudySync.dto.AuthResponse;
import supadev.example.MBSTU_StudySync.dto.ForgotPasswordRequest;
import supadev.example.MBSTU_StudySync.dto.LoginRequest;
import supadev.example.MBSTU_StudySync.dto.SignupRequest;
import supadev.example.MBSTU_StudySync.model.Admin;
import supadev.example.MBSTU_StudySync.model.Student;
import supadev.example.MBSTU_StudySync.model.Teacher;
import supadev.example.MBSTU_StudySync.model.User;
import supadev.example.MBSTU_StudySync.repo.AdminRepository;
import supadev.example.MBSTU_StudySync.repo.StudentRepository;
import supadev.example.MBSTU_StudySync.repo.TeacherRepository;
import supadev.example.MBSTU_StudySync.repo.UserRepository;
import supadev.example.MBSTU_StudySync.util.JwtUtil;

@Service
public class AuthService {
    
    private static final Logger logger = LoggerFactory.getLogger(AuthService.class);
    
    private final UserRepository userRepository;
    private final StudentRepository studentRepository;
    private final TeacherRepository teacherRepository;
    private final AdminRepository adminRepository;
    private final JwtUtil jwtUtil;
    private final BCryptPasswordEncoder passwordEncoder;

    public AuthService(UserRepository userRepository, 
                      StudentRepository studentRepository,
                      TeacherRepository teacherRepository,
                      AdminRepository adminRepository,
                      JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.studentRepository = studentRepository;
        this.teacherRepository = teacherRepository;
        this.adminRepository = adminRepository;
        this.jwtUtil = jwtUtil;
        this.passwordEncoder = new BCryptPasswordEncoder();
    }

    public AuthResponse signup(SignupRequest request) {
        // Validate passwords match
        if (!request.getPassword().equals(request.getConfirmPassword())) {
            return new AuthResponse(false, "Passwords do not match");
        }

        // Check if user already exists
        if (userRepository.existsByEmail(request.getEmail())) {
            return new AuthResponse(false, "Email already registered");
        }

        // Validate role (0 = Student, 1 = Teacher, 2 = Admin)
        Integer role = request.getRole();
        if (role == null) {
            role = 0; // Default to Student if not provided
        }
        if (role < 0 || role > 2) {
            return new AuthResponse(false, "Invalid role. Role must be 0 (Student), 1 (Teacher), or 2 (Admin)");
        }

        // Enforce that a matching profile exists for Student/Teacher roles
        // Admin accounts (role=2) should be created by an administrator via admin APIs.
        if (role == 0) {
            // Student role: require a student profile with this email
            if (studentRepository.findByStudentMail(request.getEmail()).isEmpty()) {
                return new AuthResponse(false, "No student profile found for this email. Please ask an administrator to create your student profile before signing up.");
            }
        } else if (role == 1) {
            // Teacher role: require a teacher profile with this email
            if (teacherRepository.findByEmail(request.getEmail()).isEmpty()) {
                return new AuthResponse(false, "No teacher profile found for this email. Please ask an administrator to create your teacher profile before signing up.");
            }
        } else if (role == 2) {
            // Admin accounts cannot be self-registered for security reasons
            return new AuthResponse(false, "Admin accounts must be created by an administrator.");
        }

        // Create new user with provided role
        User user = new User();
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(role);

        userRepository.save(user);

        return new AuthResponse(true, "User registered successfully. Please login.");
    }

    public AuthResponse login(LoginRequest request) {
        // Step 1: Check if user exists in User table
        Optional<User> userOpt = userRepository.findByEmail(request.getEmail());
        
        if (userOpt.isEmpty()) {
            return new AuthResponse(false, "Email not found");
        }

        User user = userOpt.get();

        // Step 2: Verify password
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            return new AuthResponse(false, "Invalid password");
        }

        // Step 3: Fetch user info based on role
        Map<String, Object> userDataMap = new HashMap<>();
        
        logger.info("Login successful for email: {} with role: {}", user.getEmail(), user.getRole());
        
        if (user.getRole() == 0) {
            // Role 0 = Student - fetch from student table by email
            logger.info("Fetching student data for email: {}", user.getEmail());
            Optional<Student> studentOpt = studentRepository.findByStudentMail(user.getEmail());
            
            if (studentOpt.isPresent()) {
                Student s = studentOpt.get();
                logger.info("Student found: {}", s.getStudentsId());
                
                // Build JWT payload for student
                userDataMap.put("studentsId", s.getStudentsId());
                userDataMap.put("studentName", s.getStudentName());
                userDataMap.put("studentMail", s.getStudentMail());
                userDataMap.put("phone", s.getPhone());
                userDataMap.put("department", s.getDepartment());
                userDataMap.put("year", s.getYear());
                userDataMap.put("address", s.getAddress());
                userDataMap.put("cgpa", s.getCgpa());
                userDataMap.put("creditsCompleted", s.getCreditsCompleted());
                userDataMap.put("totalCredits", s.getTotalCredits());
                userDataMap.put("currentSemester", s.getCurrentSemester());
                userDataMap.put("picturePath", s.getPicturePath());
                userDataMap.put("role", user.getRole());
            } else {
                logger.warn("Student not found in student table for email: {}", user.getEmail());
                return new AuthResponse(false, "Student profile not found. Please contact administrator.");
            }
            
        } else if (user.getRole() == 1) {
            // Role 1 = Teacher - fetch from teacher table by email
            logger.info("Fetching teacher data for email: {}", user.getEmail());
            Optional<Teacher> teacherOpt = teacherRepository.findByEmail(user.getEmail());
            
            if (teacherOpt.isPresent()) {
                Teacher t = teacherOpt.get();
                logger.info("Teacher found: {}", t.getTeachersId());
                
                // Build JWT payload for teacher
                userDataMap.put("teachersId", t.getTeachersId());
                userDataMap.put("teachersName", t.getTeachersName());
                userDataMap.put("email", t.getEmail());
                userDataMap.put("phone", t.getPhone());
                userDataMap.put("department", t.getDepartment());
                userDataMap.put("address", t.getAddress());
                userDataMap.put("profilePath", t.getProfilePath());
                userDataMap.put("role", user.getRole());
            } else {
                logger.warn("Teacher not found in teacher table for email: {}", user.getEmail());
                return new AuthResponse(false, "Teacher profile not found. Please contact administrator.");
            }
        } else if (user.getRole() == 2) {
            // Role 2 = Admin - fetch from admin table by email
            logger.info("Fetching admin data for email: {}", user.getEmail());
            Optional<Admin> adminOpt = adminRepository.findByEmail(user.getEmail());
            
            if (adminOpt.isPresent()) {
                Admin a = adminOpt.get();
                logger.info("Admin found: {}", a.getId());

                userDataMap.put("id", a.getId());
                userDataMap.put("name", a.getName());
                userDataMap.put("email", a.getEmail());
                userDataMap.put("phone", a.getPhone());
                userDataMap.put("department", a.getDepartment());
                userDataMap.put("address", a.getAddress());
                userDataMap.put("profilePath", a.getProfilePath());
                userDataMap.put("role", user.getRole());
            } else {
                logger.warn("Admin not found in admin table for email: {}", user.getEmail());
                return new AuthResponse(false, "Admin profile not found. Please contact administrator.");
            }
        }

        // Step 4: Generate JWT token ONLY if rememberMe is true
        String token = null;
        if (request.isRememberMe()) {
            logger.info("RememberMe is true, generating JWT token with user data");
            if (!userDataMap.isEmpty()) {
                token = jwtUtil.generateTokenWithUserData(user.getEmail(), user.getRole(), userDataMap, true);
                logger.info("JWT token generated successfully");
            }
        } else {
            logger.info("RememberMe is false, skipping JWT token generation");
        }

        // Step 5: Return response with optional token and always include userData
        AuthResponse response = new AuthResponse();
        response.setSuccess(true);
        response.setToken(token); // Will be null if rememberMe is false
        response.setEmail(user.getEmail());
        response.setRole(user.getRole());
        // Include userData in response so client always has necessary profile info
        if (!userDataMap.isEmpty()) {
            response.setUserData(userDataMap);
        }

        response.setMessage("Login successful");

        return response;
    }

    public AuthResponse verifyToken(String token) {
        if (token == null || token.isEmpty()) {
            return new AuthResponse(false, "Token is required");
        }

        try {
            boolean isValid = jwtUtil.validateToken(token);
            if (isValid) {
                String email = jwtUtil.extractEmail(token);
                Integer role = jwtUtil.extractRole(token);
                
                AuthResponse response = new AuthResponse();
                response.setSuccess(true);
                response.setEmail(email);
                response.setRole(role);
                response.setMessage("Token is valid");
                return response;
            } else {
                return new AuthResponse(false, "Invalid or expired token");
            }
        } catch (Exception e) {
            return new AuthResponse(false, "Token verification failed");
        }
    }

    public AuthResponse forgotPassword(ForgotPasswordRequest request) {
        // Validate passwords match
        if (!request.getNewPassword().equals(request.getConfirmPassword())) {
            return new AuthResponse(false, "Passwords do not match");
        }

        // Check if user exists
        Optional<User> userOpt = userRepository.findByEmail(request.getEmail());
        
        if (userOpt.isEmpty()) {
            return new AuthResponse(false, "Email not found");
        }

        User user = userOpt.get();
        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);

        return new AuthResponse(true, "Password updated successfully");
    }

    // Check if an email exists in the user table
    public AuthResponse checkEmail(String email) {
        if (email == null || email.isEmpty()) {
            return new AuthResponse(false, "Email is required");
        }
        boolean exists = userRepository.existsByEmail(email);
        if (exists) {
            return new AuthResponse(true, "Email found");
        } else {
            return new AuthResponse(false, "Email not found");
        }
    }

    // Admin method to create complete user with student/teacher data
    public AuthResponse adminCreateUser(supadev.example.MBSTU_StudySync.dto.AdminCreateUserRequest request) {
        // Check if user already exists
        if (userRepository.existsByEmail(request.getEmail())) {
            return new AuthResponse(false, "User with this email already exists");
        }

        // Validate role
        if (request.getRole() < 0 || request.getRole() > 2) {
            return new AuthResponse(false, "Invalid role. Must be 0 (Student), 1 (Teacher), or 2 (Admin)");
        }

        try {
            // Create user account
            User user = new User();
            user.setEmail(request.getEmail());
            user.setPassword(passwordEncoder.encode(request.getPassword()));
            user.setRole(request.getRole());
            userRepository.save(user);

            // Create student or teacher record based on role
            if (request.getRole() == 0) {
                // Create student
                Student student = new Student();
                student.setStudentsId(request.getStudentsId());
                student.setStudentName(request.getStudentName());
                student.setStudentMail(request.getEmail()); // Use the same email
                // Normalize phone: trim and convert empty strings to null to avoid
                // violating UNIQUE constraint when phone is missing.
                if (request.getPhone() != null) {
                    String p = request.getPhone().trim();
                    student.setPhone(p.isEmpty() ? null : p);
                } else {
                    student.setPhone(null);
                }
                student.setDepartment(request.getDepartment());
                student.setYear(request.getYear());
                student.setAddress(request.getAddress());
                student.setCgpa(request.getCgpa() != null ? request.getCgpa() : 0.0);
                student.setCreditsCompleted(request.getCreditsCompleted() != null ? request.getCreditsCompleted() : 0);
                student.setTotalCredits(request.getTotalCredits() != null ? request.getTotalCredits() : 0);
                student.setCurrentSemester(request.getCurrentSemester() != null ? request.getCurrentSemester() : 0);
                student.setPicturePath(request.getPicturePath());
                studentRepository.save(student);
                
            } else if (request.getRole() == 1) {
                // Create teacher
                Teacher teacher = new Teacher();
                teacher.setTeachersId(request.getTeachersId());
                teacher.setTeachersName(request.getTeachersName());
                teacher.setEmail(request.getEmail()); // Use the same email
                // Normalize teacher phone similarly
                if (request.getTeacherPhone() != null) {
                    String tp = request.getTeacherPhone().trim();
                    teacher.setPhone(tp.isEmpty() ? null : tp);
                } else {
                    teacher.setPhone(null);
                }
                teacher.setDepartment(request.getTeacherDepartment());
                teacher.setAddress(request.getTeacherAddress());
                teacher.setProfilePath(request.getProfilePath());
                teacherRepository.save(teacher);
            } else if (request.getRole() == 2) {
                // Create admin record for role 2
                Admin admin = new Admin();
                // name/email are required by DB
                admin.setName(request.getTeachersName() != null ? request.getTeachersName() : "");
                admin.setEmail(request.getEmail());
                // Normalize phone
                if (request.getTeacherPhone() != null) {
                    String tp = request.getTeacherPhone().trim();
                    admin.setPhone(tp.isEmpty() ? null : tp);
                } else {
                    admin.setPhone(null);
                }
                admin.setDepartment(request.getTeacherDepartment());
                admin.setAddress(request.getTeacherAddress());
                admin.setProfilePath(request.getProfilePath());
                adminRepository.save(admin);
            }

            return new AuthResponse(true, "User created successfully with role: " + 
                (request.getRole() == 0 ? "Student" : (request.getRole() == 1 ? "Teacher" : "Admin")));
            
        } catch (Exception e) {
            logger.error("Error creating user: {}", e.getMessage());
            return new AuthResponse(false, "Failed to create user: " + e.getMessage());
        }
    }
}
