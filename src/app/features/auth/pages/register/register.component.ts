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
  RegisterData,
} from '../../../../core/services/auth.service';

interface RegisterFormData {
  email: string;
  password: string;
  confirmPassword: string;
  displayName: string;
  birthDate: string;
  gender: string;
  marketingEmails: boolean;
  shareData: boolean;
}

type PasswordStrength = 'weak' | 'medium' | 'strong';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private authService = inject(AuthService);

  // Signals para el estado reactivo
  isLoading = signal<boolean>(false);
  showPassword = signal<boolean>(false);
  showConfirmPassword = signal<boolean>(false);

  registerForm: FormGroup;

  // Signal para almacenar la fortaleza de la contraseña
  private passwordStrengthSignal = signal<PasswordStrength>('weak');

  // Signal para almacenar el estado de validación del formulario
  private formValidSignal = signal<boolean>(false);

  // Computed signals para validaciones
  isFormValid = computed(() => this.formValidSignal());
  isFormInvalid = computed(() => !this.isFormValid());
  passwordStrength = computed(() => this.passwordStrengthSignal());

  constructor() {
    this.registerForm = this.fb.group(
      {
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(8)]],
        confirmPassword: ['', [Validators.required]],
        displayName: ['', [Validators.required, Validators.minLength(2)]],
        birthDate: ['', [Validators.required]],
        gender: ['', [Validators.required]],
        marketingEmails: [false],
        shareData: [false],
      },
      { validators: this.passwordMatchValidator }
    );

    // Observar cambios en el formulario para modo zoneless
    this.registerForm.statusChanges.subscribe(() => {
      this.formValidSignal.set(this.registerForm.valid);
    });

    // Observar cambios en la contraseña para actualizar la fortaleza
    this.registerForm.get('password')?.valueChanges.subscribe((password) => {
      if (password) {
        const strength = this.calculatePasswordStrength(password);
        this.passwordStrengthSignal.set(strength);
      } else {
        this.passwordStrengthSignal.set('weak');
      }
    });

    // Inicializar el estado del formulario
    this.formValidSignal.set(this.registerForm.valid);
    this.passwordStrengthSignal.set('weak');
  }

  private passwordMatchValidator(form: FormGroup) {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');

    if (
      password &&
      confirmPassword &&
      password.value !== confirmPassword.value
    ) {
      confirmPassword.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    }

    if (confirmPassword && confirmPassword.errors) {
      delete confirmPassword.errors['passwordMismatch'];
      if (Object.keys(confirmPassword.errors).length === 0) {
        confirmPassword.setErrors(null);
      }
    }

    return null;
  }

  onSubmit(): void {
    if (this.registerForm.valid) {
      this.isLoading.set(true);

      const registerData: RegisterData = {
        email: this.registerForm.get('email')?.value,
        password: this.registerForm.get('password')?.value,
        displayName: this.registerForm.get('displayName')?.value,
        birthDate: this.registerForm.get('birthDate')?.value,
        gender: this.registerForm.get('gender')?.value,
        marketingEmails: this.registerForm.get('marketingEmails')?.value,
        shareData: this.registerForm.get('shareData')?.value,
      };

      this.authService.register(registerData).subscribe({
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
    console.error('Register error:', error);
  }

  togglePasswordVisibility(): void {
    this.showPassword.update((current) => !current);
  }

  toggleConfirmPasswordVisibility(): void {
    this.showConfirmPassword.update((current) => !current);
  }

  navigateToLogin(): void {
    this.router.navigate(['/auth/login']);
  }

  private calculatePasswordStrength(password: string): PasswordStrength {
    if (!password) return 'weak';

    let strength = 0;

    // Longitud mínima
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++; // Bonus por longitud extra

    // Caracteres en minúsculas
    if (/[a-z]/.test(password)) strength++;

    // Caracteres en mayúsculas
    if (/[A-Z]/.test(password)) strength++;

    // Números
    if (/[0-9]/.test(password)) strength++;

    // Caracteres especiales
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    // Bonus por variedad de caracteres especiales
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength++;

    if (strength < 4) return 'weak';
    if (strength < 7) return 'medium';
    return 'strong';
  }
}
