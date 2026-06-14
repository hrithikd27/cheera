package com.cheera.controller;

import com.cheera.dto.request.CreateTournamentRequest;
import com.cheera.dto.request.MatchResultRequest;
import com.cheera.dto.request.ScheduleMatchRequest;
import com.cheera.dto.response.ApiResponse;
import com.cheera.dto.response.TournamentResponse;
import com.cheera.entity.Match;
import com.cheera.enums.TournamentStatus;
import com.cheera.service.AuctionService;
import com.cheera.service.MatchService;
import com.cheera.service.TournamentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
@RequiredArgsConstructor
public class AdminController {

    private final TournamentService tournamentService;
    private final AuctionService auctionService;
    private final MatchService matchService;

    @PostMapping("/tournaments")
    public ResponseEntity<ApiResponse<TournamentResponse>> createTournament(@Valid @RequestBody CreateTournamentRequest req) {
        return ResponseEntity.ok(ApiResponse.ok("Tournament created", tournamentService.createTournament(req)));
    }

    @PatchMapping("/tournaments/{id}/status")
    public ResponseEntity<ApiResponse<TournamentResponse>> updateStatus(
            @PathVariable Long id,
            @RequestParam TournamentStatus status) {
        return ResponseEntity.ok(ApiResponse.ok("Status updated", tournamentService.updateStatus(id, status)));
    }

    @GetMapping("/tournaments")
    public ResponseEntity<ApiResponse<List<TournamentResponse>>> getAllTournaments() {
        return ResponseEntity.ok(ApiResponse.ok(tournamentService.getAllTournaments()));
    }

    @PostMapping("/auctions/{id}/close")
    public ResponseEntity<ApiResponse<Void>> closeAuction(@PathVariable Long id) {
        auctionService.closeAuction(id);
        return ResponseEntity.ok(ApiResponse.ok("Auction closed"));
    }

    @PostMapping("/tournaments/{tournamentId}/matches")
    public ResponseEntity<ApiResponse<Match>> scheduleMatch(
            @PathVariable Long tournamentId,
            @Valid @RequestBody ScheduleMatchRequest req) {
        return ResponseEntity.ok(ApiResponse.ok("Match scheduled", matchService.scheduleMatch(tournamentId, req)));
    }

    @PatchMapping("/matches/{id}/result")
    public ResponseEntity<ApiResponse<Match>> recordResult(
            @PathVariable Long id,
            @RequestBody MatchResultRequest req) {
        return ResponseEntity.ok(ApiResponse.ok("Result recorded", matchService.recordResult(id, req)));
    }

    @GetMapping("/tournaments/{tournamentId}/matches")
    public ResponseEntity<ApiResponse<List<Match>>> getMatches(@PathVariable Long tournamentId) {
        return ResponseEntity.ok(ApiResponse.ok(matchService.getTournamentMatches(tournamentId)));
    }
}
