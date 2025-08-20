import {
  Component,
  signal,
  computed,
  effect,
  ChangeDetectionStrategy,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormsModule,
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import {
  AuthService,
  LoginCredentials,
} from '../../../../core/services/auth.service';

interface LoginFormData {
  email: string;
  password: string;
}

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private authService = inject(AuthService);

  // Signals para el estado reactivo
  isLoading = signal<boolean>(false);
  showPassword = signal<boolean>(false);

  loginForm: FormGroup;

  // Signal para almacenar el estado de validación del formulario
  private formValidSignal = signal<boolean>(false);

  // Computed signals para validaciones
  isFormValid = computed(() => this.formValidSignal());
  isFormInvalid = computed(() => !this.isFormValid());

  constructor() {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });

    // Observar cambios en el formulario para modo zoneless
    this.loginForm.statusChanges.subscribe(() => {
      this.formValidSignal.set(this.loginForm.valid);
    });

    // Inicializar el estado del formulario
    this.formValidSignal.set(this.loginForm.valid);
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.isLoading.set(true);

      const credentials: LoginCredentials = this.loginForm.value;

      this.authService.login(credentials).subscribe({
        next: () => {
          this.isLoading.set(false);
          this.router.navigate(['/songs/list']); // Redirigir a la lista de canciones
        },
        error: (error) => {
          this.isLoading.set(false);
          this.handleError(error);
        },
      });
    }
  }

  private handleError(error: unknown): void {
    // Aquí se implementaría el manejo de errores centralizado
    console.error('Login error:', error);
  }

  togglePasswordVisibility(): void {
    this.showPassword.update((current) => !current);
  }

  navigateToRegister(): void {
    this.router.navigate(['/auth/register']);
  }
}
