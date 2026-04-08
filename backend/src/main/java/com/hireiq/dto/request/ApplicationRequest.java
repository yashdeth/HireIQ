package com.hireiq.dto.request;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class ApplicationRequest {
    @NotNull private Long jobId;
    private Long resumeId; // if null, use active resume
}