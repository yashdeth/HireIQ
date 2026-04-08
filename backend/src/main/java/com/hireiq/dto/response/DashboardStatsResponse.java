package com.hireiq.dto.response;

import lombok.Builder;
import lombok.Data;

import java.util.Map;

@Data
@Builder
public class DashboardStatsResponse {
    // Common
    private Long totalUsers;
    private Long totalCandidates;
    private Long totalRecruiters;

    // Recruiter
    private Long totalJobs;
    private Long openJobs;
    private Long totalApplications;
    private Long shortlisted;
    private Long rejected;
    private Long selected;
    private Map<String, Long> applicationsByStatus;

    // Admin
    private Long totalCompanies;
    private Long totalActiveJobs;
    private Long totalInterviews;
    private Map<String, Long> registrationsLast7Days;
    private Map<String, Long> applicationsLast30Days;
}
