package com.cheera.service;

import com.cheera.dto.response.AuctionResponse;
import com.cheera.entity.*;
import com.cheera.enums.AuctionStatus;
import com.cheera.enums.TeamStatus;
import com.cheera.exception.AppException;
import com.cheera.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AuctionService {

    private final AuctionRepository auctionRepository;
    private final BidRepository bidRepository;
    private final TeamRepository teamRepository;
    private final UserService userService;
    private final WalletService walletService;

    public List<AuctionResponse> getTournamentAuctions(Long tournamentId) {
        return auctionRepository.findByTournamentId(tournamentId)
                .stream().map(this::toResponse).toList();
    }

    public AuctionResponse getAuction(Long auctionId) {
        return toResponse(getAuctionEntity(auctionId));
    }

    @Transactional
    public AuctionResponse placeBid(Long auctionId, BigDecimal amount) {
        User bidder = userService.getCurrentUser();
        Auction auction = getAuctionEntity(auctionId);

        if (auction.getStatus() != AuctionStatus.LIVE) {
            throw new AppException("Auction is not live", HttpStatus.BAD_REQUEST);
        }
        if (auction.getEndTime() != null && LocalDateTime.now().isAfter(auction.getEndTime())) {
            throw new AppException("Auction has ended", HttpStatus.BAD_REQUEST);
        }
        if (auction.getCurrentWinner() != null && auction.getCurrentWinner().getId().equals(bidder.getId())) {
            throw new AppException("You are already the highest bidder", HttpStatus.BAD_REQUEST);
        }
        if (amount.compareTo(auction.getCurrentBid()) <= 0) {
            throw new AppException("Bid must be higher than current bid of ₹" + auction.getCurrentBid(), HttpStatus.BAD_REQUEST);
        }
        BigDecimal maxAllowed = auction.getMinBid().multiply(BigDecimal.valueOf(3));
        if (amount.compareTo(maxAllowed) > 0) {
            throw new AppException("Bid cannot exceed 3x of minimum bid (₹" + maxAllowed + ")", HttpStatus.BAD_REQUEST);
        }

        BigDecimal balance = walletService.getBalance(bidder.getId());
        if (balance.compareTo(amount) < 0) {
            throw new AppException("Insufficient wallet balance", HttpStatus.BAD_REQUEST);
        }

        // Refund previous active bid of this user for this auction (if any)
        bidRepository.findByAuctionIdAndBidderIdAndActiveTrue(auctionId, bidder.getId())
                .ifPresent(prevBid -> {
                    prevBid.setActive(false);
                    bidRepository.save(prevBid);
                    walletService.credit(bidder.getId(), prevBid.getAmount(),
                            "Bid refund - outbid on " + auction.getTeam().getDisplayName(),
                            "BID_REFUND_" + prevBid.getId());
                });

        // Refund current winner's bid if they are being outbid
        if (auction.getCurrentWinner() != null) {
            bidRepository.findByAuctionIdAndBidderIdAndActiveTrue(auctionId, auction.getCurrentWinner().getId())
                    .ifPresent(prevWinnerBid -> {
                        prevWinnerBid.setActive(false);
                        bidRepository.save(prevWinnerBid);
                        walletService.credit(auction.getCurrentWinner().getId(), prevWinnerBid.getAmount(),
                                "Bid refund - outbid on " + auction.getTeam().getDisplayName(),
                                "BID_REFUND_" + prevWinnerBid.getId());
                    });
        }

        // Deduct bid amount from wallet (escrow)
        walletService.debit(bidder.getId(), amount,
                "Bid placed on " + auction.getTeam().getDisplayName(),
                "BID_" + UUID.randomUUID());

        // Save the bid
        Bid bid = Bid.builder()
                .auction(auction)
                .bidder(bidder)
                .amount(amount)
                .active(true)
                .build();
        bidRepository.save(bid);

        auction.setCurrentBid(amount);
        auction.setCurrentWinner(bidder);
        auctionRepository.save(auction);

        return toResponse(auction);
    }

    @Transactional
    public void closeAuction(Long auctionId) {
        Auction auction = getAuctionEntity(auctionId);
        if (auction.getStatus() == AuctionStatus.COMPLETED) return;

        auction.setStatus(AuctionStatus.COMPLETED);
        auctionRepository.save(auction);

        if (auction.getCurrentWinner() != null) {
            Team team = auction.getTeam();
            team.setOwner(auction.getCurrentWinner());
            team.setBidAmount(auction.getCurrentBid());
            team.setStatus(TeamStatus.SOLD);
            teamRepository.save(team);
        }
    }

    // Auto-close expired auctions every minute
    @Scheduled(fixedRate = 60000)
    @Transactional
    public void autoCloseExpiredAuctions() {
        List<Auction> expired = auctionRepository
                .findByStatusAndEndTimeBefore(AuctionStatus.LIVE, LocalDateTime.now());
        expired.forEach(a -> closeAuction(a.getId()));
    }

    private Auction getAuctionEntity(Long id) {
        return auctionRepository.findById(id)
                .orElseThrow(() -> new AppException("Auction not found", HttpStatus.NOT_FOUND));
    }

    public AuctionResponse toResponse(Auction auction) {
        List<Bid> bids = bidRepository.findByAuctionIdOrderByAmountDesc(auction.getId());
        List<AuctionResponse.BidResponse> bidResponses = bids.stream()
                .limit(10)
                .map(b -> AuctionResponse.BidResponse.builder()
                        .id(b.getId())
                        .bidderId(b.getBidder().getId())
                        .bidderName(b.getBidder().getFullName())
                        .amount(b.getAmount())
                        .createdAt(b.getCreatedAt())
                        .active(b.isActive())
                        .build())
                .toList();

        return AuctionResponse.builder()
                .id(auction.getId())
                .tournamentId(auction.getTournament().getId())
                .teamId(auction.getTeam().getId())
                .teamName(auction.getTeam().getDisplayName())
                .status(auction.getStatus())
                .startTime(auction.getStartTime())
                .endTime(auction.getEndTime())
                .minBid(auction.getMinBid())
                .currentBid(auction.getCurrentBid())
                .currentWinnerId(auction.getCurrentWinner() != null ? auction.getCurrentWinner().getId() : null)
                .currentWinnerName(auction.getCurrentWinner() != null ? auction.getCurrentWinner().getFullName() : null)
                .recentBids(bidResponses)
                .build();
    }
}
