package com.cheera.controller;

import com.cheera.dto.request.WalletTopUpRequest;
import com.cheera.dto.response.ApiResponse;
import com.cheera.dto.response.WalletResponse;
import com.cheera.entity.User;
import com.cheera.service.UserService;
import com.cheera.service.WalletService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/wallet")
@RequiredArgsConstructor
public class WalletController {

    private final WalletService walletService;
    private final UserService userService;

    @GetMapping
    public ResponseEntity<ApiResponse<WalletResponse>> getWallet() {
        User user = userService.getCurrentUser();
        return ResponseEntity.ok(ApiResponse.ok(walletService.getWalletResponse(user.getId())));
    }

    @PostMapping("/topup")
    public ResponseEntity<ApiResponse<WalletResponse>> topUp(@Valid @RequestBody WalletTopUpRequest req) {
        User user = userService.getCurrentUser();
        return ResponseEntity.ok(ApiResponse.ok("Wallet topped up",
                walletService.topUp(user.getId(), req.getAmount(), req.getPaymentReference())));
    }
}
