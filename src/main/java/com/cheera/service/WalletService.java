package com.cheera.service;

import com.cheera.dto.response.WalletResponse;
import com.cheera.entity.*;
import com.cheera.enums.TransactionType;
import com.cheera.exception.AppException;
import com.cheera.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class WalletService {

    private final WalletRepository walletRepository;
    private final WalletTransactionRepository transactionRepository;
    private final UserRepository userRepository;

    @Transactional
    public Wallet createWallet(User user) {
        Wallet wallet = Wallet.builder().user(user).balance(BigDecimal.ZERO).build();
        return walletRepository.save(wallet);
    }

    public WalletResponse getWalletResponse(Long userId) {
        Wallet wallet = getWallet(userId);
        List<WalletTransaction> txns = transactionRepository
                .findByWalletIdOrderByCreatedAtDesc(wallet.getId(), PageRequest.of(0, 20))
                .getContent();

        return WalletResponse.builder()
                .id(wallet.getId())
                .balance(wallet.getBalance())
                .updatedAt(wallet.getUpdatedAt())
                .transactions(txns.stream().map(t -> WalletResponse.TransactionResponse.builder()
                        .id(t.getId())
                        .amount(t.getAmount())
                        .type(t.getType())
                        .description(t.getDescription())
                        .referenceId(t.getReferenceId())
                        .createdAt(t.getCreatedAt())
                        .build()).toList())
                .build();
    }

    @Transactional
    public WalletResponse topUp(Long userId, BigDecimal amount, String paymentReference) {
        Wallet wallet = getWallet(userId);
        wallet.setBalance(wallet.getBalance().add(amount));
        walletRepository.save(wallet);

        WalletTransaction txn = WalletTransaction.builder()
                .wallet(wallet)
                .amount(amount)
                .type(TransactionType.CREDIT)
                .description("Wallet top-up")
                .referenceId(paymentReference != null ? paymentReference : UUID.randomUUID().toString())
                .build();
        transactionRepository.save(txn);

        return getWalletResponse(userId);
    }

    @Transactional
    public void debit(Long userId, BigDecimal amount, String description, String referenceId) {
        Wallet wallet = getWallet(userId);
        if (wallet.getBalance().compareTo(amount) < 0) {
            throw new AppException("Insufficient wallet balance", HttpStatus.BAD_REQUEST);
        }
        wallet.setBalance(wallet.getBalance().subtract(amount));
        walletRepository.save(wallet);

        WalletTransaction txn = WalletTransaction.builder()
                .wallet(wallet)
                .amount(amount)
                .type(TransactionType.DEBIT)
                .description(description)
                .referenceId(referenceId)
                .build();
        transactionRepository.save(txn);
    }

    @Transactional
    public void credit(Long userId, BigDecimal amount, String description, String referenceId) {
        Wallet wallet = getWallet(userId);
        wallet.setBalance(wallet.getBalance().add(amount));
        walletRepository.save(wallet);

        WalletTransaction txn = WalletTransaction.builder()
                .wallet(wallet)
                .amount(amount)
                .type(TransactionType.CREDIT)
                .description(description)
                .referenceId(referenceId)
                .build();
        transactionRepository.save(txn);
    }

    public BigDecimal getBalance(Long userId) {
        return getWallet(userId).getBalance();
    }

    public Wallet getWallet(Long userId) {
        return walletRepository.findByUserId(userId)
                .orElseThrow(() -> new AppException("Wallet not found", HttpStatus.NOT_FOUND));
    }
}
