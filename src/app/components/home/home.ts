import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductList } from '../product-list/product-list';
import { ButtonModule } from 'primeng/button';

interface Banner {
  src: string;
  alt: string;
}

@Component({
  selector: 'app-home',
  imports: [CommonModule, ProductList, ButtonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
