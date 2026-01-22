import { NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputText } from 'primeng/inputtext';

import { passwwordMatchValidator } from '../shared/password-match.directive';
import { Auth } from '../../services/auth';
import { AuthLogin } from '../../model/authlogin';
import { MessageModule } from 'primeng/message';
import { MessageService } from 'primeng/api';
import { Router, RouterLink } from '@angular/router';
import { ToastModule } from 'primeng/toast';

@Component({
  standalone: true,
  selector: 'app-register',
  imports: [
    RouterLink,
    CardModule,
    FormsModule,
    ButtonModule,
    InputText,
    NgIf,
    ReactiveFormsModule,
    MessageModule,
    ToastModule,
  ],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  private fb = inject(FormBuilder);

  constructor(
    private authService: Auth,
    private messageService: MessageService,
    private router: Router,
  ) {}

  registerForm = this.fb.group(
    {
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
    },
    {
      validators: passwwordMatchValidator,
    },
  );

  get name() {
    return this.registerForm.controls['name'];
  }

  get email() {
    return this.registerForm.controls['email'];
  }
  get password() {
    return this.registerForm.controls['password'];
  }

  get confirmPassword() {
    return this.registerForm.controls['confirmPassword'];
  }

  submitDetails() {
    const postData = { ...this.registerForm.value };
    delete postData.confirmPassword;
    this.authService.registerUser(postData as AuthLogin).subscribe(
      (response) => {
        console.log(response);
        this.messageService.add({
          severity: 'success',
          summary: 'Success',
          detail: 'Register successfully',
          key: 'tc',
          life: 3000,
        });
        this.router.navigate(['/login']);
      },
      (error) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'something went wrong',
        });
      },
    );
  }
}
