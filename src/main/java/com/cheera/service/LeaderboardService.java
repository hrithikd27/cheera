package com.cheera.service;

import com.cheera.dto.response.LeaderboardResponse;
import com.cheera.entity.*;
import com.cheera.enums.SportType;
import com.cheera.exception.AppException;
import com.cheera.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.concurrent.atomic.AtomicInteger;

@Service
@RequiredArgsConstructor
public class LeaderboardService {

    private final TeamLeaderboardRepository teamLeaderboardRepository;
    private final PlayerStatsRepository playerStatsRepository;
    private final TournamentRepository tournamentRepository;

    public LeaderboardResponse getLeaderboard(Long tournamentId) {
        Tournament tournament = tournamentRepository.findById(tournamentId)
                .orElseThrow(() -> new AppException("Tournament not found", HttpStatus.NOT_FOUND));

        List<LeaderboardResponse.TeamEntry> teamEntries = null;
        List<LeaderboardResponse.PlayerEntry> playerEntries = null;

        if (tournament.getSport().getType() == SportType.TEAM) {
            List<TeamLeaderboard> teamLBs = teamLeaderboardRepository
                    .findByTournamentIdOrderByPointsDescGoalsForDesc(tournamentId);
            AtomicInteger pos = new AtomicInteger(1);
            teamEntries = teamLBs.stream().map(lb -> {
                lb.setPosition(pos.getAndIncrement());
                return LeaderboardResponse.TeamEntry.builder()
                        .position(lb.getPosition())
                        .teamId(lb.getTeam().getId())
                        .teamName(lb.getTeam().getDisplayName())
                        .matchesPlayed(lb.getMatchesPlayed())
                        .wins(lb.getWins())
                        .draws(lb.getDraws())
                        .losses(lb.getLosses())
                        .goalsFor(lb.getGoalsFor())
                        .goalsAgainst(lb.getGoalsAgainst())
                        .goalDifference(lb.getGoalsFor() - lb.getGoalsAgainst())
                        .points(lb.getPoints())
                        .build();
            }).toList();
        }

        List<PlayerStats> pStats = playerStatsRepository.findByTournamentIdOrderByTotalPointsDesc(tournamentId);
        AtomicInteger rank = new AtomicInteger(1);
        playerEntries = pStats.stream().map(ps -> LeaderboardResponse.PlayerEntry.builder()
                .rank(rank.getAndIncrement())
                .playerId(ps.getPlayer().getId())
                .playerName(ps.getPlayer().getFullName())
                .username(ps.getPlayer().getUsername())
                .matchesPlayed(ps.getMatchesPlayed())
                .matchesWon(ps.getMatchesWon())
                .totalPoints(ps.getTotalPoints())
                .build()).toList();

        return LeaderboardResponse.builder()
                .tournamentId(tournamentId)
                .tournamentName(tournament.getName())
                .teamLeaderboard(teamEntries)
                .playerLeaderboard(playerEntries)
                .build();
    }

    @Transactional
    public void updateTeamLeaderboard(Long tournamentId, Long teamId, boolean won, boolean draw,
                                      int goalsFor, int goalsAgainst) {
        Tournament tournament = tournamentRepository.findById(tournamentId)
                .orElseThrow(() -> new AppException("Tournament not found", HttpStatus.NOT_FOUND));

        TeamLeaderboard lb = teamLeaderboardRepository.findByTournamentIdAndTeamId(tournamentId, teamId)
                .orElseGet(() -> {
                    Team team = new Team();
                    team.setId(teamId);
                    return TeamLeaderboard.builder().tournament(tournament).team(team).build();
                });

        lb.setMatchesPlayed(lb.getMatchesPlayed() + 1);
        lb.setGoalsFor(lb.getGoalsFor() + goalsFor);
        lb.setGoalsAgainst(lb.getGoalsAgainst() + goalsAgainst);

        if (won) {
            lb.setWins(lb.getWins() + 1);
            lb.setPoints(lb.getPoints() + 3);
        } else if (draw) {
            lb.setDraws(lb.getDraws() + 1);
            lb.setPoints(lb.getPoints() + 1);
        } else {
            lb.setLosses(lb.getLosses() + 1);
        }

        teamLeaderboardRepository.save(lb);
    }
}
