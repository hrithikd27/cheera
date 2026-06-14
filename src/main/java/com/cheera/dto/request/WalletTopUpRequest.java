package com.cheera.dto.request;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class WalletTopUpRequest {
    @NotNull
    @DecimalMin("100.0")
    private BigDecimal amount;

    private String paymentReference;
}
