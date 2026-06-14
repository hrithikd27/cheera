package com.cheera.dto.response;

import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@Builder
public class LeaderboardResponse {
    private Long tournamentId;
    private String tournamentName;
    private List<TeamEntry> teamLeaderboard;
    private List<PlayerEntry> playerLeaderboard;

    @Data
    @Builder
    public static class TeamEntry {
        private Integer position;
        private Long teamId;
        private String teamName;
        private int matchesPlayed;
        private int wins;
        private int draws;
        private int losses;
        private int goalsFor;
        private int goalsAgainst;
        private int goalDifference;
        private int points;
    }

    @Data
    @Builder
    public static class PlayerEntry {
        private Integer rank;
        private Long playerId;
        private String playerName;
        private String username;
        private int matchesPlayed;
        private int matchesWon;
        private int totalPoints;
    }
}
