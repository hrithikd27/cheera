package com.cheera.repository;

import com.cheera.entity.OpenMarketPlayer;
import com.cheera.enums.MarketStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OpenMarketPlayerRepository extends JpaRepository<OpenMarketPlayer, Long> {
    List<OpenMarketPlayer> findByTournamentIdAndStatus(Long tournamentId, MarketStatus status);
    Optional<OpenMarketPlayer> findByTournamentIdAndPlayerId(Long tournamentId, Long playerId);
    List<OpenMarketPlayer> findByPlayerId(Long playerId);
    boolean existsByTournamentIdAndPlayerId(Long tournamentId, Long playerId);
}
