package com.eduverse.lms.controller;

import com.eduverse.lms.dto.TenantDTO;
import com.eduverse.lms.dto.TenantStatsDTO;
import com.eduverse.lms.entity.Tenant;
import com.eduverse.lms.entity.TenantType;
import com.eduverse.lms.mapper.TenantMapper;
import com.eduverse.lms.service.TenantService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tenants")
@CrossOrigin(origins = "*", maxAge = 3600)
public class TenantController {

    @Autowired
    private TenantService tenantService;

    @Autowired
    private TenantMapper tenantMapper;

    @GetMapping
    public ResponseEntity<List<TenantDTO>> getAllTenants() {
        List<Tenant> tenants = tenantService.getAllTenants();
        List<TenantDTO> tenantDTOs = tenantMapper.toDTOList(tenants);
        return ResponseEntity.ok(tenantDTOs);
    }

    @GetMapping("/{id}")
    public ResponseEntity<TenantDTO> getTenantById(@PathVariable Long id) {
        return tenantService.getTenantById(id)
                .map(tenant -> ResponseEntity.ok().body(tenantMapper.toDTO(tenant)))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/subdomain/{subdomain}")
    public ResponseEntity<TenantDTO> getTenantBySubdomain(@PathVariable String subdomain) {
        return tenantService.getTenantBySubdomain(subdomain)
                .map(tenant -> ResponseEntity.ok().body(tenantMapper.toDTO(tenant)))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<TenantDTO> createTenant(@RequestBody TenantDTO tenantDTO) {
        Tenant tenant = tenantMapper.toEntity(tenantDTO);
        Tenant createdTenant = tenantService.createTenant(tenant);
        return ResponseEntity.ok(tenantMapper.toDTO(createdTenant));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TenantDTO> updateTenant(@PathVariable Long id, @RequestBody TenantDTO tenantDetails) {
        try {
            Tenant tenantEntity = tenantMapper.toEntity(tenantDetails);
            Tenant updatedTenant = tenantService.updateTenant(id, tenantEntity);
            return ResponseEntity.ok(tenantMapper.toDTO(updatedTenant));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTenant(@PathVariable Long id) {
        try {
            tenantService.deleteTenant(id);
            return ResponseEntity.ok().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/type/{tenantType}")
    public ResponseEntity<List<TenantDTO>> getTenantsByType(@PathVariable TenantType tenantType) {
        List<Tenant> tenants = tenantService.getTenantsByType(tenantType);
        List<TenantDTO> tenantDTOs = tenantMapper.toDTOList(tenants);
        return ResponseEntity.ok(tenantDTOs);
    }

    @GetMapping("/stats")
    public ResponseEntity<TenantStatsDTO> getTenantStats() {
        TenantStatsDTO stats = new TenantStatsDTO();
        stats.setTotalClasses(tenantService.getTotalClasses());
        stats.setActiveStudents(tenantService.getActiveStudents());
        stats.setTotalTenants(tenantService.getTotalTenants());
        stats.setTotalUsers(tenantService.getTotalUsers());
        stats.setActiveTeachers(tenantService.getActiveTeachers());
        stats.setCompletedAssessments(tenantService.getCompletedAssessments());
        return ResponseEntity.ok(stats);
    }
}
