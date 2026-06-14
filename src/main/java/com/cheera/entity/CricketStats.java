package com.cheera.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "cricket_stats")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(of = "id")
@ToString(exclude = "playerStats")
public class CricketStats {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "player_stats_id", nullable = false)
    private PlayerStats playerStats;

    @Builder.Default private int runsScored = 0;
    @Builder.Default private int ballsFaced = 0;
    @Builder.Default private int wicketsTaken = 0;
    @Builder.Default private double oversBowled = 0.0;
    @Builder.Default private int catches = 0;
    @Builder.Default private int fifties = 0;
    @Builder.Default private int hundreds = 0;
    @Builder.Default private int sixes = 0;
    @Builder.Default private int fours = 0;
    @Builder.Default private int runsConceded = 0;
}
