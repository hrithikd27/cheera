package com.cheera.dto.request;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class ScheduleMatchRequest {
    private Long team1Id;
    private Long team2Id;
    private Long player1Id;
    private Long player2Id;

    @NotNull
    private LocalDateTime matchDate;

    private String venue;
    private String round;
}
