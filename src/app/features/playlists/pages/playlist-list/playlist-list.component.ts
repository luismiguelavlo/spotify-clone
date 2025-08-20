import {
  Component,
  signal,
  ChangeDetectionStrategy,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  UiButtonComponent,
  UiLoadingComponent,
  UiCardComponent,
} from '../../../../shared/shared';

interface MockPlaylist {
  id: string;
  name: string;
  description: string;
  songCount: number;
  coverUrl: string;
  createdAt: Date;
}

@Component({
  selector: 'app-playlist-list',
  standalone: true,
  imports: [
    CommonModule,
    UiButtonComponent,
    UiLoadingComponent,
    UiCardComponent,
  ],
  template: `
    <div class="playlist-list-page">
      <header class="playlist-list-header">
        <h1 class="playlist-list-title">Mis Playlists</h1>
        <ui-button variant="primary" (onClick)="createPlaylist()">
          + Crear Playlist
        </ui-button>
      </header>

      @if (isLoading()) {
      <div class="playlist-list-loading">
        <ui-loading variant="dots" [message]="'Cargando playlists...'" />
      </div>
      } @else {
      <div class="playlist-list-grid">
        @for (playlist of playlists(); track playlist.id) {
        <div class="playlist-card" (click)="openPlaylist(playlist.id)">
          <ui-card
            variant="elevated"
            [imageUrl]="playlist.coverUrl"
            [imageAlt]="playlist.name"
          >
            <h3 class="playlist-card__title">{{ playlist.name }}</h3>
            <p class="playlist-card__description">{{ playlist.description }}</p>
            <div class="playlist-card__meta">
              <span class="playlist-card__count"
                >{{ playlist.songCount }} canciones</span
              >
              <span class="playlist-card__date">{{
                formatDate(playlist.createdAt)
              }}</span>
            </div>
          </ui-card>
        </div>
        }
      </div>

      @if (playlists().length === 0) {
      <div class="playlist-list-empty">
        <div class="empty-state">
          <h3>No tienes playlists aún</h3>
          <p>Crea tu primera playlist para organizar tu música favorita</p>
          <ui-button variant="primary" (onClick)="createPlaylist()">
            Crear mi primera playlist
          </ui-button>
        </div>
      </div>
      } }
    </div>
  `,
  styleUrls: ['./playlist-list.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlaylistListComponent {
  private router = inject(Router);

  isLoading = signal(true);
  playlists = signal<MockPlaylist[]>([]);

  constructor() {
    this.loadPlaylists();
  }

  private loadPlaylists(): void {
    // Simular carga de playlists
    setTimeout(() => {
      const mockPlaylists: MockPlaylist[] = [
        {
          id: '1',
          name: 'Mis Favoritas',
          description: 'Las canciones que más me gustan',
          songCount: 25,
          coverUrl:
            'https://img.myloview.pl/plakaty/anime-girl-with-headset-vibe-to-music-cyberpunk-steampunk-sci-fi-fantasy-700-337065503.jpg',
          createdAt: new Date('2024-01-15'),
        },
        {
          id: '2',
          name: 'Workout Mix',
          description: 'Música energética para hacer ejercicio',
          songCount: 18,
          coverUrl:
            'https://img.myloview.pl/plakaty/anime-girl-with-headset-vibe-to-music-cyberpunk-steampunk-sci-fi-fantasy-700-337065503.jpg',
          createdAt: new Date('2024-02-10'),
        },
        {
          id: '3',
          name: 'Chill Vibes',
          description: 'Para relajarse y descansar',
          songCount: 32,
          coverUrl:
            'https://img.myloview.pl/plakaty/anime-girl-with-headset-vibe-to-music-cyberpunk-steampunk-sci-fi-fantasy-700-337065503.jpg',
          createdAt: new Date('2024-03-05'),
        },
      ];

      this.playlists.set(mockPlaylists);
      this.isLoading.set(false);
    }, 1000);
  }

  createPlaylist(): void {
    // TODO: Implementar modal de creación de playlist
    console.log('Crear nueva playlist');
  }

  openPlaylist(id: string): void {
    this.router.navigate(['/playlists', id]);
  }

  formatDate(date: Date): string {
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
    });
  }
}
