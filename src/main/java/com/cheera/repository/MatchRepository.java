package com.cheera.repository;

import com.cheera.entity.Match;
import com.cheera.enums.MatchStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MatchRepository extends JpaRepository<Match, Long> {
    List<Match> findByTournamentId(Long tournamentId);
    List<Match> findByTournamentIdAndStatus(Long tournamentId, MatchStatus status);

    @Query("SELECT m FROM Match m WHERE m.tournament.id = :tid AND (m.team1.id = :teamId OR m.team2.id = :teamId)")
    List<Match> findByTournamentIdAndTeamId(Long tid, Long teamId);

    @Query("SELECT m FROM Match m WHERE m.tournament.id = :tid AND (m.player1.id = :playerId OR m.player2.id = :playerId)")
    List<Match> findByTournamentIdAndPlayerId(Long tid, Long playerId);
}
