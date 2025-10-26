import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { StockQueryResponse } from '../../models/product.model';

@Component({
  selector: 'app-stock-query',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './stock-query.component.html',
  styleUrls: ['./stock-query.component.css']
})
export class StockQueryComponent implements OnInit {
  stockInfo: StockQueryResponse | null = null;
  loading = false;
  error: string | null = null;
  productId: number | null = null;

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.productId = +id;
      this.queryStock(this.productId);
    }
  }

  queryStock(productId: number): void {
    this.loading = true;
    this.error = null;

    this.productService.queryStock(productId).subscribe({
      next: (data) => {
        this.stockInfo = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = err.message;
        this.loading = false;
      }
    });
  }

  refreshStock(): void {
    if (this.productId) {
      this.queryStock(this.productId);
    }
  }

  getStockPercentage(): number {
    if (!this.stockInfo) return 0;
    const max = 100; // Considerando 100 como estoque máximo para cálculo visual
    return Math.min((this.stockInfo.quantidadeEstoque / max) * 100, 100);
  }

  getStockLevelClass(): string {
    if (!this.stockInfo) return '';
    if (this.stockInfo.quantidadeEstoque === 0) return 'critical';
    if (this.stockInfo.estoqueBaixo) return 'warning';
    return 'good';
  }
}

