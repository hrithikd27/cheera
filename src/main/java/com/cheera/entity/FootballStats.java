package com.cheera.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "football_stats")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(of = "id")
@ToString(exclude = "playerStats")
public class FootballStats {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "player_stats_id", nullable = false)
    private PlayerStats playerStats;

    @Builder.Default private int goals = 0;
    @Builder.Default private int assists = 0;
    @Builder.Default private int yellowCards = 0;
    @Builder.Default private int redCards = 0;
    @Builder.Default private int cleanSheets = 0;
    @Builder.Default private int minutesPlayed = 0;
    @Builder.Default private int saves = 0;
}
