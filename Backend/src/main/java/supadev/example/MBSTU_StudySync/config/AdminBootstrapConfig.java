package supadev.example.MBSTU_StudySync.config;

import java.util.Optional;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import supadev.example.MBSTU_StudySync.model.Admin;
import supadev.example.MBSTU_StudySync.model.User;
import supadev.example.MBSTU_StudySync.repo.AdminRepository;
import supadev.example.MBSTU_StudySync.repo.UserRepository;

@Configuration
public class AdminBootstrapConfig {

    private static final Logger logger = LoggerFactory.getLogger(AdminBootstrapConfig.class);

    // Requested admin credentials.
    private static final String ADMIN_EMAIL = "ce22021@mbstu.ac.bd";
    private static final String ADMIN_PASSWORD = "123456678";
    private static final String ADMIN_NAME = "System Admin";

    @Bean
    CommandLineRunner ensureRequestedAdmin(UserRepository userRepository, AdminRepository adminRepository) {
        return args -> {
            BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

            Optional<User> existingUser = userRepository.findByEmail(ADMIN_EMAIL);
            User user = existingUser.orElseGet(User::new);

            user.setEmail(ADMIN_EMAIL);
            user.setPassword(passwordEncoder.encode(ADMIN_PASSWORD));
            user.setRole(2);
            userRepository.save(user);

            Optional<Admin> existingAdmin = adminRepository.findByEmail(ADMIN_EMAIL);
            if (existingAdmin.isEmpty()) {
                Admin admin = new Admin();
                admin.setName(ADMIN_NAME);
                admin.setEmail(ADMIN_EMAIL);
                adminRepository.save(admin);
                logger.info("Bootstrap admin profile created for {}", ADMIN_EMAIL);
            } else {
                Admin admin = existingAdmin.get();
                if (admin.getName() == null || admin.getName().isBlank()) {
                    admin.setName(ADMIN_NAME);
                    adminRepository.save(admin);
                }
            }

            logger.info("Bootstrap admin ensured for {}", ADMIN_EMAIL);
        };
    }
}
