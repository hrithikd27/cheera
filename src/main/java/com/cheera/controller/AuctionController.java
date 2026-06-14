package com.cheera.controller;

import com.cheera.dto.request.PlaceBidRequest;
import com.cheera.dto.response.ApiResponse;
import com.cheera.dto.response.AuctionResponse;
import com.cheera.service.AuctionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class AuctionController {

    private final AuctionService auctionService;

    @GetMapping("/tournaments/{tournamentId}/auctions")
    public ResponseEntity<ApiResponse<List<AuctionResponse>>> getTournamentAuctions(@PathVariable Long tournamentId) {
        return ResponseEntity.ok(ApiResponse.ok(auctionService.getTournamentAuctions(tournamentId)));
    }

    @GetMapping("/auctions/{id}")
    public ResponseEntity<ApiResponse<AuctionResponse>> getAuction(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok(auctionService.getAuction(id)));
    }

    @PostMapping("/auctions/{id}/bid")
    public ResponseEntity<ApiResponse<AuctionResponse>> placeBid(
            @PathVariable Long id,
            @Valid @RequestBody PlaceBidRequest req) {
        return ResponseEntity.ok(ApiResponse.ok("Bid placed successfully", auctionService.placeBid(id, req.getAmount())));
    }
}
