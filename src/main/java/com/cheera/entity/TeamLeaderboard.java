package com.cheera.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "team_leaderboard", uniqueConstraints = {
        @UniqueConstraint(columnNames = {"tournament_id", "team_id"})
})
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(of = "id")
@ToString(exclude = {"tournament", "team"})
public class TeamLeaderboard {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "tournament_id", nullable = false)
    private Tournament tournament;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "team_id", nullable = false)
    private Team team;

    @Builder.Default private int matchesPlayed = 0;
    @Builder.Default private int wins = 0;
    @Builder.Default private int draws = 0;
    @Builder.Default private int losses = 0;
    @Builder.Default private int goalsFor = 0;
    @Builder.Default private int goalsAgainst = 0;
    @Builder.Default private int points = 0;
    private Integer position;
}
