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
} from '../../../../shared/shared';

interface MockHistoryEntry {
  id: string;
  songTitle: string;
  artist: string;
  album?: string;
  coverUrl: string;
  playedAt: Date;
  duration: number;
}

@Component({
  selector: 'app-history-list',
  standalone: true,
  imports: [CommonModule, UiButtonComponent, UiLoadingComponent],
  template: `
    <div class="history-list-page">
      <header class="history-list-header">
        <h1 class="history-list-title">Historial de Reproducción</h1>
        <ui-button variant="outline" (onClick)="clearHistory()">
          Limpiar Historial
        </ui-button>
      </header>

      @if (isLoading()) {
      <div class="history-list-loading">
        <ui-loading variant="dots" [message]="'Cargando historial...'" />
      </div>
      } @else {
      <div class="history-list-content">
        @for (entry of history(); track entry.id) {
        <div class="history-entry" (click)="goToSong(entry)">
          <div class="history-entry__image">
            <img [src]="entry.coverUrl" [alt]="entry.songTitle" />
            <div class="history-entry__play-icon">▶</div>
          </div>

          <div class="history-entry__info">
            <h3 class="history-entry__title">{{ entry.songTitle }}</h3>
            <p class="history-entry__artist">{{ entry.artist }}</p>
            @if (entry.album) {
            <p class="history-entry__album">{{ entry.album }}</p>
            }
          </div>

          <div class="history-entry__meta">
            <span class="history-entry__duration">{{
              formatDuration(entry.duration)
            }}</span>
            <span class="history-entry__date">{{
              formatPlayedAt(entry.playedAt)
            }}</span>
          </div>
        </div>
        } @if (history().length === 0) {
        <div class="history-list-empty">
          <div class="empty-state">
            <h3>No tienes historial de reproducción</h3>
            <p>Empieza a escuchar música para ver tu historial aquí</p>
            <ui-button variant="primary" (onClick)="goToSongs()">
              Explorar Música
            </ui-button>
          </div>
        </div>
        }
      </div>
      }
    </div>
  `,
  styleUrls: ['./history-list.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HistoryListComponent {
  private router = inject(Router);

  isLoading = signal(true);
  history = signal<MockHistoryEntry[]>([]);

  constructor() {
    this.loadHistory();
  }

  private loadHistory(): void {
    // Simular carga de historial
    setTimeout(() => {
      const mockHistory: MockHistoryEntry[] = [
        {
          id: '1',
          songTitle: 'Future Blast Remastered',
          artist: 'Electronic Vibes',
          album: 'Digital Dreams',
          coverUrl:
            'https://img.myloview.pl/plakaty/anime-girl-with-headset-vibe-to-music-cyberpunk-steampunk-sci-fi-fantasy-700-337065503.jpg',
          playedAt: new Date(Date.now() - 30 * 60 * 1000), // 30 minutos atrás
          duration: 180,
        },
        {
          id: '2',
          songTitle: 'Rock Anthem',
          artist: 'Thunder Band',
          album: 'Power & Glory',
          coverUrl:
            'https://img.myloview.pl/plakaty/anime-girl-with-headset-vibe-to-music-cyberpunk-steampunk-sci-fi-fantasy-700-337065503.jpg',
          playedAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 horas atrás
          duration: 198,
        },
        {
          id: '3',
          songTitle: 'Midnight Groove',
          artist: 'Jazz Collective',
          album: 'Smooth Nights',
          coverUrl:
            'https://img.myloview.pl/plakaty/anime-girl-with-headset-vibe-to-music-cyberpunk-steampunk-sci-fi-fantasy-700-337065503.jpg',
          playedAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 día atrás
          duration: 245,
        },
        {
          id: '4',
          songTitle: 'Pop Sensation',
          artist: 'Star Power',
          album: 'Chart Toppers',
          coverUrl:
            'https://img.myloview.pl/plakaty/anime-girl-with-headset-vibe-to-music-cyberpunk-steampunk-sci-fi-fantasy-700-337065503.jpg',
          playedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 días atrás
          duration: 165,
        },
      ];

      this.history.set(mockHistory);
      this.isLoading.set(false);
    }, 1000);
  }

  clearHistory(): void {
    this.history.set([]);
    console.log('Historial limpiado');
  }

  goToSong(entry: MockHistoryEntry): void {
    // Navegar al detalle de la canción (usando ID ficticio)
    this.router.navigate(['/songs', entry.id]);
  }

  goToSongs(): void {
    this.router.navigate(['/songs/list']);
  }

  formatDuration(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  }

  formatPlayedAt(date: Date): string {
    const now = new Date();
    const diffInMinutes = Math.floor(
      (now.getTime() - date.getTime()) / (1000 * 60)
    );

    if (diffInMinutes < 60) {
      return `Hace ${diffInMinutes} min`;
    } else if (diffInMinutes < 24 * 60) {
      const hours = Math.floor(diffInMinutes / 60);
      return `Hace ${hours}h`;
    } else {
      const days = Math.floor(diffInMinutes / (24 * 60));
      return `Hace ${days}d`;
    }
  }
}
