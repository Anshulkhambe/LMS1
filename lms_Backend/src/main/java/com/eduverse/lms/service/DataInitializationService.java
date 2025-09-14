package com.eduverse.lms.service;

import com.eduverse.lms.entity.Role;
import com.eduverse.lms.entity.RoleName;
import com.eduverse.lms.entity.User;
import com.eduverse.lms.entity.Tenant;
import com.eduverse.lms.entity.TenantType;
import com.eduverse.lms.repository.TenantRepository;
import com.eduverse.lms.repository.RoleRepository;
import com.eduverse.lms.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashSet;
import java.util.Set;

@Service
public class DataInitializationService implements CommandLineRunner {

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private TenantRepository tenantRepository;

    @Override
    public void run(String... args) throws Exception {
        initializeRoles();
        initializeDefaultTenant();
        initializeAdminUser();
        assignAdminToDefaultTenant();
    }

    private void initializeRoles() {
        for (RoleName roleName : RoleName.values()) {
            if (!roleRepository.existsByName(roleName)) {
                Role role = new Role();
                role.setName(roleName);
                role.setDescription(getDefaultRoleDescription(roleName));
                roleRepository.save(role);
                System.out.println("Created role: " + roleName);
            }
        }
    }

    private void initializeAdminUser() {
        if (!userRepository.existsByUsername("admin")) {
            User admin = new User();
            admin.setUsername("admin");
            admin.setEmail("admin@eduverse.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setFirstName("System");
            admin.setLastName("Administrator");

            Role adminRole = roleRepository.findByName(RoleName.ADMIN)
                    .orElseThrow(() -> new RuntimeException("Admin role not found"));
            
            Set<Role> roles = new HashSet<>();
            roles.add(adminRole);
            admin.setRoles(roles);

            userRepository.save(admin);
            System.out.println("Created default admin user: admin/admin123");
        }
    }

    private void initializeDefaultTenant() {
        if (!tenantRepository.findBySubdomain("default").isPresent()) {
            Tenant tenant = new Tenant("Default Tenant", "default", TenantType.SCHOOL);
            tenant.setDescription("Default tenant for local development");
            tenantRepository.save(tenant);
            System.out.println("Created default tenant with subdomain 'default'");
        }
    }

    private void assignAdminToDefaultTenant() {
        userRepository.findByUsername("admin").ifPresent(admin -> {
            if (admin.getTenant() == null) {
                Tenant tenant = tenantRepository.findBySubdomain("default").orElse(null);
                if (tenant != null) {
                    admin.setTenant(tenant);
                    userRepository.save(admin);
                    System.out.println("Assigned admin to default tenant");
                }
            }
        });
    }

    private String getDefaultRoleDescription(RoleName roleName) {
        switch (roleName) {
            case ADMIN:
                return "System administrator with full access";
            case TEACHER:
                return "Teacher with class management permissions";
            case STUDENT:
                return "Student with learning access";
            case PARENT:
                return "Parent with child monitoring access";
            case COORDINATOR:
                return "Academic coordinator with oversight permissions";
            case PRINCIPAL:
                return "Principal with institutional management access";
            default:
                return "Default role";
        }
    }
}
