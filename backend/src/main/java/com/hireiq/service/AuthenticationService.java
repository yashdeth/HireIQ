package com.hireiq.service;

import com.hireiq.dto.request.ForgotPasswordRequest;
import com.hireiq.dto.request.LoginRequest;
import com.hireiq.dto.request.RegisterRequest;
import com.hireiq.dto.request.ResetPasswordRequest;
import com.hireiq.dto.response.AuthResponse;

public interface AuthenticationService {
    AuthResponse register(RegisterRequest request);
    AuthResponse login(LoginRequest request);
    AuthResponse refreshToken(String refreshToken);
    void logout(String refreshToken);
    void verifyEmail(String token);
    void forgotPassword(ForgotPasswordRequest request);
    void resetPassword(ResetPasswordRequest request);
}