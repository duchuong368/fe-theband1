import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../model/user.type';
import { GenericService } from './generic-service';

@Injectable({
  providedIn: 'root',
})
export class UserService extends GenericService<User> {
  constructor() {
    super();
    this.items.set([
      { name: 'Hoàng Dương', age: 25, email: 'hoangduong@example.com' },
      { name: 'Nguyễn Văn A', age: 30, email: 'nguyenvana@example.com' },
      { name: 'Trần Thị B', age: 28, email: 'tranthib@example.com' },
      { name: 'Lê Văn C', age: 28, email: 'vanc@gmail.com' },
      { name: 'Nguyễn Thị D', age: 30, email: 'thid@gmail.com' },
      { name: 'Hoàng Văn E', age: 20, email: 'vane@gmail.com' },
    ]);
  }
}
