package com.cheera.repository;

import com.cheera.entity.Tournament;
import com.cheera.enums.TournamentLevel;
import com.cheera.enums.TournamentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TournamentRepository extends JpaRepository<Tournament, Long> {
    List<Tournament> findBySportIdAndStatus(Long sportId, TournamentStatus status);
    List<Tournament> findByLevelAndCity(TournamentLevel level, String city);
    List<Tournament> findByLevelAndState(TournamentLevel level, String state);
    List<Tournament> findByStatus(TournamentStatus status);

    @Query("SELECT t FROM Tournament t WHERE t.status IN :statuses ORDER BY t.startDate ASC")
    List<Tournament> findByStatusIn(List<TournamentStatus> statuses);

    List<Tournament> findByCreatedById(Long adminId);
}
