package com.cheera.service;

import com.cheera.dto.response.TeamResponse;
import com.cheera.entity.*;
import com.cheera.enums.MarketStatus;
import com.cheera.enums.SportType;
import com.cheera.enums.TeamPlayerStatus;
import com.cheera.exception.AppException;
import com.cheera.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TeamService {

    private final TeamRepository teamRepository;
    private final TeamPlayerRepository teamPlayerRepository;
    private final OpenMarketPlayerRepository openMarketRepository;
    private final TournamentRepository tournamentRepository;
    private final UserRepository userRepository;
    private final UserService userService;
    private final WalletService walletService;

    public List<TeamResponse> getTournamentTeams(Long tournamentId) {
        return teamRepository.findByTournamentId(tournamentId).stream()
                .map(this::toResponse).toList();
    }

    public TeamResponse getTeam(Long teamId) {
        return toResponse(getTeamEntity(teamId));
    }

    @Transactional
    public TeamResponse renameTeam(Long teamId, String customName) {
        User user = userService.getCurrentUser();
        Team team = getTeamEntity(teamId);

        if (team.getOwner() == null || !team.getOwner().getId().equals(user.getId())) {
            throw new AppException("Only the team owner can rename the team", HttpStatus.FORBIDDEN);
        }
        team.setCustomName(customName);
        return toResponse(teamRepository.save(team));
    }

    @Transactional
    public void invitePlayer(Long teamId, Long playerId, BigDecimal fee) {
        User owner = userService.getCurrentUser();
        Team team = getTeamEntity(teamId);

        if (team.getOwner() == null || !team.getOwner().getId().equals(owner.getId())) {
            throw new AppException("Only team owner can invite players", HttpStatus.FORBIDDEN);
        }

        Tournament t = team.getTournament();
        BigDecimal maxPlayerFee = t.getMinRegistrationFee().multiply(BigDecimal.valueOf(0.7));
        if (fee != null && fee.compareTo(maxPlayerFee) > 0) {
            throw new AppException("Player registration fee cannot exceed 0.7x of minimum fee (₹" + maxPlayerFee + ")", HttpStatus.BAD_REQUEST);
        }

        if (teamPlayerRepository.existsByTeamIdAndPlayerId(teamId, playerId)) {
            throw new AppException("Player already in or invited to this team", HttpStatus.CONFLICT);
        }

        User player = userRepository.findById(playerId)
                .orElseThrow(() -> new AppException("Player not found", HttpStatus.NOT_FOUND));

        TeamPlayer tp = TeamPlayer.builder()
                .team(team)
                .player(player)
                .status(TeamPlayerStatus.PENDING_INVITE)
                .registrationFeePaid(fee)
                .isTeamOwner(false)
                .build();
        teamPlayerRepository.save(tp);
    }

    @Transactional
    public void requestToJoin(Long teamId, Long preferredTeamId) {
        User player = userService.getCurrentUser();
        Team team = getTeamEntity(teamId);

        if (teamPlayerRepository.existsByTeamIdAndPlayerId(teamId, player.getId())) {
            throw new AppException("Already in or requested this team", HttpStatus.CONFLICT);
        }

        TeamPlayer tp = TeamPlayer.builder()
                .team(team)
                .player(player)
                .status(TeamPlayerStatus.PENDING_REQUEST)
                .isTeamOwner(false)
                .build();
        teamPlayerRepository.save(tp);

        openMarketRepository.findByTournamentIdAndPlayerId(team.getTournament().getId(), player.getId())
                .ifPresent(omp -> {
                    omp.setPreferredTeam(team);
                    openMarketRepository.save(omp);
                });
    }

    @Transactional
    public void respondToPlayer(Long teamPlayerId, boolean accept) {
        User owner = userService.getCurrentUser();
        TeamPlayer tp = teamPlayerRepository.findById(teamPlayerId)
                .orElseThrow(() -> new AppException("Team player request not found", HttpStatus.NOT_FOUND));

        if (!tp.getTeam().getOwner().getId().equals(owner.getId())) {
            throw new AppException("Only team owner can respond to requests", HttpStatus.FORBIDDEN);
        }

        if (accept) {
            tp.setStatus(TeamPlayerStatus.ACCEPTED);

            if (tp.getRegistrationFeePaid() != null && tp.getRegistrationFeePaid().compareTo(BigDecimal.ZERO) > 0) {
                walletService.debit(tp.getPlayer().getId(), tp.getRegistrationFeePaid(),
                        "Registration fee for " + tp.getTeam().getDisplayName(),
                        "REG_" + tp.getId());
                walletService.credit(owner.getId(), tp.getRegistrationFeePaid(),
                        "Player registration fee from " + tp.getPlayer().getFullName(),
                        "REG_RECV_" + tp.getId());
            }

            openMarketRepository.findByTournamentIdAndPlayerId(
                    tp.getTeam().getTournament().getId(), tp.getPlayer().getId()
            ).ifPresent(omp -> {
                omp.setStatus(MarketStatus.ASSIGNED);
                openMarketRepository.save(omp);
            });
        } else {
            tp.setStatus(TeamPlayerStatus.REJECTED);
        }

        teamPlayerRepository.save(tp);
    }

    @Transactional
    public void listInOpenMarket(Long tournamentId) {
        User player = userService.getCurrentUser();
        Tournament tournament = tournamentRepository.findById(tournamentId)
                .orElseThrow(() -> new AppException("Tournament not found", HttpStatus.NOT_FOUND));

        if (tournament.getSport().getType() != SportType.TEAM) {
            throw new AppException("Open market is only for team sports", HttpStatus.BAD_REQUEST);
        }
        if (openMarketRepository.existsByTournamentIdAndPlayerId(tournamentId, player.getId())) {
            throw new AppException("Already listed in open market for this tournament", HttpStatus.CONFLICT);
        }

        OpenMarketPlayer omp = OpenMarketPlayer.builder()
                .tournament(tournament)
                .player(player)
                .status(MarketStatus.AVAILABLE)
                .build();
        openMarketRepository.save(omp);
    }

    public List<OpenMarketPlayer> getOpenMarket(Long tournamentId) {
        return openMarketRepository.findByTournamentIdAndStatus(tournamentId, MarketStatus.AVAILABLE);
    }

    private Team getTeamEntity(Long id) {
        return teamRepository.findById(id)
                .orElseThrow(() -> new AppException("Team not found", HttpStatus.NOT_FOUND));
    }

    public TeamResponse toResponse(Team team) {
        List<TeamPlayer> players = teamPlayerRepository.findByTeamId(team.getId());
        return TeamResponse.builder()
                .id(team.getId())
                .tournamentId(team.getTournament().getId())
                .defaultName(team.getDefaultName())
                .customName(team.getCustomName())
                .displayName(team.getDisplayName())
                .ownerId(team.getOwner() != null ? team.getOwner().getId() : null)
                .ownerName(team.getOwner() != null ? team.getOwner().getFullName() : null)
                .bidAmount(team.getBidAmount())
                .points(team.getPoints())
                .status(team.getStatus())
                .players(players.stream().map(tp -> TeamResponse.TeamPlayerResponse.builder()
                        .playerId(tp.getPlayer().getId())
                        .playerName(tp.getPlayer().getFullName())
                        .username(tp.getPlayer().getUsername())
                        .status(tp.getStatus().name())
                        .registrationFeePaid(tp.getRegistrationFeePaid())
                        .isTeamOwner(tp.isTeamOwner())
                        .build()).toList())
                .build();
    }
}
