package com.cheera.dto.response;

import com.cheera.enums.TransactionType;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
public class WalletResponse {
    private Long id;
    private BigDecimal balance;
    private LocalDateTime updatedAt;
    private List<TransactionResponse> transactions;

    @Data
    @Builder
    public static class TransactionResponse {
        private Long id;
        private BigDecimal amount;
        private TransactionType type;
        private String description;
        private String referenceId;
        private LocalDateTime createdAt;
    }
}
