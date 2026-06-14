package com.cheera.service;

import com.cheera.entity.*;
import com.cheera.enums.SportType;
import com.cheera.exception.AppException;
import com.cheera.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class IndividualRegistrationService {

    private final IndividualRegistrationRepository registrationRepository;
    private final TournamentRepository tournamentRepository;
    private final UserService userService;
    private final WalletService walletService;

    @Transactional
    public IndividualRegistration register(Long tournamentId) {
        User player = userService.getCurrentUser();
        Tournament tournament = tournamentRepository.findById(tournamentId)
                .orElseThrow(() -> new AppException("Tournament not found", HttpStatus.NOT_FOUND));

        if (tournament.getSport().getType() != SportType.INDIVIDUAL) {
            throw new AppException("This tournament requires team registration", HttpStatus.BAD_REQUEST);
        }
        if (registrationRepository.existsByTournamentIdAndPlayerId(tournamentId, player.getId())) {
            throw new AppException("Already registered for this tournament", HttpStatus.CONFLICT);
        }

        walletService.debit(player.getId(), tournament.getMinRegistrationFee(),
                "Registration fee for " + tournament.getName(),
                "REG_" + UUID.randomUUID());

        IndividualRegistration reg = IndividualRegistration.builder()
                .tournament(tournament)
                .player(player)
                .registrationFee(tournament.getMinRegistrationFee())
                .status("CONFIRMED")
                .build();
        return registrationRepository.save(reg);
    }

    public List<IndividualRegistration> getTournamentRegistrations(Long tournamentId) {
        return registrationRepository.findByTournamentId(tournamentId);
    }

    public List<IndividualRegistration> getMyRegistrations() {
        User player = userService.getCurrentUser();
        return registrationRepository.findByPlayerId(player.getId());
    }
}
