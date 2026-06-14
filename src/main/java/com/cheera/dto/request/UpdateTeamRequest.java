package com.cheera.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class UpdateTeamRequest {
    @NotBlank
    @Size(min = 2, max = 50)
    private String customName;
}
