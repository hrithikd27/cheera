package com.cheera.dto.request;

import com.cheera.enums.SportName;
import com.cheera.enums.TournamentLevel;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
public class CreateTournamentRequest {
    @NotBlank
    private String name;

    @NotNull
    private SportName sportName;

    @NotNull
    private TournamentLevel level;

    private String city;
    private String state;

    @NotNull
    @DecimalMin("1.0")
    private BigDecimal minRegistrationFee;

    @Min(2)
    private Integer totalTeams;

    private LocalDate registrationDeadline;
    private LocalDateTime auctionStartDate;
    private LocalDateTime auctionEndDate;

    @NotNull
    private LocalDate startDate;

    @NotNull
    private LocalDate endDate;

    private String description;
}
