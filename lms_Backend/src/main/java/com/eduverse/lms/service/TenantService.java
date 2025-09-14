package com.eduverse.lms.service;

import com.eduverse.lms.entity.RoleName;
import com.eduverse.lms.entity.Tenant;
import com.eduverse.lms.entity.TenantType;
import com.eduverse.lms.repository.TenantRepository;
import com.eduverse.lms.repository.ClassBatchRepository;
import com.eduverse.lms.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class TenantService {

    @Autowired
    private TenantRepository tenantRepository;

    @Autowired
    private ClassBatchRepository classBatchRepository;

    @Autowired
    private UserRepository userRepository;

    
    public List<Tenant> getAllTenants() {
        return tenantRepository.findByIsActiveTrue();
    }

    public Optional<Tenant> getTenantById(Long id) {
        return tenantRepository.findById(id);
    }

    public Optional<Tenant> getTenantBySubdomain(String subdomain) {
        return tenantRepository.findBySubdomain(subdomain);
    }

    public Tenant createTenant(Tenant tenant) {
        if (tenantRepository.existsBySubdomain(tenant.getSubdomain())) {
            throw new RuntimeException("Subdomain already exists: " + tenant.getSubdomain());
        }
        return tenantRepository.save(tenant);
    }

    public Tenant updateTenant(Long id, Tenant tenantDetails) {
        Tenant tenant = tenantRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Tenant not found with id: " + id));

        tenant.setName(tenantDetails.getName());
        tenant.setDescription(tenantDetails.getDescription());
        tenant.setTenantType(tenantDetails.getTenantType());
        tenant.setLogoUrl(tenantDetails.getLogoUrl());
        tenant.setPrimaryColor(tenantDetails.getPrimaryColor());
        tenant.setSecondaryColor(tenantDetails.getSecondaryColor());

        return tenantRepository.save(tenant);
    }

    public void deleteTenant(Long id) {
        Tenant tenant = tenantRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Tenant not found with id: " + id));
        tenant.setIsActive(false);
        tenantRepository.save(tenant);
    }

    public List<Tenant> getTenantsByType(TenantType tenantType) {
        return tenantRepository.findByTenantTypeAndIsActiveTrue(tenantType);
    }

    public boolean existsBySubdomain(String subdomain) {
        return tenantRepository.existsBySubdomain(subdomain);
    }

    public long getTotalClasses() {
        return classBatchRepository.count();
    }

    public long getActiveStudents() {
        return userRepository.countByRolesNameAndIsActiveTrue(RoleName.STUDENT);
    }

    public long getTotalTenants() {
        return tenantRepository.count();
    }

    public long getTotalUsers() {
        return userRepository.count();
    }

    public long getActiveTeachers() {
        return userRepository.countByRolesNameAndIsActiveTrue(RoleName.TEACHER);
    }

    public long getCompletedAssessments() {
        // Return a default value for now, can be implemented when assessment completion tracking is added
        return 0L;
    }
}
