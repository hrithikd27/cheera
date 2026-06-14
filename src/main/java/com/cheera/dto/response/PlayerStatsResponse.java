package com.cheera.dto.response;

import com.cheera.enums.SportName;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class PlayerStatsResponse {
    private Long id;
    private Long playerId;
    private String playerName;
    private Long tournamentId;
    private String tournamentName;
    private SportName sportName;
    private int matchesPlayed;
    private int matchesWon;
    private int matchesLost;
    private int matchesDrawn;
    private int totalPoints;

    private CricketStatsDto cricketStats;
    private FootballStatsDto footballStats;
    private RacquetStatsDto racquetStats;
    private SwimmingStatsDto swimmingStats;
    private ChessStatsDto chessStats;

    @Data @Builder
    public static class CricketStatsDto {
        private int runsScored;
        private int ballsFaced;
        private int wicketsTaken;
        private double oversBowled;
        private int catches;
        private int fifties;
        private int hundreds;
        private int sixes;
        private int fours;
    }

    @Data @Builder
    public static class FootballStatsDto {
        private int goals;
        private int assists;
        private int yellowCards;
        private int redCards;
        private int cleanSheets;
        private int minutesPlayed;
    }

    @Data @Builder
    public static class RacquetStatsDto {
        private int aces;
        private int doubleFaults;
        private int winners;
        private int unforcedErrors;
        private int setsWon;
        private int setsLost;
        private int gamesWon;
        private int gamesLost;
    }

    @Data @Builder
    public static class SwimmingStatsDto {
        private Double bestTimeSeconds;
        private String stroke;
        private Integer distanceMeters;
        private int goldMedals;
        private int silverMedals;
        private int bronzeMedals;
    }

    @Data @Builder
    public static class ChessStatsDto {
        private int eloRating;
        private int wins;
        private int losses;
        private int draws;
        private int gamesPlayed;
    }
}
