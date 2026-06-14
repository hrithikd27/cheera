package com.cheera.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "swimming_stats")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(of = "id")
@ToString(exclude = "playerStats")
public class SwimmingStats {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "player_stats_id", nullable = false)
    private PlayerStats playerStats;

    private Double bestTimeSeconds;
    @Column(length = 50)
    private String stroke;
    private Integer distanceMeters;
    @Builder.Default private int goldMedals = 0;
    @Builder.Default private int silverMedals = 0;
    @Builder.Default private int bronzeMedals = 0;
}
