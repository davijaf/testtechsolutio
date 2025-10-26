import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  loading = false;
  error: string | null = null;
  successMessage: string | null = null;
  deleteError: string | null = null;
  showDeleteModal = false;
  productToDelete: number | null = null;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.error = null;

    this.productService.getAllProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = err.message;
        this.loading = false;
      }
    });
  }

  deleteProduct(id: number | undefined): void {
    if (!id) return;

    // Abrir modal de confirmação
    this.productToDelete = id;
    this.showDeleteModal = true;
  }

  confirmDelete(): void {
    if (!this.productToDelete) return;

    this.productService.deleteProduct(this.productToDelete).subscribe({
      next: () => {
        this.loadProducts();
        this.successMessage = 'Produto excluído com sucesso!';
        this.closeDeleteModal();

        // Esconder mensagem após 3 segundos
        setTimeout(() => {
          this.successMessage = null;
        }, 3000);
      },
      error: (err) => {
        this.deleteError = 'Erro ao excluir produto: ' + err.message;
        this.closeDeleteModal();

        // Esconder mensagem de erro após 5 segundos
        setTimeout(() => {
          this.deleteError = null;
        }, 5000);
      }
    });
  }

  closeDeleteModal(): void {
    this.showDeleteModal = false;
    this.productToDelete = null;
  }

  getStockClass(quantidade: number): string {
    if (quantidade === 0) return 'out-of-stock';
    if (quantidade < 10) return 'low-stock';
    return 'good-stock';
  }

  getStockLabel(quantidade: number): string {
    if (quantidade === 0) return 'SEM ESTOQUE';
    if (quantidade < 10) return 'ESTOQUE BAIXO';
    return 'ESTOQUE OK';
  }
}

