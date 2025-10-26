export interface Product {
  id?: number;
  nome: string;
  descricao: string;
  preco: number;
  quantidadeEstoque: number;
}
export interface StockQueryResponse {
  productId: number;
  nome: string;
  descricao: string;
  preco: number;
  quantidadeEstoque: number;
  estoqueBaixo: boolean;
  mensagem: string;
}
