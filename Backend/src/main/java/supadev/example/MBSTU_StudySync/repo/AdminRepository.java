package supadev.example.MBSTU_StudySync.repo;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import supadev.example.MBSTU_StudySync.model.Admin;

public interface AdminRepository extends JpaRepository<Admin, Long> {
    Optional<Admin> findByEmail(String email);
}
