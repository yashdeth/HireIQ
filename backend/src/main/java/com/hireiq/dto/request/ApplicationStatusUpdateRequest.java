package com.hireiq.dto.request;

import com.hireiq.enums.ApplicationStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class ApplicationStatusUpdateRequest {
    @NotNull private ApplicationStatus status;
}