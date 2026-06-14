package com.cheera.service;

import com.cheera.dto.response.PlayerStatsResponse;
import com.cheera.entity.*;
import com.cheera.enums.MatchStatus;
import com.cheera.enums.SportName;
import com.cheera.exception.AppException;
import com.cheera.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class StatsService {

    private final PlayerStatsRepository playerStatsRepository;
    private final MatchRepository matchRepository;
    private final TournamentRepository tournamentRepository;
    private final UserRepository userRepository;
    private final SportRepository sportRepository;

    public List<PlayerStatsResponse> getPlayerStats(Long playerId) {
        return playerStatsRepository.findByPlayerId(playerId).stream()
                .map(this::toResponse).toList();
    }

    public PlayerStatsResponse getPlayerTournamentStats(Long playerId, Long tournamentId) {
        PlayerStats stats = playerStatsRepository.findByPlayerIdAndTournamentId(playerId, tournamentId)
                .orElseThrow(() -> new AppException("Stats not found", HttpStatus.NOT_FOUND));
        return toResponse(stats);
    }

    public List<PlayerStatsResponse> getTournamentStats(Long tournamentId) {
        return playerStatsRepository.findByTournamentIdOrderByTotalPointsDesc(tournamentId)
                .stream().map(this::toResponse).toList();
    }

    @Transactional
    public PlayerStats getOrCreateStats(Long playerId, Long tournamentId) {
        return playerStatsRepository.findByPlayerIdAndTournamentId(playerId, tournamentId)
                .orElseGet(() -> {
                    Tournament tournament = tournamentRepository.findById(tournamentId)
                            .orElseThrow(() -> new AppException("Tournament not found", HttpStatus.NOT_FOUND));
                    User player = userRepository.findById(playerId)
                            .orElseThrow(() -> new AppException("Player not found", HttpStatus.NOT_FOUND));

                    PlayerStats stats = PlayerStats.builder()
                            .player(player)
                            .tournament(tournament)
                            .sport(tournament.getSport())
                            .build();
                    return playerStatsRepository.save(stats);
                });
    }

    @Transactional
    public void recordMatchResult(Match match) {
        Tournament t = match.getTournament();
        SportName sport = t.getSport().getName();

        if (match.getPlayer1() != null) {
            PlayerStats s1 = getOrCreateStats(match.getPlayer1().getId(), t.getId());
            s1.setMatchesPlayed(s1.getMatchesPlayed() + 1);
            if (match.getPlayerWinner() != null && match.getPlayerWinner().getId().equals(match.getPlayer1().getId())) {
                s1.setMatchesWon(s1.getMatchesWon() + 1);
                s1.setTotalPoints(s1.getTotalPoints() + 3);
            } else if (match.getPlayerWinner() == null) {
                s1.setMatchesDrawn(s1.getMatchesDrawn() + 1);
                s1.setTotalPoints(s1.getTotalPoints() + 1);
            } else {
                s1.setMatchesLost(s1.getMatchesLost() + 1);
            }
            playerStatsRepository.save(s1);
        }

        if (match.getPlayer2() != null) {
            PlayerStats s2 = getOrCreateStats(match.getPlayer2().getId(), t.getId());
            s2.setMatchesPlayed(s2.getMatchesPlayed() + 1);
            if (match.getPlayerWinner() != null && match.getPlayerWinner().getId().equals(match.getPlayer2().getId())) {
                s2.setMatchesWon(s2.getMatchesWon() + 1);
                s2.setTotalPoints(s2.getTotalPoints() + 3);
            } else if (match.getPlayerWinner() == null) {
                s2.setMatchesDrawn(s2.getMatchesDrawn() + 1);
                s2.setTotalPoints(s2.getTotalPoints() + 1);
            } else {
                s2.setMatchesLost(s2.getMatchesLost() + 1);
            }
            playerStatsRepository.save(s2);
        }
    }

    private PlayerStatsResponse toResponse(PlayerStats s) {
        PlayerStatsResponse.PlayerStatsResponseBuilder builder = PlayerStatsResponse.builder()
                .id(s.getId())
                .playerId(s.getPlayer().getId())
                .playerName(s.getPlayer().getFullName())
                .tournamentId(s.getTournament().getId())
                .tournamentName(s.getTournament().getName())
                .sportName(s.getSport().getName())
                .matchesPlayed(s.getMatchesPlayed())
                .matchesWon(s.getMatchesWon())
                .matchesLost(s.getMatchesLost())
                .matchesDrawn(s.getMatchesDrawn())
                .totalPoints(s.getTotalPoints());

        if (s.getCricketStats() != null) {
            CricketStats cs = s.getCricketStats();
            builder.cricketStats(PlayerStatsResponse.CricketStatsDto.builder()
                    .runsScored(cs.getRunsScored()).ballsFaced(cs.getBallsFaced())
                    .wicketsTaken(cs.getWicketsTaken()).oversBowled(cs.getOversBowled())
                    .catches(cs.getCatches()).fifties(cs.getFifties()).hundreds(cs.getHundreds())
                    .sixes(cs.getSixes()).fours(cs.getFours()).build());
        }
        if (s.getFootballStats() != null) {
            FootballStats fs = s.getFootballStats();
            builder.footballStats(PlayerStatsResponse.FootballStatsDto.builder()
                    .goals(fs.getGoals()).assists(fs.getAssists())
                    .yellowCards(fs.getYellowCards()).redCards(fs.getRedCards())
                    .cleanSheets(fs.getCleanSheets()).minutesPlayed(fs.getMinutesPlayed()).build());
        }
        if (s.getRacquetStats() != null) {
            RacquetStats rs = s.getRacquetStats();
            builder.racquetStats(PlayerStatsResponse.RacquetStatsDto.builder()
                    .aces(rs.getAces()).doubleFaults(rs.getDoubleFaults()).winners(rs.getWinners())
                    .unforcedErrors(rs.getUnforcedErrors()).setsWon(rs.getSetsWon()).setsLost(rs.getSetsLost())
                    .gamesWon(rs.getGamesWon()).gamesLost(rs.getGamesLost()).build());
        }
        if (s.getSwimmingStats() != null) {
            SwimmingStats ss = s.getSwimmingStats();
            builder.swimmingStats(PlayerStatsResponse.SwimmingStatsDto.builder()
                    .bestTimeSeconds(ss.getBestTimeSeconds()).stroke(ss.getStroke())
                    .distanceMeters(ss.getDistanceMeters()).goldMedals(ss.getGoldMedals())
                    .silverMedals(ss.getSilverMedals()).bronzeMedals(ss.getBronzeMedals()).build());
        }
        if (s.getChessStats() != null) {
            ChessStats cs = s.getChessStats();
            builder.chessStats(PlayerStatsResponse.ChessStatsDto.builder()
                    .eloRating(cs.getEloRating()).wins(cs.getWins()).losses(cs.getLosses())
                    .draws(cs.getDraws()).gamesPlayed(cs.getGamesPlayed()).build());
        }
        return builder.build();
    }
}
