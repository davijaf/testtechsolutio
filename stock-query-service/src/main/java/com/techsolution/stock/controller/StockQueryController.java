package com.techsolutio.stock.controller;

import com.techsolutio.stock.dto.StockQueryResponse;
import com.techsolutio.stock.service.StockQueryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/stock")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class StockQueryController {

    private final StockQueryService stockQueryService;

    @GetMapping("/query/{productId}")
    public ResponseEntity<StockQueryResponse> consultarEstoque(@PathVariable Long productId) {
        StockQueryResponse response = stockQueryService.consultarEstoque(productId);
        return ResponseEntity.ok(response);
    }
}

