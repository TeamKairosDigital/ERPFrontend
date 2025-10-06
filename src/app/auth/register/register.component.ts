import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { RegisterForm } from './register.form';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  registerForm: RegisterForm;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = new RegisterForm(this.fb);
  }

  onSubmit(): void {
    if (this.registerForm.form.valid) {
      const { confirmPassword, ...registerData } = this.registerForm.form.value;
      this.authService.register(registerData).subscribe({
        next: () => this.router.navigate(['/auth']),
        error: (err) => console.error('Registration failed', err)
      });
    }
  }
}

