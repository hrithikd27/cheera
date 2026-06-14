package com.cheera.dto.request;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class TeamPlayerRequest {
    @NotNull
    private Long playerId;

    private BigDecimal registrationFee;
}
