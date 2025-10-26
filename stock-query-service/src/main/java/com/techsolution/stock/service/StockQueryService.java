package com.techsolutio.stock.service;

import com.techsolutio.stock.client.ProductServiceClient;
import com.techsolutio.stock.dto.ProductDTO;
import com.techsolutio.stock.dto.StockQueryResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class StockQueryService {

    private final ProductServiceClient productServiceClient;

    @Value("${stock.limite.minimo:10}")
    private int limiteMinimo;

    public StockQueryResponse consultarEstoque(Long productId) {
        log.info("Consultando estoque para produto id: {}", productId);

        ProductDTO product = productServiceClient.getProductById(productId);
        StockQueryResponse response = StockQueryResponse.fromProduct(product, limiteMinimo);

        log.info("Estoque consultado: {} - {}", product.getNome(),
                response.isEstoqueBaixo() ? "ESTOQUE BAIXO" : "ESTOQUE OK");

        return response;
    }
}

