package com.cheera.service;

import com.cheera.dto.request.MatchResultRequest;
import com.cheera.dto.request.ScheduleMatchRequest;
import com.cheera.entity.*;
import com.cheera.enums.MatchStatus;
import com.cheera.enums.SportType;
import com.cheera.exception.AppException;
import com.cheera.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MatchService {

    private final MatchRepository matchRepository;
    private final TournamentRepository tournamentRepository;
    private final TeamRepository teamRepository;
    private final UserRepository userRepository;
    private final LeaderboardService leaderboardService;
    private final StatsService statsService;

    @Transactional
    public Match scheduleMatch(Long tournamentId, ScheduleMatchRequest req) {
        Tournament tournament = tournamentRepository.findById(tournamentId)
                .orElseThrow(() -> new AppException("Tournament not found", HttpStatus.NOT_FOUND));

        Match.MatchBuilder builder = Match.builder()
                .tournament(tournament)
                .matchDate(req.getMatchDate())
                .venue(req.getVenue())
                .round(req.getRound())
                .status(MatchStatus.SCHEDULED);

        if (tournament.getSport().getType() == SportType.TEAM) {
            Team t1 = teamRepository.findById(req.getTeam1Id())
                    .orElseThrow(() -> new AppException("Team 1 not found", HttpStatus.NOT_FOUND));
            Team t2 = teamRepository.findById(req.getTeam2Id())
                    .orElseThrow(() -> new AppException("Team 2 not found", HttpStatus.NOT_FOUND));
            builder.team1(t1).team2(t2);
        } else {
            User p1 = userRepository.findById(req.getPlayer1Id())
                    .orElseThrow(() -> new AppException("Player 1 not found", HttpStatus.NOT_FOUND));
            User p2 = userRepository.findById(req.getPlayer2Id())
                    .orElseThrow(() -> new AppException("Player 2 not found", HttpStatus.NOT_FOUND));
            builder.player1(p1).player2(p2);
        }

        return matchRepository.save(builder.build());
    }

    @Transactional
    public Match recordResult(Long matchId, MatchResultRequest req) {
        Match match = matchRepository.findById(matchId)
                .orElseThrow(() -> new AppException("Match not found", HttpStatus.NOT_FOUND));

        match.setScore1(req.getScore1());
        match.setScore2(req.getScore2());
        match.setScoreDetails(req.getScoreDetails());
        match.setStatus(MatchStatus.COMPLETED);

        Tournament t = match.getTournament();

        if (t.getSport().getType() == SportType.TEAM) {
            Team winner = null;
            if (req.getWinnerId() != null) {
                winner = teamRepository.findById(req.getWinnerId())
                        .orElseThrow(() -> new AppException("Winner team not found", HttpStatus.NOT_FOUND));
                match.setTeamWinner(winner);
            }
            boolean isDraw = (winner == null);
            int s1 = req.getScore1() != null ? req.getScore1() : 0;
            int s2 = req.getScore2() != null ? req.getScore2() : 0;

            if (match.getTeam1() != null) {
                boolean won1 = winner != null && winner.getId().equals(match.getTeam1().getId());
                leaderboardService.updateTeamLeaderboard(t.getId(), match.getTeam1().getId(), won1, isDraw, s1, s2);
            }
            if (match.getTeam2() != null) {
                boolean won2 = winner != null && winner.getId().equals(match.getTeam2().getId());
                leaderboardService.updateTeamLeaderboard(t.getId(), match.getTeam2().getId(), won2, isDraw, s2, s1);
            }
        } else {
            if (req.getWinnerId() != null) {
                User winner = userRepository.findById(req.getWinnerId())
                        .orElseThrow(() -> new AppException("Winner not found", HttpStatus.NOT_FOUND));
                match.setPlayerWinner(winner);
            }
            statsService.recordMatchResult(match);
        }

        return matchRepository.save(match);
    }

    public List<Match> getTournamentMatches(Long tournamentId) {
        return matchRepository.findByTournamentId(tournamentId);
    }
}
