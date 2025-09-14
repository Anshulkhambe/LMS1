package com.eduverse.lms.mapper;

import com.eduverse.lms.dto.TenantDTO;
import com.eduverse.lms.entity.Tenant;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Component
public class TenantMapper {

    public TenantDTO toDTO(Tenant tenant) {
        if (tenant == null) {
            return null;
        }

        TenantDTO dto = new TenantDTO();
        dto.setId(tenant.getId());
        dto.setName(tenant.getName());
        dto.setSubdomain(tenant.getSubdomain());
        dto.setTenantType(tenant.getTenantType());
       
        dto.setIsActive(tenant.getIsActive());
        dto.setCreatedAt(tenant.getCreatedAt());
        dto.setUpdatedAt(tenant.getUpdatedAt());

        return dto;
    }

    public List<TenantDTO> toDTOList(List<Tenant> tenants) {
        if (tenants == null) {
            return new ArrayList<>();
        }
        return tenants.stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public Tenant toEntity(TenantDTO dto) {
        if (dto == null) {
            return null;
        }

        Tenant tenant = new Tenant();
        tenant.setId(dto.getId());
        tenant.setName(dto.getName());
        tenant.setSubdomain(dto.getSubdomain());
        tenant.setTenantType(dto.getTenantType());
       
        tenant.setIsActive(dto.getIsActive());
        tenant.setCreatedAt(dto.getCreatedAt());
        tenant.setUpdatedAt(dto.getUpdatedAt());

        return tenant;
    }
}
