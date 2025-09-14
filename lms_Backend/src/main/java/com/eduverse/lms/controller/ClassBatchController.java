package com.eduverse.lms.controller;

import com.eduverse.lms.dto.ClassBatchDTO;
import com.eduverse.lms.dto.CreateClassRequest;
import com.eduverse.lms.entity.ClassBatch;
import com.eduverse.lms.entity.User;
import com.eduverse.lms.mapper.ClassBatchMapper;
import com.eduverse.lms.service.ClassBatchService;
import com.eduverse.lms.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/classes")
@CrossOrigin(origins = "*", maxAge = 3600)
public class ClassBatchController {

    @Autowired
    private ClassBatchService classBatchService;

    @Autowired
    private ClassBatchMapper classBatchMapper;

    @Autowired
    private UserRepository userRepository;

    // ✅ Get all classes
    @GetMapping
    public ResponseEntity<List<ClassBatchDTO>> getAllClasses() {
        List<ClassBatch> classes = classBatchService.getAllClasses();
        List<ClassBatchDTO> classDTOs = classBatchMapper.toDTOList(classes);
        return ResponseEntity.ok(classDTOs);
    }

    // ✅ Get class by ID
    @GetMapping("/{id}")
    public ResponseEntity<ClassBatchDTO> getClassById(@PathVariable Long id) {
        return classBatchService.getClassById(id)
                .map(classBatch -> ResponseEntity.ok().body(classBatchMapper.toDTO(classBatch)))
                .orElse(ResponseEntity.notFound().build());
    }

    // ✅ Create class
    @PostMapping
    public ResponseEntity<ClassBatchDTO> createClass(@RequestBody CreateClassRequest request) {
        try {
            ClassBatch classBatch = new ClassBatch();
            classBatch.setClassName(request.getClassName());
            classBatch.setDescription(request.getDescription());
            classBatch.setSubject(request.getSubject());
            classBatch.setGrade(request.getGrade());
            if (request.getStartDate() != null) {
                classBatch.setStartDate(request.getStartDate().atStartOfDay());
            }
            if (request.getEndDate() != null) {
                classBatch.setEndDate(request.getEndDate().atStartOfDay());
            }
            classBatch.setMaxStudents(request.getMaxStudents());
            classBatch.setSchedule(request.getSchedule());
            classBatch.setLocation(request.getLocation());
            classBatch.setIsActive(true);

            // ✅ Require tenantId
            if (request.getTenantId() == null) {
                throw new IllegalArgumentException("tenantId is required");
            }
            classBatch.setTenantId(request.getTenantId());

            // ✅ Set instructor (lookup by ID)
            if (request.getInstructorId() != null) {
                User instructor = userRepository.findById(request.getInstructorId())
                        .orElseThrow(() -> new RuntimeException("Instructor not found with id: " + request.getInstructorId()));
                classBatch.setInstructor(instructor);
            }

            ClassBatch createdClass = classBatchService.createClass(classBatch);
            return ResponseEntity.ok(classBatchMapper.toDTO(createdClass));

        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(null);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().body(null);
        }
    }

    // ✅ Update class
    @PutMapping("/{id}")
    public ResponseEntity<ClassBatchDTO> updateClass(@PathVariable Long id, @RequestBody ClassBatchDTO classDetails) {
        try {
            ClassBatch classEntity = classBatchMapper.toEntity(classDetails);
            ClassBatch updatedClass = classBatchService.updateClass(id, classEntity);
            return ResponseEntity.ok(classBatchMapper.toDTO(updatedClass));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // ✅ Soft-delete class (set isActive=false)
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteClass(@PathVariable Long id) {
        try {
            classBatchService.deleteClass(id);
            return ResponseEntity.ok().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // ✅ Get by tenant
    @GetMapping("/tenant/{tenantId}")
    public ResponseEntity<List<ClassBatchDTO>> getClassesByTenant(@PathVariable Long tenantId) {
        List<ClassBatch> classes = classBatchService.getClassesByTenant(tenantId);
        return ResponseEntity.ok(classBatchMapper.toDTOList(classes));
    }

    // ✅ Get by instructor
    @GetMapping("/instructor/{instructorId}")
    public ResponseEntity<List<ClassBatchDTO>> getClassesByInstructor(@PathVariable Long instructorId) {
        List<ClassBatch> classes = classBatchService.getClassesByInstructor(instructorId);
        return ResponseEntity.ok(classBatchMapper.toDTOList(classes));
    }

    // ✅ Get by student
    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<ClassBatchDTO>> getClassesByStudent(@PathVariable Long studentId) {
        List<ClassBatch> classes = classBatchService.getClassesByStudent(studentId);
        return ResponseEntity.ok(classBatchMapper.toDTOList(classes));
    }

    // ✅ Enroll student
    @PostMapping("/{classId}/enroll/{studentId}")
    public ResponseEntity<ClassBatchDTO> enrollStudent(@PathVariable Long classId, @PathVariable Long studentId) {
        try {
            ClassBatch updatedClass = classBatchService.enrollStudent(classId, studentId);
            return ResponseEntity.ok(classBatchMapper.toDTO(updatedClass));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    // ✅ Get available classes for student
    @GetMapping("/available/{studentId}/{tenantId}")
    public ResponseEntity<List<ClassBatchDTO>> getAvailableClassesForStudent(@PathVariable Long studentId, @PathVariable Long tenantId) {
        List<ClassBatch> classes = classBatchService.getAvailableClassesForStudent(studentId, tenantId);
        return ResponseEntity.ok(classBatchMapper.toDTOList(classes));
    }

    // ✅ Unenroll student
    @DeleteMapping("/{classId}/unenroll/{studentId}")
    public ResponseEntity<ClassBatchDTO> unenrollStudent(@PathVariable Long classId, @PathVariable Long studentId) {
        try {
            ClassBatch updatedClass = classBatchService.unenrollStudent(classId, studentId);
            return ResponseEntity.ok(classBatchMapper.toDTO(updatedClass));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }
}
