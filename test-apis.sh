#!/bin/bash

# Script para testar todas as APIs do sistema
# Certifique-se de que os serviços estão rodando antes de executar

echo "==================================="
echo "TESTE DO SISTEMA DE PRODUTOS"
echo "==================================="
echo ""

# Cores para output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# URL base dos serviços
PRODUCT_SERVICE="http://localhost:8081"
STOCK_SERVICE="http://localhost:8082"

echo -e "${BLUE}1. Testando Health Check dos Serviços...${NC}"
echo "Product Service:"
curl -s -o /dev/null -w "Status: %{http_code}\n" $PRODUCT_SERVICE/api/products
echo "Stock Query Service:"
curl -s -o /dev/null -w "Status: %{http_code}\n" $STOCK_SERVICE/api/stock/query/1 || echo "Aguardando serviço..."
echo ""

echo -e "${BLUE}2. Criando novos produtos...${NC}"
echo "Criando Produto 1 - Notebook Dell (Estoque: 15 - OK):"
curl -X POST $PRODUCT_SERVICE/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Notebook Dell Inspiron",
    "descricao": "Notebook Dell com Intel i7, 16GB RAM",
    "preco": 4500.00,
    "quantidadeEstoque": 15
  }' | json_pp 2>/dev/null || cat
echo ""
echo ""

echo "Criando Produto 2 - Mouse Gamer (Estoque: 5 - BAIXO):"
curl -X POST $PRODUCT_SERVICE/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Mouse Gamer Logitech",
    "descricao": "Mouse RGB 16000 DPI",
    "preco": 250.00,
    "quantidadeEstoque": 5
  }' | json_pp 2>/dev/null || cat
echo ""
echo ""

echo "Criando Produto 3 - Teclado Mecânico (Estoque: 25 - OK):"
curl -X POST $PRODUCT_SERVICE/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Teclado Mecânico",
    "descricao": "Teclado RGB Switch Blue",
    "preco": 350.00,
    "quantidadeEstoque": 25
  }' | json_pp 2>/dev/null || cat
echo ""
echo ""

sleep 2

echo -e "${BLUE}3. Listando todos os produtos...${NC}"
curl -X GET $PRODUCT_SERVICE/api/products | json_pp 2>/dev/null || curl -X GET $PRODUCT_SERVICE/api/products
echo ""
echo ""

sleep 2

echo -e "${BLUE}4. Buscando produto por ID...${NC}"
echo "Buscando produto ID 1:"
curl -X GET $PRODUCT_SERVICE/api/products/1 | json_pp 2>/dev/null || curl -X GET $PRODUCT_SERVICE/api/products/1
echo ""
echo ""

sleep 2

echo -e "${BLUE}5. Consultando estoque (Stock Query Service)...${NC}"
echo -e "${GREEN}Consultando estoque do produto ID 1 (Estoque Normal):${NC}"
curl -X GET $STOCK_SERVICE/api/stock/query/1 | json_pp 2>/dev/null || curl -X GET $STOCK_SERVICE/api/stock/query/1
echo ""
echo ""

echo -e "${YELLOW}Consultando estoque do produto ID 2 (Estoque Baixo):${NC}"
curl -X GET $STOCK_SERVICE/api/stock/query/2 | json_pp 2>/dev/null || curl -X GET $STOCK_SERVICE/api/stock/query/2
echo ""
echo ""

sleep 2

echo -e "${BLUE}6. Atualizando produto...${NC}"
echo "Atualizando produto ID 2 - Reduzindo estoque para 2 unidades:"
curl -X PUT $PRODUCT_SERVICE/api/products/2 \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Mouse Gamer Logitech",
    "descricao": "Mouse RGB 16000 DPI - ÚLTIMA UNIDADES!",
    "preco": 250.00,
    "quantidadeEstoque": 2
  }' | json_pp 2>/dev/null || cat
echo ""
echo ""

sleep 2

echo -e "${YELLOW}Consultando estoque novamente após atualização:${NC}"
curl -X GET $STOCK_SERVICE/api/stock/query/2 | json_pp 2>/dev/null || curl -X GET $STOCK_SERVICE/api/stock/query/2
echo ""
echo ""

sleep 2

echo -e "${BLUE}7. Testando produto inexistente...${NC}"
curl -X GET $PRODUCT_SERVICE/api/products/999 | json_pp 2>/dev/null || curl -X GET $PRODUCT_SERVICE/api/products/999
echo ""
echo ""

echo -e "${GREEN}==================================="
echo "TESTES CONCLUÍDOS!"
echo "===================================${NC}"

