package com.cheera.repository;

import com.cheera.entity.Bid;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BidRepository extends JpaRepository<Bid, Long> {
    List<Bid> findByAuctionIdOrderByAmountDesc(Long auctionId);
    Optional<Bid> findByAuctionIdAndBidderIdAndActiveTrue(Long auctionId, Long bidderId);
    List<Bid> findByBidderIdAndActiveTrue(Long bidderId);
}
