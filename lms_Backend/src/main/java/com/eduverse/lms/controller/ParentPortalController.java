package com.eduverse.lms.controller;

import com.eduverse.lms.entity.*;
import com.eduverse.lms.service.ParentPortalService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/parent-portal")
@CrossOrigin(origins = "*")
public class ParentPortalController {

    @Autowired
    private ParentPortalService parentPortalService;

    @GetMapping("/access/{parentId}")
    public ResponseEntity<List<ParentPortalAccess>> getParentAccess(@PathVariable Long parentId) {
        List<ParentPortalAccess> accessList = parentPortalService.getParentAccessList(parentId);
        return ResponseEntity.ok(accessList);
    }

    @GetMapping("/child-progress/{parentId}/{childId}")
    public ResponseEntity<StudentProgressTracker> getChildProgress(
            @PathVariable Long parentId, @PathVariable Long childId) {
        try {
            StudentProgressTracker progress = parentPortalService.getChildProgress(parentId, childId);
            if (progress == null) {
                return ResponseEntity.notFound().build();
            }
            return ResponseEntity.ok(progress);
        } catch (RuntimeException e) {
            return ResponseEntity.status(403).build();
        }
    }

    @GetMapping("/child-activity/{parentId}/{childId}")
    public ResponseEntity<List<StudentActivityLog>> getChildActivity(
            @PathVariable Long parentId, 
            @PathVariable Long childId,
            @RequestParam(defaultValue = "30") int days) {
        try {
            List<StudentActivityLog> activities = parentPortalService.getChildActivityLog(parentId, childId, days);
            return ResponseEntity.ok(activities);
        } catch (RuntimeException e) {
            return ResponseEntity.status(403).build();
        }
    }

    @PostMapping("/create-access")
    public ResponseEntity<ParentPortalAccess> createParentAccess(
            @RequestParam Long parentId,
            @RequestParam Long childId,
            @RequestParam ParentAccessLevel accessLevel) {
        try {
            ParentPortalAccess access = parentPortalService.createParentAccess(parentId, childId, accessLevel);
            return ResponseEntity.ok(access);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PutMapping("/update-access/{accessId}")
    public ResponseEntity<String> updateParentAccess(
            @PathVariable Long accessId,
            @RequestParam ParentAccessLevel accessLevel,
            @RequestParam Boolean canViewGrades,
            @RequestParam Boolean canViewAttendance,
            @RequestParam Boolean canViewProgress) {
        try {
            parentPortalService.updateParentAccess(accessId, accessLevel, canViewGrades, canViewAttendance, canViewProgress);
            return ResponseEntity.ok("Access updated successfully");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @DeleteMapping("/revoke-access/{accessId}")
    public ResponseEntity<String> revokeParentAccess(@PathVariable Long accessId) {
        try {
            parentPortalService.revokeParentAccess(accessId);
            return ResponseEntity.ok("Access revoked successfully");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PostMapping("/log-login/{parentId}")
    public ResponseEntity<String> logParentLogin(@PathVariable Long parentId) {
        try {
            parentPortalService.logParentLogin(parentId);
            return ResponseEntity.ok("Login logged successfully");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/communication-access/{tenantId}")
    public ResponseEntity<List<ParentPortalAccess>> getParentsWithCommunicationAccess(@PathVariable Long tenantId) {
        List<ParentPortalAccess> parents = parentPortalService.getParentsWithCommunicationAccess(tenantId);
        return ResponseEntity.ok(parents);
    }
}
