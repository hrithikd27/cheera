package com.cheera.repository;

import com.cheera.entity.PlayerStats;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PlayerStatsRepository extends JpaRepository<PlayerStats, Long> {
    Optional<PlayerStats> findByPlayerIdAndTournamentId(Long playerId, Long tournamentId);
    List<PlayerStats> findByPlayerId(Long playerId);
    List<PlayerStats> findByTournamentId(Long tournamentId);
    List<PlayerStats> findByTournamentIdOrderByTotalPointsDesc(Long tournamentId);
}
