package com.hireiq.controller;

import com.hireiq.dto.response.ApiResponse;
import com.hireiq.dto.response.ApplicationResponse;
import com.hireiq.service.ApplicationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/v1/applications")
@RequiredArgsConstructor
@Tag(name = "Applications", description = "Application operations (primarily for recruiters)")
public class ApplicationController {

    private final ApplicationService applicationService;

    @GetMapping("/job/{jobId}")
    @Operation(summary = "Get applications for a job (recruiter only)")
    public ResponseEntity<ApiResponse<Page<ApplicationResponse>>> getApplicationsByJob(
            @PathVariable Long jobId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        Pageable pageable = PageRequest.of(page, size);
        return ResponseEntity.ok(ApiResponse.success("Applications fetched", applicationService.getApplicationsByJob(jobId, pageable)));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get application by ID")
    public ResponseEntity<ApiResponse<ApplicationResponse>> getApplication(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Application fetched", applicationService.getApplicationById(id)));
    }
}