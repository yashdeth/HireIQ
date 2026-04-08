package com.hireiq.service;

import com.hireiq.repository.EmailVerificationTokenRepository;
import com.hireiq.repository.PasswordResetTokenRepository;
import com.hireiq.repository.RefreshTokenRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
@Slf4j
public class SchedulerService {

    private final RefreshTokenRepository refreshTokenRepository;
    private final EmailVerificationTokenRepository emailVerificationTokenRepository;
    private final PasswordResetTokenRepository passwordResetTokenRepository;

    @Scheduled(cron = "0 0 3 * * ?") // daily at 3 AM
    @Transactional
    public void cleanupExpiredTokens() {
        LocalDateTime now = LocalDateTime.now();
        long deletedRefresh = refreshTokenRepository.deleteByExpiryDateBeforeAndRevokedTrue(now);
        long deletedEmail = emailVerificationTokenRepository.deleteByExpiryDateBefore(now);
        long deletedPassword = passwordResetTokenRepository.deleteByExpiryDateBefore(now);
        log.info("Cleaned up expired tokens: refresh={}, email={}, password={}", deletedRefresh, deletedEmail, deletedPassword);
    }
}