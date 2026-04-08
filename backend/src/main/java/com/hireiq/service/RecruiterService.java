package com.hireiq.service;

import com.hireiq.dto.response.DashboardStatsResponse;
import com.hireiq.dto.response.RecruiterProfileResponse;
import com.hireiq.dto.request.RecruiterProfileRequest;

public interface RecruiterService {
    RecruiterProfileResponse getProfile(Long userId);
    RecruiterProfileResponse updateProfile(Long userId, RecruiterProfileRequest request);
    DashboardStatsResponse getDashboardStats(Long recruiterId);
}