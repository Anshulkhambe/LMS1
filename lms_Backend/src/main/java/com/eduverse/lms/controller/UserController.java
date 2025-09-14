package com.eduverse.lms.controller;

import com.eduverse.lms.dto.CreateUserRequest;
import com.eduverse.lms.dto.UserDTO;
import com.eduverse.lms.entity.RoleName;
import com.eduverse.lms.entity.User;
import com.eduverse.lms.mapper.UserMapper;
import com.eduverse.lms.service.UserService;

import java.util.HashSet;
import java.util.Set;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*", maxAge = 3600)
public class UserController {

    @Autowired
    private UserService userService;

    @Autowired
    private UserMapper userMapper;

    @GetMapping
    public ResponseEntity<List<UserDTO>> getAllUsers() {
        List<User> users = userService.getAllUsers();
        List<UserDTO> userDTOs = userMapper.toDTOList(users);
        return ResponseEntity.ok(userDTOs);
    }

    @GetMapping("/{id}")
    public ResponseEntity<UserDTO> getUserById(@PathVariable Long id) {
        return userService.getUserById(id)
                .map(user -> ResponseEntity.ok().body(userMapper.toDTO(user)))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/username/{username}")
    public ResponseEntity<UserDTO> getUserByUsername(@PathVariable String username) {
        return userService.getUserByUsername(username)
                .map(user -> ResponseEntity.ok().body(userMapper.toDTO(user)))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<UserDTO> createUser(@RequestBody CreateUserRequest request) {
        User user = new User(
                request.getUsername(),
                request.getEmail(),
                request.getPassword(),
                request.getFirstName(),
                request.getLastName()
        );
        user.setPhoneNumber(request.getPhoneNumber());
        
        // Convert string roles to RoleName enum
        Set<RoleName> roleNames = new HashSet<>();
        if (request.getRoles() != null) {
            for (String roleStr : request.getRoles()) {
                try {
                    roleNames.add(RoleName.valueOf(roleStr));
                } catch (IllegalArgumentException e) {
                    return ResponseEntity.badRequest().build();
                }
            }
        }
        
        User createdUser = userService.createUser(user, roleNames);
        return ResponseEntity.ok(userMapper.toDTO(createdUser));
    }

    @PutMapping("/{id}")
    public ResponseEntity<UserDTO> updateUser(@PathVariable Long id, @RequestBody UserDTO userDetails) {
        try {
            User userEntity = userMapper.toEntity(userDetails);
            User updatedUser = userService.updateUser(id, userEntity);
            return ResponseEntity.ok(userMapper.toDTO(updatedUser));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {
        try {
            userService.deleteUser(id);
            return ResponseEntity.ok().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/tenant/{tenantId}")
    public ResponseEntity<List<UserDTO>> getUsersByTenant(@PathVariable Long tenantId) {
        List<User> users = userService.getUsersByTenant(tenantId);
        List<UserDTO> userDTOs = userMapper.toDTOList(users);
        return ResponseEntity.ok(userDTOs);
    }

    @GetMapping("/tenant/{tenantId}/role/{roleName}")
    public ResponseEntity<List<UserDTO>> getUsersByRoleAndTenant(@PathVariable Long tenantId, @PathVariable String roleName) {
        List<User> users = userService.getUsersByRoleAndTenant(roleName, tenantId);
        List<UserDTO> userDTOs = userMapper.toDTOList(users);
        return ResponseEntity.ok(userDTOs);
    }

    @GetMapping("/parent/{parentId}/children")
    public ResponseEntity<List<UserDTO>> getChildrenByParent(@PathVariable Long parentId) {
        List<User> children = userService.getChildrenByParent(parentId);
        List<UserDTO> childrenDTOs = userMapper.toDTOList(children);
        return ResponseEntity.ok(childrenDTOs);
    }

}
