package com.techsolutio.stock.client;

import com.techsolutio.stock.dto.ProductDTO;
import com.techsolutio.stock.exception.ProductServiceException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

@Component
@RequiredArgsConstructor
@Slf4j
public class ProductServiceClient {

    private final WebClient.Builder webClientBuilder;

    @Value("${product.service.url}")
    private String productServiceUrl;

    public ProductDTO getProductById(Long id) {
        log.info("Consultando produto com id {} no Product Service", id);

        try {
            return webClientBuilder.build()
                    .get()
                    .uri(productServiceUrl + "/api/products/{id}", id)
                    .retrieve()
                    .onStatus(
                        status -> status.is4xxClientError(),
                        response -> Mono.error(new ProductServiceException("Produto não encontrado com id: " + id))
                    )
                    .onStatus(
                        status -> status.is5xxServerError(),
                        response -> Mono.error(new ProductServiceException("Erro ao comunicar com Product Service"))
                    )
                    .bodyToMono(ProductDTO.class)
                    .block();
        } catch (Exception e) {
            log.error("Erro ao consultar produto: {}", e.getMessage());
            throw new ProductServiceException("Erro ao consultar produto: " + e.getMessage());
        }
    }
}

