package com.techsolutio.stock.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class StockQueryResponse {
    private Long productId;
    private String nome;
    private String descricao;
    private BigDecimal preco;
    private Integer quantidadeEstoque;
    private boolean estoqueBaixo;
    private String mensagem;

    public static StockQueryResponse fromProduct(ProductDTO product, int limiteMinimo) {
        boolean baixoEstoque = product.getQuantidadeEstoque() < limiteMinimo;
        String mensagem = baixoEstoque
            ? String.format("ATENÇÃO: Estoque baixo! Apenas %d unidades disponíveis (mínimo recomendado: %d)",
                           product.getQuantidadeEstoque(), limiteMinimo)
            : String.format("Estoque OK: %d unidades disponíveis", product.getQuantidadeEstoque());

        return new StockQueryResponse(
            product.getId(),
            product.getNome(),
            product.getDescricao(),
            product.getPreco(),
            product.getQuantidadeEstoque(),
            baixoEstoque,
            mensagem
        );
    }
}

