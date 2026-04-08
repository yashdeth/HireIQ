package com.hireiq.dto.response;

import com.hireiq.entity.User;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AuthResponse {
    private String accessToken;
    private String refreshToken;
    private long expiresIn;
    private UserDto user;

    @Data
    @Builder
    public static class UserDto {
        private Long id;
        private String firstName;
        private String lastName;
        private String email;
        private String role;
        private String profileImageUrl;
        private boolean emailVerified;
    }

    public static AuthResponse fromUser(User user, String accessToken, String refreshToken, long expiresIn) {
        return AuthResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .expiresIn(expiresIn)
                .user(UserDto.builder()
                        .id(user.getId())
                        .firstName(user.getFirstName())
                        .lastName(user.getLastName())
                        .email(user.getEmail())
                        .role(user.getRole().getName().name())
                        .profileImageUrl(user.getProfileImageUrl())
                        .emailVerified(user.isEmailVerified())
                        .build())
                .build();
    }
}