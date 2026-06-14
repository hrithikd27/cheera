package com.cheera.entity;

import com.cheera.enums.SportName;
import com.cheera.enums.SportType;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "sports")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(of = "id")
public class Sport {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    @Column(unique = true, nullable = false)
    private SportName name;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private SportType type;

    private Integer maxTeamSize;
    private Integer minTeamSize;

    @Column(length = 500)
    private String description;

    private String iconUrl;
}
