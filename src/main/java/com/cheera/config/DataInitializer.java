package com.cheera.config;

import com.cheera.entity.Sport;
import com.cheera.entity.User;
import com.cheera.enums.Role;
import com.cheera.enums.SportName;
import com.cheera.enums.SportType;
import com.cheera.repository.SportRepository;
import com.cheera.repository.UserRepository;
import com.cheera.service.WalletService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final SportRepository sportRepository;
    private final UserRepository userRepository;
    private final WalletService walletService;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        initSports();
        initAdmin();
    }

    private void initSports() {
        if (sportRepository.count() == 0) {
            sportRepository.save(Sport.builder().name(SportName.CRICKET).type(SportType.TEAM)
                    .minTeamSize(11).maxTeamSize(15)
                    .description("The gentleman's game – bat, ball, and glory on the pitch.").build());
            sportRepository.save(Sport.builder().name(SportName.FOOTBALL).type(SportType.TEAM)
                    .minTeamSize(11).maxTeamSize(18)
                    .description("The beautiful game – 90 minutes of pure passion.").build());
            sportRepository.save(Sport.builder().name(SportName.TENNIS).type(SportType.INDIVIDUAL)
                    .description("Serve, rally, ace – dominate the court.").build());
            sportRepository.save(Sport.builder().name(SportName.PICKLEBALL).type(SportType.INDIVIDUAL)
                    .description("The fastest growing sport – fun, competitive, addictive.").build());
            sportRepository.save(Sport.builder().name(SportName.SQUASH).type(SportType.INDIVIDUAL)
                    .description("High intensity, four walls, one winner.").build());
            sportRepository.save(Sport.builder().name(SportName.BADMINTON).type(SportType.INDIVIDUAL)
                    .description("Smashes, drops, and lightning reflexes.").build());
            sportRepository.save(Sport.builder().name(SportName.SWIMMING).type(SportType.INDIVIDUAL)
                    .description("Glide through the water, beat the clock.").build());
            sportRepository.save(Sport.builder().name(SportName.TABLE_TENNIS).type(SportType.INDIVIDUAL)
                    .description("Blink and you'll miss it – precision and speed.").build());
            sportRepository.save(Sport.builder().name(SportName.CHESS).type(SportType.INDIVIDUAL)
                    .description("The sport of kings – outthink, outplay, outlast.").build());
            log.info("Sports initialized");
        }
    }

    private void initAdmin() {
        if (!userRepository.existsByEmail("admin@cheera.in")) {
            User admin = User.builder()
                    .username("cheera_admin")
                    .email("admin@cheera.in")
                    .password(passwordEncoder.encode("Admin@123"))
                    .fullName("Cheera Admin")
                    .role(Role.ADMIN)
                    .active(true)
                    .build();
            admin = userRepository.save(admin);
            walletService.createWallet(admin);
            log.info("Admin created: admin@cheera.in / Admin@123");
        }
    }
}
