import {
  Component,
  signal,
  ChangeDetectionStrategy,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';

interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent {
  private router = inject(Router);
  private authService = inject(AuthService);

  // Signals para el estado reactivo
  isLoading = signal<boolean>(false);

  // Datos de características próximas
  features = signal<Feature[]>([
    {
      id: '1',
      icon: '🎵',
      title: 'Reproductor de música',
      description: 'Escucha tus canciones favoritas',
    },
    {
      id: '2',
      icon: '📱',
      title: 'Lista de reproducción',
      description: 'Organiza tu música',
    },
    {
      id: '3',
      icon: '🔍',
      title: 'Búsqueda de canciones',
      description: 'Encuentra nueva música',
    },
    {
      id: '4',
      icon: '👥',
      title: 'Perfil de usuario',
      description: 'Personaliza tu experiencia',
    },
    {
      id: '5',
      icon: '📊',
      title: 'Estadísticas de escucha',
      description: 'Analiza tus hábitos musicales',
    },
  ]);

  logout(): void {
    this.isLoading.set(true);

    try {
      this.authService.logout();
      this.isLoading.set(false);
    } catch (error) {
      this.handleError(error);
    }
  }

  private handleError(error: unknown): void {
    this.isLoading.set(false);
    // Aquí se implementaría el manejo de errores centralizado
    console.error('Logout error:', error);
  }
}
