package com.cheera.dto.request;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class MatchResultRequest {
    @NotNull
    private Long winnerId;

    private Integer score1;
    private Integer score2;
    private String scoreDetails;
}
