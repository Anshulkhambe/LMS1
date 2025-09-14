package com.eduverse.lms.service;

import com.eduverse.lms.entity.ClassBatch;
import com.eduverse.lms.entity.User;
import com.eduverse.lms.repository.ClassBatchRepository;
import com.eduverse.lms.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class ClassBatchService {

    @Autowired
    private ClassBatchRepository classBatchRepository;

    @Autowired
    private UserRepository userRepository;

    public List<ClassBatch> getAllClasses() {
        return classBatchRepository.findAll();
    }

    public Optional<ClassBatch> getClassById(Long id) {
        return classBatchRepository.findById(id);
    }

    public ClassBatch createClass(ClassBatch classBatch) {
        if (classBatch.getClassName() == null || classBatch.getClassName().trim().isEmpty()) {
            throw new IllegalArgumentException("Class name is required");
        }
        
        // Generate a unique class code if not provided
        if (classBatch.getCode() == null || classBatch.getCode().trim().isEmpty()) {
            classBatch.setCode(generateClassCode(classBatch.getClassName()));
        }
        
        classBatch.setClassName(classBatch.getClassName().trim());
        classBatch.setCode(classBatch.getCode().trim());
        
        return classBatchRepository.save(classBatch);
    }

    private String generateClassCode(String className) {
        String baseCode = className.replaceAll("[^A-Za-z0-9]", "").toUpperCase();
        if (baseCode.length() > 6) {
            baseCode = baseCode.substring(0, 6);
        }
        return baseCode + System.currentTimeMillis() % 1000;
    }

    public List<ClassBatch> getAvailableClassesForStudent(Long studentId, Long tenantId) {
        return classBatchRepository.findAvailableClassesForStudent(studentId, tenantId);
    }

    public ClassBatch updateClass(Long id, ClassBatch classDetails) {
        ClassBatch classBatch = classBatchRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Class not found with id: " + id));

        classBatch.setClassName(classDetails.getClassName());
        classBatch.setDescription(classDetails.getDescription());
        classBatch.setSubject(classDetails.getSubject());
        classBatch.setGrade(classDetails.getGrade());
        classBatch.setStartDate(classDetails.getStartDate());
        classBatch.setEndDate(classDetails.getEndDate());
        classBatch.setMaxStudents(classDetails.getMaxStudents());
        classBatch.setSchedule(classDetails.getSchedule());
        classBatch.setLocation(classDetails.getLocation());
        classBatch.setInstructor(classDetails.getInstructor());
        classBatch.setIsActive(classDetails.getIsActive());
        classBatch.setCode(classDetails.getCode());
        classBatch.setTenantId(classDetails.getTenantId());

        return classBatchRepository.save(classBatch);
    }


    public void deleteClass(Long id) {
        ClassBatch classBatch = classBatchRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Class not found with id: " + id));
        classBatch.setIsActive(false);
        classBatchRepository.save(classBatch);
    }

    public List<ClassBatch> getClassesByTenant(Long tenantId) {
        return classBatchRepository.findByTenantId(tenantId);
    }

    public List<ClassBatch> getClassesByInstructor(Long instructorId) {
        return classBatchRepository.findByInstructorId(instructorId);
    }

    public List<ClassBatch> getClassesByStudent(Long studentId) {
        return classBatchRepository.findByStudentId(studentId);
    }

    public ClassBatch enrollStudent(Long classId, Long studentId) {
        ClassBatch classBatch = classBatchRepository.findById(classId)
                .orElseThrow(() -> new RuntimeException("Class not found with id: " + classId));
        
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found with id: " + studentId));

        if (classBatch.getMaxStudents() != null && classBatch.getStudents().size() >= classBatch.getMaxStudents()) {
            throw new RuntimeException("Class is full. Maximum students: " + classBatch.getMaxStudents());
        }

        classBatch.getStudents().add(student);
        return classBatchRepository.save(classBatch);
    }

    public ClassBatch unenrollStudent(Long classId, Long studentId) {
        ClassBatch classBatch = classBatchRepository.findById(classId)
                .orElseThrow(() -> new RuntimeException("Class not found with id: " + classId));
        
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found with id: " + studentId));

        classBatch.getStudents().remove(student);
        return classBatchRepository.save(classBatch);
    }
}
