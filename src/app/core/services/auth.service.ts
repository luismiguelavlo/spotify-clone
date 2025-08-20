import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, of, delay, tap } from 'rxjs';
import { User } from '../models/user.model';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  displayName: string;
  birthDate: string;
  gender: string;
  marketingEmails: boolean;
  shareData: boolean;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  // Signals para el estado de autenticación
  private currentUserSignal = signal<User | null>(null);
  private isAuthenticatedSignal = signal<boolean>(false);
  private isLoadingSignal = signal<boolean>(false);

  // Computed signals
  readonly currentUser = computed(() => this.currentUserSignal());
  readonly isAuthenticated = computed(() => this.isAuthenticatedSignal());
  readonly isLoading = computed(() => this.isLoadingSignal());

  // BehaviorSubject para compatibilidad con observables
  private authState$ = new BehaviorSubject<{
    user: User | null;
    isAuthenticated: boolean;
  }>({
    user: null,
    isAuthenticated: false,
  });

  constructor() {
    this.initializeAuth();
  }

  private initializeAuth(): void {
    const token = this.getToken();
    const user = this.getStoredUser();

    if (token && user) {
      this.currentUserSignal.set(user);
      this.isAuthenticatedSignal.set(true);
      this.authState$.next({ user, isAuthenticated: true });
    }
  }

  login(credentials: LoginCredentials): Observable<AuthResponse> {
    this.isLoadingSignal.set(true);

    // Simular login sin backend
    const mockUser: User = {
      id: '1',
      email: credentials.email,
      displayName: credentials.email.split('@')[0], // Usar parte del email como nombre
      birthDate: '1990-01-01',
      gender: 'other',
      marketingEmails: false,
      shareData: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const mockResponse: AuthResponse = {
      user: mockUser,
      token: 'mock-jwt-token-' + Date.now(),
      refreshToken: 'mock-refresh-token-' + Date.now(),
    };

    // Simular delay de red
    return of(mockResponse).pipe(
      delay(1000), // 1 segundo de delay para simular red
      tap((response) => {
        this.handleAuthSuccess(response);
        this.isLoadingSignal.set(false);
      })
    );
  }

  register(data: RegisterData): Observable<AuthResponse> {
    this.isLoadingSignal.set(true);

    // Simular registro sin backend
    const mockUser: User = {
      id: '1',
      email: data.email,
      displayName: data.displayName,
      birthDate: data.birthDate,
      gender: data.gender,
      marketingEmails: data.marketingEmails,
      shareData: data.shareData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const mockResponse: AuthResponse = {
      user: mockUser,
      token: 'mock-jwt-token-' + Date.now(),
      refreshToken: 'mock-refresh-token-' + Date.now(),
    };

    // Simular delay de red
    return of(mockResponse).pipe(
      delay(1000), // 1 segundo de delay para simular red
      tap((response) => {
        this.handleAuthSuccess(response);
        this.isLoadingSignal.set(false);
      })
    );
  }

  logout(): void {
    this.clearAuthData();
    this.currentUserSignal.set(null);
    this.isAuthenticatedSignal.set(false);
    this.authState$.next({ user: null, isAuthenticated: false });
    this.router.navigate(['/auth/login']);
  }

  refreshToken(): Observable<AuthResponse> {
    const refreshToken = this.getRefreshToken();
    return this.http.post<AuthResponse>('/api/auth/refresh', { refreshToken });
  }

  private handleAuthSuccess(response: AuthResponse): void {
    this.setToken(response.token);
    this.setRefreshToken(response.refreshToken);
    this.setStoredUser(response.user);

    this.currentUserSignal.set(response.user);
    this.isAuthenticatedSignal.set(true);
    this.authState$.next({ user: response.user, isAuthenticated: true });
  }

  private clearAuthData(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('current_user');
  }

  private setToken(token: string): void {
    localStorage.setItem('auth_token', token);
  }

  private getToken(): string | null {
    return localStorage.getItem('auth_token');
  }

  private setRefreshToken(token: string): void {
    localStorage.setItem('refresh_token', token);
  }

  private getRefreshToken(): string | null {
    return localStorage.getItem('refresh_token');
  }

  private setStoredUser(user: User): void {
    localStorage.setItem('current_user', JSON.stringify(user));
  }

  private getStoredUser(): User | null {
    const userStr = localStorage.getItem('current_user');
    return userStr ? JSON.parse(userStr) : null;
  }

  // Método para obtener el observable del estado de autenticación
  getAuthState(): Observable<{ user: User | null; isAuthenticated: boolean }> {
    return this.authState$.asObservable();
  }
}
