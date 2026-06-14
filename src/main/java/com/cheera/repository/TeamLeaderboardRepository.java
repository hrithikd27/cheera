package com.cheera.repository;

import com.cheera.entity.TeamLeaderboard;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TeamLeaderboardRepository extends JpaRepository<TeamLeaderboard, Long> {
    List<TeamLeaderboard> findByTournamentIdOrderByPointsDescGoalsForDesc(Long tournamentId);
    Optional<TeamLeaderboard> findByTournamentIdAndTeamId(Long tournamentId, Long teamId);
}
