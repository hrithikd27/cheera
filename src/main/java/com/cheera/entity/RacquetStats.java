package com.cheera.entity;

import jakarta.persistence.*;
import lombok.*;

// Covers Tennis, Badminton, Squash, Pickleball, Table Tennis
@Entity
@Table(name = "racquet_stats")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(of = "id")
@ToString(exclude = "playerStats")
public class RacquetStats {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "player_stats_id", nullable = false)
    private PlayerStats playerStats;

    @Builder.Default private int aces = 0;
    @Builder.Default private int doubleFaults = 0;
    @Builder.Default private int winners = 0;
    @Builder.Default private int unforcedErrors = 0;
    @Builder.Default private int setsWon = 0;
    @Builder.Default private int setsLost = 0;
    @Builder.Default private int gamesWon = 0;
    @Builder.Default private int gamesLost = 0;
}
