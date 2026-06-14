package com.cheera.controller;

import com.cheera.dto.response.ApiResponse;
import com.cheera.dto.response.PlayerStatsResponse;
import com.cheera.service.StatsService;
import com.cheera.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/stats")
@RequiredArgsConstructor
public class StatsController {

    private final StatsService statsService;
    private final UserService userService;

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<List<PlayerStatsResponse>>> getMyStats() {
        Long userId = userService.getCurrentUser().getId();
        return ResponseEntity.ok(ApiResponse.ok(statsService.getPlayerStats(userId)));
    }

    @GetMapping("/player/{playerId}")
    public ResponseEntity<ApiResponse<List<PlayerStatsResponse>>> getPlayerStats(@PathVariable Long playerId) {
        return ResponseEntity.ok(ApiResponse.ok(statsService.getPlayerStats(playerId)));
    }

    @GetMapping("/tournament/{tournamentId}")
    public ResponseEntity<ApiResponse<List<PlayerStatsResponse>>> getTournamentStats(@PathVariable Long tournamentId) {
        return ResponseEntity.ok(ApiResponse.ok(statsService.getTournamentStats(tournamentId)));
    }
}
