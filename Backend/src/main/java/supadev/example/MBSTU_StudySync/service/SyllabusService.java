package supadev.example.MBSTU_StudySync.service;

import org.springframework.stereotype.Service;
import supadev.example.MBSTU_StudySync.model.Syllabus;
import supadev.example.MBSTU_StudySync.repo.SyllabusRepository;

import java.util.List;
import java.util.Optional;

@Service
public class SyllabusService {
    private final SyllabusRepository syllabusRepository;

    public SyllabusService(SyllabusRepository syllabusRepository) {
        this.syllabusRepository = syllabusRepository;
    }

    public List<Syllabus> getAllSyllabus() {
        return syllabusRepository.findAll();
    }

    public Optional<Syllabus> getSyllabusById(Long id) {
        return syllabusRepository.findById(id);
    }

    public Syllabus createSyllabus(Syllabus syllabus) {
        return syllabusRepository.save(syllabus);
    }

    public Syllabus updateSyllabus(Long id, Syllabus updatedSyllabus) {
        return syllabusRepository.findById(id).map(syllabus -> {
            syllabus.setCourseCode(updatedSyllabus.getCourseCode());
            syllabus.setContent(updatedSyllabus.getContent());
            return syllabusRepository.save(syllabus);
        }).orElseThrow(() -> new RuntimeException("Syllabus not found with id " + id));
    }

    public void deleteSyllabus(Long id) {
        syllabusRepository.deleteById(id);
    }
}

