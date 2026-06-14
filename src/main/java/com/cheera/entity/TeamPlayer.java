package com.cheera.entity;

import com.cheera.enums.TeamPlayerStatus;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "team_players", uniqueConstraints = {
        @UniqueConstraint(columnNames = {"team_id", "player_id"})
})
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(of = "id")
@ToString(exclude = {"team", "player"})
public class TeamPlayer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "team_id", nullable = false)
    private Team team;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "player_id", nullable = false)
    private User player;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Builder.Default
    private TeamPlayerStatus status = TeamPlayerStatus.PENDING_REQUEST;

    @Column(precision = 12, scale = 2)
    private BigDecimal registrationFeePaid;

    @Builder.Default
    private boolean isTeamOwner = false;

    @CreationTimestamp
    private LocalDateTime joinedAt;
}
