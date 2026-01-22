import { Component, Signal, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
  FormsModule,
} from '@angular/forms';
import { Sidebar } from '../sidebar/sidebar';
import { User } from '../../model/user.type';
import { UserService } from '../../services/user';
import * as XLSX from 'xlsx';
import { FilterAdminPipe } from '../../pipes/filter-admin-pipe';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, Sidebar, FormsModule, FilterAdminPipe],
  templateUrl: './admin.html',
  styleUrls: ['./admin.css'],
})
export class Admin {
  showForm = signal(false);
  editingIndex = signal<number | null>(null);
  users!: Signal<User[]>;
  searchText = signal('');

  userForm = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: Validators.required }),
    age: new FormControl(0, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(0), Validators.max(100)],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
  });

  constructor(private userService: UserService) {
    this.users = this.userService.getAll();
  }

  openForm() {
    this.showForm.set(true);
    this.editingIndex.set(null);
    this.userForm.reset();
  }

  closeForm() {
    this.showForm.set(false);
    this.editingIndex.set(null);
    this.userForm.reset();
  }

  addUser() {
    if (this.userForm.invalid) return;

    const updateUser = this.userForm.value as User;
    if (this.editingIndex() !== null) {
      this.userService.update(this.editingIndex()!, updateUser);
    } else {
      this.userService.add(updateUser);
    }

    this.showForm.set(false);
  }

  editUser(index: number) {
    this.editingIndex.set(index);
    this.showForm.set(true);
    const user = this.users()[index];
    this.userForm.setValue({
      name: user.name,
      age: user.age,
      email: user.email,
    });
  }

  removeUser(index: number) {
    this.userService.remove(index);
  }

  clearUsers() {
    this.userService.clear();
  }

  // xuat file excel

  exportExcel() {
    if (!this.users || this.users.length === 0) {
      alert('không có dữ liệu để xuất file excel');
      return;
    }
    const data = this.users().map((p) => ({
      tên: p.name,
      tuổi: p.age,
      email: p.email,
    }));

    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(data);

    const workbook: XLSX.WorkBook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, 'Users');

    XLSX.writeFile(workbook, 'Users.xlsx');
  }
}
