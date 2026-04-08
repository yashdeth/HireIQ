package com.hireiq.service.impl;

import com.hireiq.entity.User;
import com.hireiq.service.EmailService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class EmailServiceImpl implements EmailService {

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username}")
    private String fromEmail;

    @Value("${app.base-url}")
    private String baseUrl;

    @Override
    public void sendVerificationEmail(User user, String token) {
        String verifyUrl = baseUrl + "/api/v1/auth/verify-email?token=" + token;
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(fromEmail);
        message.setTo(user.getEmail());
        message.setSubject("Verify your HireIQ account");
        message.setText("Hello " + user.getFirstName() + ",\n\n" +
                "Please click the link below to verify your email address:\n" +
                verifyUrl + "\n\n" +
                "This link expires in 24 hours.\n\n" +
                "Thank you,\nHireIQ Team");
        mailSender.send(message);
        log.info("Verification email sent to {}", user.getEmail());
    }

    @Override
    public void sendPasswordResetEmail(User user, String token) {
        String resetUrl = baseUrl + "/reset-password?token=" + token;
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(fromEmail);
        message.setTo(user.getEmail());
        message.setSubject("Reset your HireIQ password");
        message.setText("Hello " + user.getFirstName() + ",\n\n" +
                "Click the link below to reset your password:\n" +
                resetUrl + "\n\n" +
                "This link expires in 1 hour.\n\n" +
                "If you didn't request this, ignore this email.\n\n" +
                "Thank you,\nHireIQ Team");
        mailSender.send(message);
        log.info("Password reset email sent to {}", user.getEmail());
    }

    @Override
    public void sendWelcomeEmail(User user) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(fromEmail);
        message.setTo(user.getEmail());
        message.setSubject("Welcome to HireIQ!");
        message.setText("Hello " + user.getFirstName() + ",\n\n" +
                "Your account has been successfully verified. Welcome to HireIQ!\n\n" +
                "Start exploring jobs, upload your resume, and get AI-powered insights.\n\n" +
                "Thank you,\nHireIQ Team");
        mailSender.send(message);
        log.info("Welcome email sent to {}", user.getEmail());
    }

    @Override
    public void sendApplicationStatusUpdateEmail(User candidate, String jobTitle, String status) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(fromEmail);
        message.setTo(candidate.getEmail());
        message.setSubject("Application status update: " + jobTitle);
        message.setText("Hello " + candidate.getFirstName() + ",\n\n" +
                "Your application for '" + jobTitle + "' has been " + status + ".\n\n" +
                "Login to your HireIQ dashboard for more details.\n\n" +
                "Thank you,\nHireIQ Team");
        mailSender.send(message);
    }

    @Override
    public void sendShortlistedEmail(User candidate, String jobTitle, String recruiterName) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(fromEmail);
        message.setTo(candidate.getEmail());
        message.setSubject("Congratulations! You've been shortlisted for " + jobTitle);
        message.setText("Hello " + candidate.getFirstName() + ",\n\n" +
                "Great news! You've been shortlisted for the position '" + jobTitle + "' by " + recruiterName + ".\n\n" +
                "The recruiter will contact you soon for the next steps.\n\n" +
                "Best of luck,\nHireIQ Team");
        mailSender.send(message);
    }
}