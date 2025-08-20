import {
  Component,
  signal,
  computed,
  ChangeDetectionStrategy,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { UiButtonComponent } from '../../../shared/shared';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, UiButtonComponent],
  template: `
    <nav class="navbar">
      <div class="navbar__container">
        <div class="navbar__brand">
          <h1 class="navbar__title" (click)="goToHome()">Spotify Clone</h1>
        </div>

        @if (isAuthenticated()) {
        <div class="navbar__navigation">
          <ui-button
            variant="ghost"
            size="sm"
            (onClick)="goToSongs()"
            [class]="isActive('/songs') ? 'active' : ''"
          >
            🎵 Canciones
          </ui-button>
          <ui-button
            variant="ghost"
            size="sm"
            (onClick)="goToPlaylists()"
            [class]="isActive('/playlists') ? 'active' : ''"
          >
            📋 Playlists
          </ui-button>
          <ui-button
            variant="ghost"
            size="sm"
            (onClick)="goToHistory()"
            [class]="isActive('/history') ? 'active' : ''"
          >
            🕐 Historial
          </ui-button>
        </div>
        }

        <div class="navbar__menu">
          @if (isAuthenticated()) {
          <div class="navbar__user">
            <span class="navbar__username">{{
              currentUser()?.displayName
            }}</span>
            <ui-button variant="ghost" size="sm" (onClick)="logout()">
              Cerrar sesión
            </ui-button>
          </div>
          } @else {
          <div class="navbar__auth">
            <ui-button variant="outline" size="sm" (onClick)="goToLogin()">
              Iniciar sesión
            </ui-button>
            <ui-button variant="primary" size="sm" (onClick)="goToRegister()">
              Registrarse
            </ui-button>
          </div>
          }
        </div>
      </div>
    </nav>
  `,
  styleUrls: ['./navbar.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavbarComponent {
  private router = inject(Router);
  private authService = inject(AuthService);

  // Signal para la URL actual
  private currentUrl = signal(this.router.url);

  // Signals del estado de autenticación
  isAuthenticated = computed(() => this.authService.isAuthenticated());
  currentUser = computed(() => this.authService.currentUser());

  constructor() {
    // Escuchar cambios de navegación
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.currentUrl.set(event.urlAfterRedirects);
      });
  }

  logout(): void {
    this.authService.logout();
  }

  goToHome(): void {
    this.router.navigate(['/songs/list']);
  }

  goToSongs(): void {
    this.router.navigate(['/songs/list']);
  }

  goToPlaylists(): void {
    this.router.navigate(['/playlists']);
  }

  goToHistory(): void {
    this.router.navigate(['/history']);
  }

  goToLogin(): void {
    this.router.navigate(['/auth/login']);
  }

  goToRegister(): void {
    this.router.navigate(['/auth/register']);
  }

  isActive(route: string): boolean {
    return this.currentUrl().startsWith(route);
  }
}
