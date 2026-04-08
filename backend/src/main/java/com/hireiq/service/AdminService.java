package com.hireiq.service;

import com.hireiq.dto.response.DashboardStatsResponse;
import com.hireiq.dto.response.UserResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface AdminService {
    DashboardStatsResponse getDashboardStats();
    Page<UserResponse> getAllUsers(Pageable pageable);
    void approveRecruiter(Long userId);
    void suspendUser(Long userId);
    void deleteUser(Long userId);
}