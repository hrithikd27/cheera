package com.cheera.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "individual_registrations", uniqueConstraints = {
        @UniqueConstraint(columnNames = {"tournament_id", "player_id"})
})
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(of = "id")
@ToString(exclude = {"tournament", "player"})
public class IndividualRegistration {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "tournament_id", nullable = false)
    private Tournament tournament;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "player_id", nullable = false)
    private User player;

    @Column(nullable = false, precision = 12, scale = 2)
    private BigDecimal registrationFee;

    @Column(nullable = false)
    @Builder.Default
    private String status = "CONFIRMED";

    @CreationTimestamp
    private LocalDateTime registeredAt;
}
