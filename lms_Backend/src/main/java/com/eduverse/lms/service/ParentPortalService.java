package com.eduverse.lms.service;

import com.eduverse.lms.entity.*;
import com.eduverse.lms.repository.*;
import com.eduverse.lms.repository.UserRepository;
import com.eduverse.lms.repository.ClassBatchRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class ParentPortalService {

    @Autowired
    private ParentPortalAccessRepository parentAccessRepository;
    
    @Autowired
    private StudentProgressTrackerRepository progressRepository;
    
    @Autowired
    private StudentActivityLogRepository activityLogRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private ClassBatchRepository classBatchRepository;

    public ParentPortalAccess createParentAccess(Long parentId, Long childId, ParentAccessLevel accessLevel) {
        ParentPortalAccess access = new ParentPortalAccess();
        
        User parent = userRepository.findById(parentId)
                .orElseThrow(() -> new RuntimeException("Parent not found"));
        User child = userRepository.findById(childId)
                .orElseThrow(() -> new RuntimeException("Child not found"));
        
        access.setParent(parent);
        access.setChild(child);
        access.setTenant(parent.getTenant());
        access.setAccessLevel(accessLevel);
        access.setIsActive(true);
        access.setAccessGrantedDate(LocalDateTime.now());
        access.setCanViewGrades(true);
        access.setCanViewAttendance(true);
        access.setCanViewProgress(true);
        access.setCanReceiveNotifications(true);
        access.setLoginCount(0);
        
        return parentAccessRepository.save(access);
    }

    public List<ParentPortalAccess> getParentAccessList(Long parentId) {
        return parentAccessRepository.findActiveAccessByParent(parentId);
    }

    public StudentProgressTracker getChildProgress(Long parentId, Long childId) {
        // Verify parent has access to this child
        Optional<ParentPortalAccess> access = parentAccessRepository
                .findByParentIdAndChildIdAndIsActive(parentId, childId, true);
        
        if (access.isEmpty()) {
            throw new RuntimeException("Parent does not have access to this child's data");
        }

        return progressRepository.findByStudentId(childId)
                .stream()
                .findFirst()
                .orElse(null);
    }

    public List<StudentActivityLog> getChildActivityLog(Long parentId, Long childId, int days) {
        // Verify access
        Optional<ParentPortalAccess> access = parentAccessRepository
                .findByParentIdAndChildIdAndIsActive(parentId, childId, true);
        
        if (access.isEmpty() || !access.get().getCanViewProgress()) {
            throw new RuntimeException("Parent does not have permission to view activity logs");
        }

        LocalDateTime since = LocalDateTime.now().minusDays(days);
        return activityLogRepository.findRecentActivityByStudent(childId, since);
    }

    public void updateParentAccess(Long accessId, ParentAccessLevel newLevel, Boolean canViewGrades, 
                                 Boolean canViewAttendance, Boolean canViewProgress) {
        ParentPortalAccess access = parentAccessRepository.findById(accessId)
                .orElseThrow(() -> new RuntimeException("Parent access not found"));

        access.setAccessLevel(newLevel);
        access.setCanViewGrades(canViewGrades);
        access.setCanViewAttendance(canViewAttendance);
        access.setCanViewProgress(canViewProgress);

        parentAccessRepository.save(access);
    }

    public void revokeParentAccess(Long accessId) {
        ParentPortalAccess access = parentAccessRepository.findById(accessId)
                .orElseThrow(() -> new RuntimeException("Parent access not found"));

        access.setIsActive(false);
        access.setAccessRevokedDate(LocalDateTime.now());
        
        parentAccessRepository.save(access);
    }

    public void logParentLogin(Long parentId) {
        List<ParentPortalAccess> accessList = parentAccessRepository.findActiveAccessByParent(parentId);
        
        for (ParentPortalAccess access : accessList) {
            access.setLastLogin(LocalDateTime.now());
            access.setLoginCount(access.getLoginCount() + 1);
        }
        
        parentAccessRepository.saveAll(accessList);
    }

    public List<ParentPortalAccess> getParentsWithCommunicationAccess(Long tenantId) {
        return parentAccessRepository.findParentsWithCommunicationAccess(tenantId);
    }
}
