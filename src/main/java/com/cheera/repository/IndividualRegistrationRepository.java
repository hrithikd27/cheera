package com.cheera.repository;

import com.cheera.entity.IndividualRegistration;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface IndividualRegistrationRepository extends JpaRepository<IndividualRegistration, Long> {
    List<IndividualRegistration> findByTournamentId(Long tournamentId);
    Optional<IndividualRegistration> findByTournamentIdAndPlayerId(Long tournamentId, Long playerId);
    List<IndividualRegistration> findByPlayerId(Long playerId);
    boolean existsByTournamentIdAndPlayerId(Long tournamentId, Long playerId);
}
