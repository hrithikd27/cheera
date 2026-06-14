package com.cheera.controller;

import com.cheera.dto.response.ApiResponse;
import com.cheera.dto.response.TournamentResponse;
import com.cheera.entity.IndividualRegistration;
import com.cheera.service.IndividualRegistrationService;
import com.cheera.service.TournamentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tournaments")
@RequiredArgsConstructor
public class TournamentController {

    private final TournamentService tournamentService;
    private final IndividualRegistrationService registrationService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<TournamentResponse>>> getAll() {
        return ResponseEntity.ok(ApiResponse.ok(tournamentService.getAllTournaments()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<TournamentResponse>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok(tournamentService.getTournament(id)));
    }

    @PostMapping("/{id}/register")
    public ResponseEntity<ApiResponse<Void>> registerIndividual(@PathVariable Long id) {
        registrationService.register(id);
        return ResponseEntity.ok(ApiResponse.ok("Registration successful"));
    }

    @GetMapping("/{id}/participants")
    public ResponseEntity<ApiResponse<List<IndividualRegistration>>> getParticipants(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok(registrationService.getTournamentRegistrations(id)));
    }
}
