package com.cheera.service;

import com.cheera.dto.request.CreateTournamentRequest;
import com.cheera.dto.response.TournamentResponse;
import com.cheera.entity.*;
import com.cheera.enums.*;
import com.cheera.exception.AppException;
import com.cheera.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TournamentService {

    private final TournamentRepository tournamentRepository;
    private final SportRepository sportRepository;
    private final TeamRepository teamRepository;
    private final AuctionRepository auctionRepository;
    private final TeamLeaderboardRepository leaderboardRepository;
    private final UserService userService;

    @Transactional
    public TournamentResponse createTournament(CreateTournamentRequest req) {
        User admin = userService.getCurrentUser();
        Sport sport = sportRepository.findByName(req.getSportName())
                .orElseThrow(() -> new AppException("Sport not found", HttpStatus.NOT_FOUND));

        Tournament tournament = Tournament.builder()
                .name(req.getName())
                .sport(sport)
                .level(req.getLevel())
                .city(req.getCity())
                .state(req.getState())
                .minRegistrationFee(req.getMinRegistrationFee())
                .totalTeams(req.getTotalTeams())
                .registrationDeadline(req.getRegistrationDeadline())
                .auctionStartDate(req.getAuctionStartDate())
                .auctionEndDate(req.getAuctionEndDate())
                .startDate(req.getStartDate())
                .endDate(req.getEndDate())
                .description(req.getDescription())
                .createdBy(admin)
                .status(TournamentStatus.DRAFT)
                .build();
        tournament = tournamentRepository.save(tournament);

        if (sport.getType() == SportType.TEAM && req.getTotalTeams() != null) {
            List<Team> teams = new ArrayList<>();
            for (int i = 1; i <= req.getTotalTeams(); i++) {
                Team team = Team.builder()
                        .tournament(tournament)
                        .defaultName("Team " + i)
                        .status(TeamStatus.AVAILABLE)
                        .points(0)
                        .build();
                teams.add(team);
            }
            List<Team> savedTeams = teamRepository.saveAll(teams);

            if (req.getAuctionStartDate() != null && req.getAuctionEndDate() != null) {
                for (Team team : savedTeams) {
                    Auction auction = Auction.builder()
                            .tournament(tournament)
                            .team(team)
                            .status(AuctionStatus.SCHEDULED)
                            .startTime(req.getAuctionStartDate())
                            .endTime(req.getAuctionEndDate())
                            .minBid(req.getMinRegistrationFee())
                            .currentBid(req.getMinRegistrationFee())
                            .build();
                    auctionRepository.save(auction);
                }
            }
        }

        return toResponse(tournament);
    }

    @Transactional
    public TournamentResponse updateStatus(Long id, TournamentStatus status) {
        Tournament t = getTournamentEntity(id);
        t.setStatus(status);

        if (status == TournamentStatus.AUCTION_LIVE) {
            auctionRepository.findByTournamentId(id).forEach(a -> {
                if (a.getStatus() == AuctionStatus.SCHEDULED) {
                    a.setStatus(AuctionStatus.LIVE);
                    auctionRepository.save(a);
                }
            });
        }

        if (status == TournamentStatus.IN_PROGRESS) {
            List<Team> soldTeams = teamRepository.findByTournamentIdAndStatus(id, TeamStatus.SOLD);
            soldTeams.forEach(team -> {
                leaderboardRepository.findByTournamentIdAndTeamId(id, team.getId())
                        .ifPresentOrElse(lb -> {}, () -> {
                            TeamLeaderboard lb = TeamLeaderboard.builder()
                                    .tournament(t)
                                    .team(team)
                                    .build();
                            leaderboardRepository.save(lb);
                        });
            });
        }

        tournamentRepository.save(t);
        return toResponse(t);
    }

    public List<TournamentResponse> getAllTournaments() {
        return tournamentRepository.findAll().stream().map(this::toResponse).toList();
    }

    public TournamentResponse getTournament(Long id) {
        return toResponse(getTournamentEntity(id));
    }

    public List<TournamentResponse> getByStatus(TournamentStatus status) {
        return tournamentRepository.findByStatus(status).stream().map(this::toResponse).toList();
    }

    public Tournament getTournamentEntity(Long id) {
        return tournamentRepository.findById(id)
                .orElseThrow(() -> new AppException("Tournament not found", HttpStatus.NOT_FOUND));
    }

    public TournamentResponse toResponse(Tournament t) {
        BigDecimal pool = t.getMinRegistrationFee() != null && t.getTotalTeams() != null
                ? t.getMinRegistrationFee().multiply(BigDecimal.valueOf(t.getTotalTeams()))
                : BigDecimal.ZERO;

        return TournamentResponse.builder()
                .id(t.getId())
                .name(t.getName())
                .sportName(t.getSport().getName())
                .sportType(t.getSport().getType())
                .level(t.getLevel())
                .city(t.getCity())
                .state(t.getState())
                .status(t.getStatus())
                .minRegistrationFee(t.getMinRegistrationFee())
                .totalTeams(t.getTotalTeams())
                .registrationDeadline(t.getRegistrationDeadline())
                .auctionStartDate(t.getAuctionStartDate())
                .auctionEndDate(t.getAuctionEndDate())
                .startDate(t.getStartDate())
                .endDate(t.getEndDate())
                .description(t.getDescription())
                .createdAt(t.getCreatedAt())
                .winnerPrize(pool.compareTo(BigDecimal.ZERO) > 0 ? pool.divide(BigDecimal.valueOf(2), 2, RoundingMode.HALF_UP) : null)
                .runnerUpPrize(pool.compareTo(BigDecimal.ZERO) > 0 ? pool.divide(BigDecimal.valueOf(3), 2, RoundingMode.HALF_UP) : null)
                .build();
    }
}
