package supadev.example.MBSTU_StudySync.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import supadev.example.MBSTU_StudySync.model.Syllabus;
import supadev.example.MBSTU_StudySync.service.SyllabusService;

import java.util.List;

@RestController
@RequestMapping("/api/syllabus")
public class SyllabusController {
    private final SyllabusService syllabusService;

    public SyllabusController(SyllabusService syllabusService) {
        this.syllabusService = syllabusService;
    }

    @GetMapping
    public List<Syllabus> getAllSyllabus() {
        return syllabusService.getAllSyllabus();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Syllabus> getSyllabusById(@PathVariable Long id) {
        return syllabusService.getSyllabusById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Syllabus createSyllabus(@RequestBody Syllabus syllabus) {
        return syllabusService.createSyllabus(syllabus);
    }

    @PatchMapping("/{id}")
    public ResponseEntity<Syllabus> updateSyllabus(@PathVariable Long id, @RequestBody Syllabus syllabus) {
        try {
            Syllabus updated = syllabusService.updateSyllabus(id, syllabus);
            return ResponseEntity.ok(updated);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSyllabus(@PathVariable Long id) {
        syllabusService.deleteSyllabus(id);
        return ResponseEntity.noContent().build();
    }
}


