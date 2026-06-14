package com.cheera.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "chess_stats")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(of = "id")
@ToString(exclude = "playerStats")
public class ChessStats {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "player_stats_id", nullable = false)
    private PlayerStats playerStats;

    @Builder.Default private int eloRating = 1000;
    @Builder.Default private int wins = 0;
    @Builder.Default private int losses = 0;
    @Builder.Default private int draws = 0;
    @Builder.Default private int gamesPlayed = 0;
}
