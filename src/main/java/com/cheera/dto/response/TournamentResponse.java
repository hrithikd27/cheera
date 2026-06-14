package com.cheera.dto.response;

import com.cheera.enums.SportName;
import com.cheera.enums.SportType;
import com.cheera.enums.TournamentLevel;
import com.cheera.enums.TournamentStatus;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
public class TournamentResponse {
    private Long id;
    private String name;
    private SportName sportName;
    private SportType sportType;
    private TournamentLevel level;
    private String city;
    private String state;
    private TournamentStatus status;
    private BigDecimal minRegistrationFee;
    private Integer totalTeams;
    private LocalDate registrationDeadline;
    private LocalDateTime auctionStartDate;
    private LocalDateTime auctionEndDate;
    private LocalDate startDate;
    private LocalDate endDate;
    private String description;
    private LocalDateTime createdAt;
    private BigDecimal winnerPrize;
    private BigDecimal runnerUpPrize;
}
