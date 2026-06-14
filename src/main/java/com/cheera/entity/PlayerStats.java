package com.cheera.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "player_stats", uniqueConstraints = {
        @UniqueConstraint(columnNames = {"player_id", "tournament_id"})
})
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(of = "id")
@ToString(exclude = {"player", "tournament", "sport", "cricketStats", "footballStats", "racquetStats", "swimmingStats", "chessStats"})
public class PlayerStats {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "player_id", nullable = false)
    private User player;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "tournament_id", nullable = false)
    private Tournament tournament;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "sport_id", nullable = false)
    private Sport sport;

    @Builder.Default
    private int matchesPlayed = 0;
    @Builder.Default
    private int matchesWon = 0;
    @Builder.Default
    private int matchesLost = 0;
    @Builder.Default
    private int matchesDrawn = 0;
    @Builder.Default
    private int totalPoints = 0;

    @OneToOne(mappedBy = "playerStats", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private CricketStats cricketStats;

    @OneToOne(mappedBy = "playerStats", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private FootballStats footballStats;

    @OneToOne(mappedBy = "playerStats", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private RacquetStats racquetStats;

    @OneToOne(mappedBy = "playerStats", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private SwimmingStats swimmingStats;

    @OneToOne(mappedBy = "playerStats", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private ChessStats chessStats;
}
