package com.cheera.dto.response;

import com.cheera.enums.TeamStatus;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;

@Data
@Builder
public class TeamResponse {
    private Long id;
    private Long tournamentId;
    private String defaultName;
    private String customName;
    private String displayName;
    private Long ownerId;
    private String ownerName;
    private BigDecimal bidAmount;
    private Integer points;
    private TeamStatus status;
    private List<TeamPlayerResponse> players;

    @Data
    @Builder
    public static class TeamPlayerResponse {
        private Long playerId;
        private String playerName;
        private String username;
        private String status;
        private BigDecimal registrationFeePaid;
        private boolean isTeamOwner;
    }
}
