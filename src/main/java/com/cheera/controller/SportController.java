package com.cheera.controller;

import com.cheera.dto.response.ApiResponse;
import com.cheera.entity.Sport;
import com.cheera.repository.SportRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/sports")
@RequiredArgsConstructor
public class SportController {

    private final SportRepository sportRepository;

    @GetMapping
    public ResponseEntity<ApiResponse<List<Sport>>> getAllSports() {
        return ResponseEntity.ok(ApiResponse.ok(sportRepository.findAll()));
    }
}
