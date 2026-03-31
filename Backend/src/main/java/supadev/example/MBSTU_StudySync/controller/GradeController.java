package supadev.example.MBSTU_StudySync.controller;

import java.net.URI;
import java.util.ArrayList;
import java.util.List;
import java.util.NoSuchElementException;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import supadev.example.MBSTU_StudySync.model.BatchGradeUpdateRequest;
import supadev.example.MBSTU_StudySync.model.Grade;
import supadev.example.MBSTU_StudySync.service.GradeService;

@RestController
@RequestMapping("/api/grades")
public class GradeController {

    private final GradeService gradeService;
    private final Logger logger = LoggerFactory.getLogger(GradeController.class);

    public GradeController(GradeService gradeService) {
        this.gradeService = gradeService;
    }

    // Get all grades (no query parameters)
    @GetMapping
    public List<Grade> getAllGrades() {
        return gradeService.getAllGrades();
    }

    // Get all grades for a specific courseCode
    @GetMapping("/course/{courseCode}")
    public ResponseEntity<List<Grade>> getGradesByCourse(@PathVariable String courseCode) {
        List<Grade> grades = gradeService.getGradesByCourse(courseCode);
        if (grades.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(grades);
    }

    // Get all grades for a specific studentId (studentId is a String)
    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<Grade>> getGradesByStudent(@PathVariable String studentId) {
        List<Grade> grades = gradeService.getGradesByStudent(studentId);
        if (grades.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(grades);
    }

    // Get grade by ID (only match numeric IDs)
    @GetMapping("/{id:\\d+}")
    public ResponseEntity<Grade> getGrade(@PathVariable Long id) {
        return gradeService.getGradeById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Create a new grade
    @PostMapping
    public ResponseEntity<Grade> createGrade(@RequestBody Grade grade) {
        Grade savedGrade = gradeService.createGrade(grade);
        URI location = ServletUriComponentsBuilder
                .fromCurrentRequest()
                .path("/{id}")
                .buildAndExpand(savedGrade.getId())
                .toUri();
        return ResponseEntity.created(location).body(savedGrade);
    }

    // Note: legacy bulk-update endpoint removed. Use PATCH /api/grades/batch with
    // a BatchGradeUpdateRequest { courseCode, updates: [{studentId, ctScores, assignmentScores, avg}, ...] }


    // Delete a grade (only match numeric IDs)
    @DeleteMapping("/{id:\\d+}")
    public ResponseEntity<Void> deleteGrade(@PathVariable Long id) {
        try {
            gradeService.deleteGrade(id);
            return ResponseEntity.noContent().build();
        } catch (NoSuchElementException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // Batch update grades for multiple students within a course
    // Accepts a JSON object: { courseCode: string, updates: [ { studentId, ctScores, assignmentScores, avg }, ... ] }
    @PatchMapping("/update")
    public ResponseEntity<List<Grade>> batchUpdateGradesFlexible(@RequestBody Object body,
                                                                  @RequestParam(value = "courseCode", required = false) String courseCodeParam) {
        ObjectMapper mapper = new ObjectMapper();

        try {
            JsonNode node = mapper.valueToTree(body);

            if (node.isArray()) {
                // Legacy form: client sent an array of updates and courseCode should be provided as query param
                if (courseCodeParam == null || courseCodeParam.isBlank()) {
                    logger.warn("Legacy batch update received array body but missing courseCode query param");
                    return ResponseEntity.badRequest().build();
                }

                List<supadev.example.MBSTU_StudySync.model.GradeUpdateRequest> modelUpdates = new ArrayList<>();
                for (JsonNode el : node) {
                    supadev.example.MBSTU_StudySync.model.GradeUpdateRequest item = mapper.treeToValue(el, supadev.example.MBSTU_StudySync.model.GradeUpdateRequest.class);
                    modelUpdates.add(item);
                }

                if (modelUpdates.isEmpty()) {
                    logger.warn("Legacy batch update received empty updates array for course {}", courseCodeParam);
                    return ResponseEntity.badRequest().build();
                }

                logger.debug("Processing legacy array batch update for course {} with {} items", courseCodeParam, modelUpdates.size());
                List<Grade> updated = gradeService.batchUpdateGrades(courseCodeParam, modelUpdates);
                logger.info("Legacy batch update successful for course {}: {} rows updated", courseCodeParam, updated.size());
                return ResponseEntity.ok(updated);
            }

            if (node.isObject()) {
                // New wrapper form: { courseCode, updates }
                BatchGradeUpdateRequest req = mapper.treeToValue(node, BatchGradeUpdateRequest.class);
                String courseCode = req.getCourseCode();
                List<supadev.example.MBSTU_StudySync.model.GradeUpdateRequest> updates = req.getUpdates();

                if (courseCode == null || courseCode.isBlank()) {
                    logger.warn("Batch update missing courseCode");
                    return ResponseEntity.badRequest().build();
                }
                if (updates == null || updates.isEmpty()) {
                    logger.warn("Batch update received empty updates list for course {}", courseCode);
                    return ResponseEntity.badRequest().build();
                }

                logger.debug("Applying batch grade update for course {} with {} student updates", courseCode, updates.size());
                List<Grade> updated = gradeService.batchUpdateGrades(courseCode, updates);
                logger.info("Batch grade update successful for course {}: {} rows updated", courseCode, updated.size());
                return ResponseEntity.ok(updated);
            }

            logger.warn("Batch update received unsupported JSON structure");
            return ResponseEntity.badRequest().build();

        } catch (JsonProcessingException e) {
            logger.error("Failed to parse batch update body", e);
            return ResponseEntity.badRequest().build();
        } catch (IllegalArgumentException e) {
            logger.warn("Validation failed during batch grade update: {}", e.getMessage());
            return ResponseEntity.badRequest().build();
        } catch (Exception e) {
            logger.error("Unexpected error during batch grade update", e);
            return ResponseEntity.status(500).build();
        }
    }
}
