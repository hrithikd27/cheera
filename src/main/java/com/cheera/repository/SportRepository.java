package com.cheera.repository;

import com.cheera.entity.Sport;
import com.cheera.enums.SportName;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface SportRepository extends JpaRepository<Sport, Long> {
    Optional<Sport> findByName(SportName name);
}
