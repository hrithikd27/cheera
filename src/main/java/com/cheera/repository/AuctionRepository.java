package com.cheera.repository;

import com.cheera.entity.Auction;
import com.cheera.enums.AuctionStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface AuctionRepository extends JpaRepository<Auction, Long> {
    List<Auction> findByTournamentId(Long tournamentId);
    List<Auction> findByTournamentIdAndStatus(Long tournamentId, AuctionStatus status);
    Optional<Auction> findByTeamId(Long teamId);
    List<Auction> findByStatusAndEndTimeBefore(AuctionStatus status, LocalDateTime time);
}
