import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  standalone: true,
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [IonicModule, CommonModule, ReactiveFormsModule],
})
export class LoginPage {

  // Formulario Reactivo
  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(4)]],
  });

  loading = false;
  errorMsg = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

onSubmit() {
  this.errorMsg = '';

  // Validar formulario
  if (this.loginForm.invalid) {
    this.loginForm.markAllAsTouched();
    return;
  }

  const { email, password } = this.loginForm.value;
  this.loading = true;

  this.authService.login(email!, password!).subscribe({
    next: (resp: any) => {
      this.loading = false;

      // Guardar token
      localStorage.setItem('token', resp.token);

      (document.activeElement as HTMLElement)?.blur();

      // Navegar a zona protegida
      this.router.navigateByUrl('/home', { replaceUrl: true });
    },
    error: () => {
      this.loading = false;
      this.errorMsg = 'Credenciales inválidas. Intente de nuevo.';
    },
  });
}

}
