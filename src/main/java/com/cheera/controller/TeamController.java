package com.cheera.controller;

import com.cheera.dto.request.TeamPlayerRequest;
import com.cheera.dto.request.UpdateTeamRequest;
import com.cheera.dto.response.ApiResponse;
import com.cheera.dto.response.TeamResponse;
import com.cheera.entity.OpenMarketPlayer;
import com.cheera.service.TeamService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class TeamController {

    private final TeamService teamService;

    @GetMapping("/tournaments/{tournamentId}/teams")
    public ResponseEntity<ApiResponse<List<TeamResponse>>> getTournamentTeams(@PathVariable Long tournamentId) {
        return ResponseEntity.ok(ApiResponse.ok(teamService.getTournamentTeams(tournamentId)));
    }

    @GetMapping("/teams/{id}")
    public ResponseEntity<ApiResponse<TeamResponse>> getTeam(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok(teamService.getTeam(id)));
    }

    @PatchMapping("/teams/{id}/rename")
    public ResponseEntity<ApiResponse<TeamResponse>> rename(
            @PathVariable Long id,
            @Valid @RequestBody UpdateTeamRequest req) {
        return ResponseEntity.ok(ApiResponse.ok("Team renamed", teamService.renameTeam(id, req.getCustomName())));
    }

    @PostMapping("/teams/{id}/invite")
    public ResponseEntity<ApiResponse<Void>> invitePlayer(
            @PathVariable Long id,
            @RequestBody TeamPlayerRequest req) {
        teamService.invitePlayer(id, req.getPlayerId(), req.getRegistrationFee());
        return ResponseEntity.ok(ApiResponse.ok("Player invited"));
    }

    @PostMapping("/teams/{id}/request")
    public ResponseEntity<ApiResponse<Void>> requestToJoin(@PathVariable Long id) {
        teamService.requestToJoin(id, id);
        return ResponseEntity.ok(ApiResponse.ok("Request sent to team"));
    }

    @PostMapping("/team-players/{id}/respond")
    public ResponseEntity<ApiResponse<Void>> respond(
            @PathVariable Long id,
            @RequestParam boolean accept) {
        teamService.respondToPlayer(id, accept);
        return ResponseEntity.ok(ApiResponse.ok(accept ? "Player accepted" : "Player rejected"));
    }

    @PostMapping("/tournaments/{tournamentId}/open-market/list")
    public ResponseEntity<ApiResponse<Void>> listInMarket(@PathVariable Long tournamentId) {
        teamService.listInOpenMarket(tournamentId);
        return ResponseEntity.ok(ApiResponse.ok("Listed in open market"));
    }

    @GetMapping("/tournaments/{tournamentId}/open-market")
    public ResponseEntity<ApiResponse<List<OpenMarketPlayer>>> getOpenMarket(@PathVariable Long tournamentId) {
        return ResponseEntity.ok(ApiResponse.ok(teamService.getOpenMarket(tournamentId)));
    }
}
