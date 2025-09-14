package com.eduverse.lms.mapper;

import com.eduverse.lms.dto.ClassBatchDTO;
import com.eduverse.lms.entity.ClassBatch;
import com.eduverse.lms.entity.User;
import org.springframework.stereotype.Component;

import java.util.Set;
import java.util.stream.Collectors;
import java.util.List;

@Component
public class ClassBatchMapper {

    public ClassBatchDTO toDTO(ClassBatch entity) {
        if (entity == null) return null;

        ClassBatchDTO dto = new ClassBatchDTO();
        dto.setId(entity.getId());
        dto.setClassName(entity.getClassName());
        dto.setDescription(entity.getDescription());
        dto.setSubject(entity.getSubject());
        dto.setGrade(entity.getGrade());
        dto.setCode(entity.getCode());
        dto.setStartDate(entity.getStartDate());
        dto.setEndDate(entity.getEndDate());
        dto.setMaxStudents(entity.getMaxStudents());
        dto.setSchedule(entity.getSchedule());
        dto.setLocation(entity.getLocation());
        dto.setIsActive(entity.getIsActive());
        dto.setTenantId(entity.getTenantId());

        if (entity.getInstructor() != null) {
            dto.setInstructorId(entity.getInstructor().getId());
            dto.setInstructorName(entity.getInstructor().getUsername());
        }

        if (entity.getStudents() != null) {
            Set<Long> studentIds = entity.getStudents().stream()
                    .map(User::getId)
                    .collect(Collectors.toSet());
            dto.setStudentIds(studentIds);
        }

        return dto;
    }

    public ClassBatch toEntity(ClassBatchDTO dto) {
        if (dto == null) return null;

        ClassBatch entity = new ClassBatch();
        entity.setId(dto.getId());
        entity.setClassName(dto.getClassName());
        entity.setDescription(dto.getDescription());
        entity.setSubject(dto.getSubject());
        entity.setGrade(dto.getGrade());
        entity.setCode(dto.getCode());
        entity.setStartDate(dto.getStartDate());
        entity.setEndDate(dto.getEndDate());
        entity.setMaxStudents(dto.getMaxStudents());
        entity.setSchedule(dto.getSchedule());
        entity.setLocation(dto.getLocation());
        entity.setIsActive(dto.getIsActive());
        entity.setTenantId(dto.getTenantId());

        // Note: Instructor & Students should be set in the Service layer
        return entity;
    }

    public List<ClassBatchDTO> toDTOList(List<ClassBatch> entities) {
        return entities.stream().map(this::toDTO).collect(Collectors.toList());
    }
}
