package com.cheera.controller;

import com.cheera.dto.response.ApiResponse;
import com.cheera.dto.response.LeaderboardResponse;
import com.cheera.service.LeaderboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/leaderboard")
@RequiredArgsConstructor
public class LeaderboardController {

    private final LeaderboardService leaderboardService;

    @GetMapping("/{tournamentId}")
    public ResponseEntity<ApiResponse<LeaderboardResponse>> getLeaderboard(@PathVariable Long tournamentId) {
        return ResponseEntity.ok(ApiResponse.ok(leaderboardService.getLeaderboard(tournamentId)));
    }
}
