package com.hireiq.dto.response;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class UserResponse {
    private Long id;
    private String firstName;
    private String lastName;
    private String email;
    private String role;
    private boolean enabled;
    private boolean emailVerified;
    private boolean accountNonLocked;
    private LocalDateTime lastLoginAt;
    private LocalDateTime createdAt;
}