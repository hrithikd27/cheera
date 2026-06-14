package com.cheera.repository;

import com.cheera.entity.Team;
import com.cheera.enums.TeamStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TeamRepository extends JpaRepository<Team, Long> {
    List<Team> findByTournamentId(Long tournamentId);
    List<Team> findByTournamentIdAndStatus(Long tournamentId, TeamStatus status);
    Optional<Team> findByTournamentIdAndOwnerId(Long tournamentId, Long ownerId);
    boolean existsByTournamentIdAndOwnerId(Long tournamentId, Long ownerId);
}
