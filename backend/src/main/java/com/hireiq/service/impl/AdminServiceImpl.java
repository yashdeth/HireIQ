package com.hireiq.service.impl;

import com.hireiq.enums.RoleName;
import com.hireiq.enums.JobStatus;
import com.hireiq.dto.response.DashboardStatsResponse;
import com.hireiq.dto.response.UserResponse;
import com.hireiq.entity.User;
import com.hireiq.exception.BadRequestException;
import com.hireiq.exception.ResourceNotFoundException;
import com.hireiq.repository.*;
import com.hireiq.service.AdminService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Slf4j
public class AdminServiceImpl implements AdminService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final JobRepository jobRepository;
    private final ApplicationRepository applicationRepository;
    private final CompanyRepository companyRepository;
    private final InterviewRepository interviewRepository;
    private final ActivityLogRepository activityLogRepository;

    @Override
    public DashboardStatsResponse getDashboardStats() {
        long totalUsers = userRepository.count();
        long totalCandidates = userRepository.countByRole_Name(RoleName.CANDIDATE);
        long totalRecruiters = userRepository.countByRole_Name(RoleName.RECRUITER);
        long totalCompanies = companyRepository.count();
        long totalJobs = jobRepository.count();
        long totalActiveJobs = jobRepository.countByStatus(JobStatus.OPEN);
        long totalApplications = applicationRepository.count();
        long totalInterviews = interviewRepository.count();

        // Registrations last 7 days
        Map<String, Long> registrations = new HashMap<>();
        for (int i = 6; i >= 0; i--) {
            LocalDate date = LocalDate.now().minusDays(i);
            long count = userRepository.countByCreatedAtDate(date);
            registrations.put(date.toString(), count);
        }

        // Applications last 30 days
        Map<String, Long> applications = new HashMap<>();
        for (int i = 29; i >= 0; i--) {
            LocalDate date = LocalDate.now().minusDays(i);
            long count = applicationRepository.countByAppliedAtDate(date);
            applications.put(date.toString(), count);
        }

        return DashboardStatsResponse.builder()
                .totalUsers(totalUsers)
                .totalCandidates(totalCandidates)
                .totalRecruiters(totalRecruiters)
                .totalCompanies(totalCompanies)
                .totalJobs(totalJobs)
                .totalActiveJobs(totalActiveJobs)
                .totalApplications(totalApplications)
                .totalInterviews(totalInterviews)
                .registrationsLast7Days(registrations)
                .applicationsLast30Days(applications)
                .build();
    }

    @Override
    public Page<UserResponse> getAllUsers(Pageable pageable) {
        return userRepository.findAll(pageable)
                .map(this::toUserResponse);
    }

    @Override
    @Transactional
    public void approveRecruiter(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        if (!user.getRole().getName().equals(RoleName.RECRUITER)) {
            throw new BadRequestException("User is not a recruiter");
        }
        user.setEnabled(true);
        user.setEmailVerified(true);
        userRepository.save(user);
        log.info("Recruiter approved: {}", userId);
    }

    @Override
    @Transactional
    public void suspendUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        user.setAccountNonLocked(false);
        userRepository.save(user);
        log.info("User suspended: {}", userId);
    }

    @Override
    @Transactional
    public void deleteUser(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        // Soft delete by disabling
        user.setEnabled(false);
        user.setAccountNonLocked(false);
        userRepository.save(user);
        log.info("User disabled: {}", userId);
    }

    private UserResponse toUserResponse(User user) {
        return UserResponse.builder()
                .id(user.getId())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .email(user.getEmail())
                .role(user.getRole().getName().name())
                .enabled(user.isEnabled())
                .emailVerified(user.isEmailVerified())
                .accountNonLocked(user.isAccountNonLocked())
                .lastLoginAt(user.getLastLoginAt())
                .createdAt(user.getCreatedAt())
                .build();
    }
}