package com.cheera.dto.response;

import com.cheera.enums.AuctionStatus;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
public class AuctionResponse {
    private Long id;
    private Long tournamentId;
    private Long teamId;
    private String teamName;
    private AuctionStatus status;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private BigDecimal minBid;
    private BigDecimal currentBid;
    private Long currentWinnerId;
    private String currentWinnerName;
    private List<BidResponse> recentBids;

    @Data
    @Builder
    public static class BidResponse {
        private Long id;
        private Long bidderId;
        private String bidderName;
        private BigDecimal amount;
        private LocalDateTime createdAt;
        private boolean active;
    }
}
