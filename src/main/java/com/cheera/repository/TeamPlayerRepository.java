package com.cheera.repository;

import com.cheera.entity.TeamPlayer;
import com.cheera.enums.TeamPlayerStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TeamPlayerRepository extends JpaRepository<TeamPlayer, Long> {
    List<TeamPlayer> findByTeamId(Long teamId);
    List<TeamPlayer> findByTeamIdAndStatus(Long teamId, TeamPlayerStatus status);
    Optional<TeamPlayer> findByTeamIdAndPlayerId(Long teamId, Long playerId);
    List<TeamPlayer> findByPlayerId(Long playerId);
    List<TeamPlayer> findByPlayerIdAndStatus(Long playerId, TeamPlayerStatus status);
    boolean existsByTeamIdAndPlayerId(Long teamId, Long playerId);
    long countByTeamIdAndStatus(Long teamId, TeamPlayerStatus status);
}
