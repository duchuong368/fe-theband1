import { Pipe, PipeTransform } from '@angular/core';
import { modelProduct } from '../model/product.type';

@Pipe({
  name: 'filterAdmin',
})
export class FilterAdminPipe implements PipeTransform {
  transform(items: any[], keyword: string, fields: string[] = []): any[] {
    if (!items) return [];
    if (!keyword) return items;

    keyword = keyword.toLowerCase().trim();

    return items.filter((item) =>
      fields.some((field) => item[field]?.toString().toLowerCase().includes(keyword)),
    );
  }
}
