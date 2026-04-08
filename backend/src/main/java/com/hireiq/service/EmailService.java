package com.hireiq.service;

import com.hireiq.entity.User;

public interface EmailService {
    void sendVerificationEmail(User user, String token);
    void sendPasswordResetEmail(User user, String token);
    void sendWelcomeEmail(User user);
    void sendApplicationStatusUpdateEmail(User candidate, String jobTitle, String status);
    void sendShortlistedEmail(User candidate, String jobTitle, String recruiterName);
}