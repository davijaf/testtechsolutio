# Sistema de Gerenciamento de Produtos e Estoque

## Descrição do Projeto

Sistema de microserviços desenvolvido em Java com Spring Boot 3+ para gerenciamento de produtos e consulta de estoque. O projeto é composto por dois serviços independentes que se comunicam via REST APIs.

### Arquitetura

- **Product Service (Serviço A)**: Responsável pelo CRUD completo de produtos
- **Stock Query Service (Serviço B)**: Consulta informações de estoque e verifica níveis mínimos

## Tecnologias Utilizadas

### Backend
- **Java 17**
- **Spring Boot 3.2.0**
- **Spring Data JPA**
- **PostgreSQL**
- **Docker & Docker Compose**
- **Maven**
- **Lombok**
- **WebFlux** (para comunicação entre microserviços)

### Frontend
- **Angular 17**
- **TypeScript**
- **RxJS**
- **Standalone Components**
- **Reactive Forms**
- **CSS3** (design responsivo)

## Estrutura do Projeto

```
testtechsolutio/
├── product-service/           # Serviço de Gerenciamento de Produtos
│   ├── src/
│   │   └── main/
│   │       ├── java/com/techsolutio/product/
│   │       │   ├── controller/
│   │       │   ├── service/
│   │       │   ├── repository/
│   │       │   ├── model/
│   │       │   ├── dto/
│   │       │   └── exception/
│   │       └── resources/
│   ├── Dockerfile
│   └── pom.xml
├── stock-query-service/       # Serviço de Consulta de Estoque
│   ├── src/
│   │   └── main/
│   │       ├── java/com/techsolutio/stock/
├── frontend/                  # Frontend Angular
│   ├── src/
│   │   └── app/
│   │       ├── components/
│   │       │   ├── product-list/
│   │       │   ├── product-form/
│   │       │   └── stock-query/
│   │       ├── models/
│   │       ├── services/
│   │       └── app.routes.ts
│   ├── Dockerfile
│   └── package.json
│   │       │   ├── controller/
│   │       │   ├── service/
│   │       │   ├── client/
│   │       │   ├── dto/
│   │       │   ├── config/
│   │       │   └── exception/
│   │       └── resources/
│   ├── Dockerfile
│   └── pom.xml
├── docker-compose.yml
├── pom.xml
└── README.md
```

## Funcionalidades

### Product Service (Porta 8081)

- **CREATE**: Criar novo produto
- **READ**: Listar todos os produtos
- **READ**: Buscar produto por ID
- **UPDATE**: Atualizar produto existente
### Iniciar todos os serviços (Backend + Frontend)

**Modelo de Produto:**
- `id` (Long): Identificador único
- `nome` (String): Nome do produto
- `descricao` (String): Descrição detalhada
- `preco` (BigDecimal): Preço do produto
- `quantidadeEstoque` (Integer): Quantidade disponível em estoque

### Stock Query Service (Porta 8082)

- Frontend Angular (porta 4200)

**Acesse a aplicação em:** `http://localhost:4200`
- **Consulta de Estoque**: Verifica disponibilidade e alerta sobre estoque baixo
- **Limite Mínimo**: Configurable (padrão: 10 unidades)
- **Comunicação Inter-serviços**: Consulta o Product Service via REST

## Execução com Docker

### Pré-requisitos
- Docker

### Iniciar todos os serviços

```bash
# Na raiz do projeto
docker compose up -d
```

**Nota:** Use `docker compose` (com espaço) se você tem Docker Desktop instalado. Se você instalou o `docker-compose` standalone, use `docker-compose` (com hífen).

Isso iniciará:
### Pré-requisitos Backend
- Product Service (porta 8081)
- Stock Query Service (porta 8082)

### Verificar status dos containers
### Pré-requisitos Frontend
- Node.js 18+
- npm


```bash
docker-compose ps
```

### Parar os serviços

```bash
docker-compose down
```

### Parar e remover volumes (limpar banco de dados)

```bash
docker-compose down -v
```

## Execução Local (sem Docker)

### Pré-requisitos
- Java 17+
### 4. Executar Frontend Angular (em outro terminal)

```bash
cd frontend
npm install
npm start
```

**Acesse a aplicação em:** `http://localhost:4200`

- Maven 3.6+
- PostgreSQL 15+

### 1. Configurar Banco de Dados

```bash
# Criar banco de dados no PostgreSQL
createdb productdb
```

### 2. Executar Product Service

```bash
cd product-service
mvn spring-boot:run
```

### 3. Executar Stock Query Service (em outro terminal)

```bash
cd stock-query-service
mvn spring-boot:run
```

## APIs REST

### Product Service - Endpoints

#### 1. Listar todos os produtos
```bash
curl -X GET http://localhost:8081/api/products
```

#### 2. Buscar produto por ID
```bash
curl -X GET http://localhost:8081/api/products/1
```

#### 3. Criar novo produto
```bash
curl -X POST http://localhost:8081/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Notebook Dell",
    "descricao": "Notebook Dell Inspiron 15, Intel i7, 16GB RAM",
    "preco": 4500.00,
    "quantidadeEstoque": 15
  }'
```

#### 4. Atualizar produto
```bash
curl -X PUT http://localhost:8081/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Notebook Dell Atualizado",
    "descricao": "Notebook Dell Inspiron 15, Intel i7, 32GB RAM",
    "preco": 5200.00,
    "quantidadeEstoque": 8
  }'
```

#### 5. Deletar produto
```bash
curl -X DELETE http://localhost:8081/api/products/1
```

### Stock Query Service - Endpoints

#### Consultar estoque de um produto
```bash
curl -X GET http://localhost:8082/api/stock/query/1
```

**Resposta (Estoque Normal):**
```json
{
  "productId": 1,
  "nome": "Notebook Dell",
  "descricao": "Notebook Dell Inspiron 15, Intel i7, 16GB RAM",
  "preco": 4500.00,
  "quantidadeEstoque": 15,
  "estoqueBaixo": false,
  "mensagem": "Estoque OK: 15 unidades disponíveis"
}
```

**Resposta (Estoque Baixo):**
```json
{
  "productId": 1,
  "nome": "Mouse Gamer",
  "descricao": "Mouse Gamer RGB",
  "preco": 150.00,
  "quantidadeEstoque": 5,
  "estoqueBaixo": true,
  "mensagem": "ATENÇÃO: Estoque baixo! Apenas 5 unidades disponíveis (mínimo recomendado: 10)"
}
```

## Cenário de Teste Completo

```bash
# 1. Criar produtos
curl -X POST http://localhost:8081/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Teclado Mecânico",
    "descricao": "Teclado Mecânico RGB",
    "preco": 350.00,
    "quantidadeEstoque": 20
  }'

curl -X POST http://localhost:8081/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Mouse Wireless",
    "descricao": "Mouse sem fio ergonômico",
    "preco": 120.00,
    "quantidadeEstoque": 5
  }'

# 2. Listar todos os produtos
curl -X GET http://localhost:8081/api/products

# 3. Consultar estoque (estoque OK)
curl -X GET http://localhost:8082/api/stock/query/1

# 4. Consultar estoque (estoque baixo)
curl -X GET http://localhost:8082/api/stock/query/2

# 5. Atualizar quantidade em estoque
curl -X PUT http://localhost:8081/api/products/2 \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Mouse Wireless",
    "descricao": "Mouse sem fio ergonômico",
    "preco": 120.00,
    "quantidadeEstoque": 3
  }'

# 6. Verificar novamente o estoque
curl -X GET http://localhost:8082/api/stock/query/2
```

## Configurações

### Product Service (application.yml)

```yaml
spring:
  application:
    name: product-service
  datasource:
    url: jdbc:postgresql://localhost:5432/productdb
    username: postgres
    password: postgres
  jpa:
    hibernate:
      ddl-auto: update

server:
  port: 8081
```

### Stock Query Service (application.yml)

```yaml
spring:
  application:
    name: stock-query-service

server:
  port: 8082

product:
  service:
    url: http://localhost:8081

stock:
  limite:
    minimo: 10  # Configurável
```

## Boas Práticas Implementadas

- **Arquitetura em Camadas**: Controller → Service → Repository  
- **DTOs**: Separação entre entidades e objetos de transferência  
- **Validações**: Bean Validation com mensagens customizadas  
- **Tratamento de Exceções**: GlobalExceptionHandler centralizado  
- **CORS**: Habilitado para integração com frontend  
- **Logging**: Logs estruturados com SLF4J  
- **Transações**: Gerenciamento transacional adequado  
- **Comunicação REST**: WebClient para chamadas assíncronas  
- **Docker**: Containerização completa da aplicação  
- **Health Checks**: Verificação de saúde dos serviços  

- [x] **Frontend Angular com telas de CRUD** 

### Tabela: products

| Campo | Tipo | Restrições |
|-------|------|-----------|
| id | BIGINT | PRIMARY KEY, AUTO_INCREMENT |
| nome | VARCHAR(255) | NOT NULL |
| descricao | VARCHAR(1000) | - |
| preco | DECIMAL(10,2) | NOT NULL |
## Frontend Angular

### Telas Implementadas

1. **Lista de Produtos** (`http://localhost:4200/products`)
   - Grid responsivo com cards
   - Indicadores visuais de estoque
   - Ações: Editar, Consultar Estoque, Excluir

2. **Cadastro/Edição** (`http://localhost:4200/products/new`)
   - Formulário reativo com validações
   - Feedback visual em tempo real
   - Suporte para criar e editar

3. **Consulta de Estoque** (`http://localhost:4200/stock/{id}`)
   - Dashboard visual do produto
   - Alertas de estoque baixo
   - Barra de progresso animada

### Features do Frontend

- Design moderno e responsivo
- Validações em tempo real
- Loading states
- Tratamento de erros
- Navegação intuitiva
- Confirmações de ações
- Empty states
- Standalone components (Angular 17)


| quantidade_estoque | INTEGER | NOT NULL |

## Comunicação entre Microserviços

O **Stock Query Service** se comunica com o **Product Service** através de:

1. **WebClient** (Spring WebFlux) - Cliente HTTP reativo
2. **REST API** - Protocolo de comunicação
3. **JSON** - Formato de dados
4. **Tratamento de Erros** - Circuit breaker pattern implícito

## Logs e Monitoramento

Os serviços geram logs detalhados:

```bash
# Ver logs do Product Service
docker-compose logs -f product-service

# Ver logs do Stock Query Service
docker-compose logs -f stock-query-service

# Ver logs do PostgreSQL
docker-compose logs -f postgres
```

## Melhorias Futuras (Diferenciais)

- [ ] Frontend Angular com telas de CRUD
- [ ] Service Discovery (Eureka)
- [ ] API Gateway
- [ ] Circuit Breaker (Resilience4j)
- [ ] Distributed Tracing (Sleuth + Zipkin)
- [ ] Autenticação e Autorização (Spring Security + JWT)
- [ ] Cache (Redis)
- [ ] Documentação API (Swagger/OpenAPI)
- [ ] Testes Automatizados (JUnit, Mockito, TestContainers)

## Autor

Desenvolvido como parte do desafio técnico TechSolutio

## Licença

Este projeto foi desenvolvido para fins de avaliação técnica.

---

**Data de Desenvolvimento**: Outubro 2025  
**Versão**: 1.0.0
version: '3.8'

services:
  postgres:
    image: postgres:15-alpine
    container_name: postgres-db
    environment:
      POSTGRES_DB: productdb
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
    networks:
      - microservices-network
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 10s
      timeout: 5s
      retries: 5

  product-service:
    build:
      context: ./product-service
      dockerfile: Dockerfile
    container_name: product-service
    ports:
      - "8081:8081"
    environment:
      SPRING_DATASOURCE_URL: jdbc:postgresql://postgres:5432/productdb
      SPRING_DATASOURCE_USERNAME: postgres
      SPRING_DATASOURCE_PASSWORD: postgres
    depends_on:
      postgres:
        condition: service_healthy
    networks:
      - microservices-network
    restart: unless-stopped

  stock-query-service:
    build:
      context: ./stock-query-service
      dockerfile: Dockerfile
    container_name: stock-query-service
    ports:
      - "8082:8082"
    environment:
      PRODUCT_SERVICE_URL: http://product-service:8081
    depends_on:
      - product-service
    networks:
      - microservices-network
    restart: unless-stopped

volumes:
  postgres_data:

networks:
  microservices-network:
    driver: bridge

