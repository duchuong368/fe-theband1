import { Injectable, Signal, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class GenericService<T> {
  protected items = signal<T[]>([]);

  // readonly list = this.items.asReadonly();

  //chi cho doc
  getAll(): Signal<T[]> {
    return this.items;
  }

  add(item: T) {
    this.items.update((items) => [...items, item]);
  }

  remove(index: number) {
    this.items.update((items) => items.filter((_, i) => i !== index));
  }

  update(index: number, item: T) {
    this.items.update((list) => list.map((product, i) => (i === index ? item : product)));
  }

  clear() {
    this.items.set([]);
  }
}
