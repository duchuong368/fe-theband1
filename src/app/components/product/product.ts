import { Component, computed, Signal, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
  FormsModule,
} from '@angular/forms';
import { Sidebar } from '../sidebar/sidebar';
import { modelProduct } from '../../model/product.type';
import { ProductService } from '../../services/product-service';
import * as XLSX from 'xlsx';
import { FilterAdminPipe } from '../../pipes/filter-admin-pipe';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, Sidebar, FormsModule, FilterAdminPipe],
  templateUrl: './product.html',
  styleUrls: ['./product.css'],
})
export class Product {
  showForm = signal(false);
  editingIndex = signal<number | null>(null);
  products!: Signal<modelProduct[]>;
  searchText = signal('');

  // form
  productForm = new FormGroup({
    nameProduct: new FormControl('', { nonNullable: true, validators: Validators.required }),
    price: new FormControl(0, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(0)],
    }),
    description: new FormControl('', { nonNullable: true, validators: Validators.required }),
  });

  // ---------------
  constructor(private productService: ProductService) {
    this.products = this.productService.getAll();
  }

  openForm() {
    this.showForm.set(true);
    this.editingIndex.set(null);
    this.productForm.reset();
  }

  closeForm() {
    this.showForm.set(false);
    this.editingIndex.set(null);
    this.productForm.reset();
  }

  addProduct() {
    if (this.productForm.invalid) return;

    const updatedProduct = this.productForm.value as modelProduct;
    if (this.editingIndex() !== null) {
      this.productService.update(this.editingIndex()!, updatedProduct);
    } else {
      this.productService.add(updatedProduct);
    }

    this.closeForm();
  }

  editProduct(index: number) {
    this.editingIndex.set(index);
    this.showForm.set(true);
    const product = this.products()[index];
    this.productForm.setValue({
      nameProduct: product.nameProduct,
      price: product.price,
      description: product.description,
    });
  }

  removeProduct(index: number) {
    this.productService.remove(index);
  }

  clearProduct() {
    const isConfirm = window.confirm('Ban co muon xoa toan bo san pham khong?');
    if (!isConfirm) return;
    this.productService.clear();
  }
  // xuat file excel

  exportExcel() {
    if (this.products().length === 0) {
      alert('khong co du lieu de xuat');
      return;
    }
    // chuan hoa data
    const data = this.products().map((p) => ({
      'Ten san pham': p.nameProduct,
      'Gia san pham': p.price,
      'Mo ta': p.description,
    }));

    // tao worksheet
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(data);

    // tao workbook
    const workbook: XLSX.WorkBook = XLSX.utils.book_new();

    //gan worksheet vao workbook
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Products');

    // xuat file excel
    XLSX.writeFile(workbook, 'Products.xlsx');
  }
}
