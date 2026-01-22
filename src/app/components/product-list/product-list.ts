import { Component, Signal } from '@angular/core';
import { modelProduct } from '../../model/product.type';
import { ProductService } from '../../services/product-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  products!: Signal<modelProduct[]>;
  selectedProduct: modelProduct | null = null;

  constructor(private productService: ProductService) {
    this.products = this.productService.getAll();
  }

  showDetail(product: modelProduct) {
    this.selectedProduct = product;
  }

  closeDetail() {
    this.selectedProduct = null;
  }
}
