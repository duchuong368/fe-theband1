// src/app/services/product.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { GenericService } from './generic-service';
import { modelProduct } from '../model/product.type';

@Injectable({
  providedIn: 'root',
})
export class ProductService extends GenericService<modelProduct> {
  constructor() {
    super();
    this.items.set([
      { nameProduct: 'Laptop Dell XPS 13', price: 32000, description: 'Laptop mỏng nhẹ, pin lâu' },
      { nameProduct: 'IPhone 14 Pro', price: 25000, description: 'Điện thoại cao cấp Apple' },
      {
        nameProduct: 'Tai nghe Sony WH-1000XM4',
        price: 7000,
        description: 'Chống ồn tốt, pin lâu',
      },
      { nameProduct: 'Bàn phím cơ Logitech', price: 1500, description: 'Bàn phím cơ, đèn LED RGB' },
      {
        nameProduct: 'Chuột Gaming Razer',
        price: 1200,
        description: 'Chuột chính xác cao, led RGB',
      },
      { nameProduct: 'IPhone 14 Pro', price: 25000, description: 'Điện thoại cao cấp Apple' },
      {
        nameProduct: 'Tai nghe Sony WH-1000XM4',
        price: 7000,
        description: 'Chống ồn tốt, pin lâu',
      },
      { nameProduct: 'Bàn phím cơ Logitech', price: 1500, description: 'Bàn phím cơ, đèn LED RGB' },
      { nameProduct: 'IPhone 14 Pro', price: 25000, description: 'Điện thoại cao cấp Apple' },
      {
        nameProduct: 'Tai nghe Sony WH-1000XM4',
        price: 7000,
        description: 'Chống ồn tốt, pin lâu',
      },
      { nameProduct: 'Bàn phím cơ Logitech', price: 1500, description: 'Bàn phím cơ, đèn LED RGB' },
      { nameProduct: 'Bàn phím cơ Logitech', price: 1500, description: 'Bàn phím cơ, đèn LED RGB' },
      { nameProduct: 'IPhone 14 Pro', price: 25000, description: 'Điện thoại cao cấp Apple' },
      {
        nameProduct: 'Tai nghe Sony WH-1000XM4',
        price: 7000,
        description: 'Chống ồn tốt, pin lâu',
      },
      { nameProduct: 'Bàn phím cơ Logitech', price: 1500, description: 'Bàn phím cơ, đèn LED RGB' },
      { nameProduct: 'Bàn phím cơ Logitech', price: 1500, description: 'Bàn phím cơ, đèn LED RGB' },
      { nameProduct: 'IPhone 14 Pro', price: 25000, description: 'Điện thoại cao cấp Apple' },
      {
        nameProduct: 'Tai nghe Sony WH-1000XM4',
        price: 7000,
        description: 'Chống ồn tốt, pin lâu',
      },
      { nameProduct: 'Bàn phím cơ Logitech', price: 1500, description: 'Bàn phím cơ, đèn LED RGB' },
    ]);
  }
}
