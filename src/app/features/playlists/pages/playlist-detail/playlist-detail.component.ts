import {
  Component,
  signal,
  ChangeDetectionStrategy,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import {
  UiButtonComponent,
  UiLoadingComponent,
} from '../../../../shared/shared';

interface PlaylistSong {
  id: string;
  title: string;
  artist: string;
  album?: string;
  duration: number;
  coverUrl: string;
}

interface PlaylistDetail {
  id: string;
  name: string;
  description: string;
  coverUrl: string;
  createdAt: Date;
  songs: PlaylistSong[];
}

@Component({
  selector: 'app-playlist-detail',
  standalone: true,
  imports: [CommonModule, UiButtonComponent, UiLoadingComponent],
  template: `
    <div class="playlist-detail-page">
      @if (isLoading()) {
      <div class="playlist-detail-loading">
        <ui-loading variant="dots" [message]="'Cargando playlist...'" />
      </div>
      } @else if (playlist()) {
      <header class="playlist-detail-header">
        <div class="playlist-detail-cover">
          <img
            [src]="playlist()!.coverUrl"
            [alt]="playlist()!.name"
            (error)="onImageError($event)"
          />
        </div>

        <div class="playlist-detail-info">
          <p class="playlist-detail-type">Playlist</p>
          <h1 class="playlist-detail-title">{{ playlist()!.name }}</h1>
          <p class="playlist-detail-description">
            {{ playlist()!.description }}
          </p>
          <div class="playlist-detail-meta">
            <span class="playlist-detail-count"
              >{{ playlist()!.songs.length }} canciones</span
            >
            <span class="playlist-detail-date">{{
              formatDate(playlist()!.createdAt)
            }}</span>
          </div>
        </div>
      </header>

      <div class="playlist-detail-actions">
        <ui-button variant="primary" size="lg" (onClick)="playPlaylist()">
          ▶ Reproducir
        </ui-button>
        <ui-button variant="outline" (onClick)="shufflePlaylist()">
          🔀 Aleatorio
        </ui-button>
        <ui-button variant="ghost" (onClick)="goBack()"> ← Volver </ui-button>
      </div>

      <div class="playlist-detail-songs">
        <div class="songs-header">
          <h2>Canciones</h2>
        </div>

        <div class="songs-list">
          @for (song of playlist()!.songs; track song.id; let i = $index) {
          <div class="song-item" (click)="playSong(song, i)">
            <div class="song-item__number">{{ i + 1 }}</div>
            <div class="song-item__cover">
              <img
                [src]="song.coverUrl"
                [alt]="song.title"
                (error)="onSongImageError($event)"
              />
            </div>
            <div class="song-item__info">
              <h3 class="song-item__title">{{ song.title }}</h3>
              <p class="song-item__artist">{{ song.artist }}</p>
              @if (song.album) {
              <p class="song-item__album">{{ song.album }}</p>
              }
            </div>
            <div class="song-item__duration">
              {{ formatDuration(song.duration) }}
            </div>
          </div>
          }
        </div>
      </div>
      } @else {
      <div class="playlist-detail-error">
        <h2>Playlist no encontrada</h2>
        <p>La playlist que buscas no existe o ha sido eliminada.</p>
        <ui-button variant="primary" (onClick)="goBack()">
          Volver a Playlists
        </ui-button>
      </div>
      }
    </div>
  `,
  styleUrls: ['./playlist-detail.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlaylistDetailComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  isLoading = signal(true);
  playlist = signal<PlaylistDetail | null>(null);

  constructor() {
    this.loadPlaylist();
  }

  private loadPlaylist(): void {
    const id = this.route.snapshot.params['id'];

    // Simular carga de playlist
    setTimeout(() => {
      const mockPlaylists: { [key: string]: PlaylistDetail } = {
        '1': {
          id: '1',
          name: 'Mis Favoritas',
          description: 'Las canciones que más me gustan',
          coverUrl:
            'https://img.myloview.pl/plakaty/anime-girl-with-headset-vibe-to-music-cyberpunk-steampunk-sci-fi-fantasy-700-337065503.jpg',
          createdAt: new Date('2024-01-15'),
          songs: [
            {
              id: '1',
              title: 'Future Blast Remastered',
              artist: 'Electronic Vibes',
              album: 'Digital Dreams',
              duration: 180,
              coverUrl:
                'https://img.myloview.pl/plakaty/anime-girl-with-headset-vibe-to-music-cyberpunk-steampunk-sci-fi-fantasy-700-337065503.jpg',
            },
            {
              id: '2',
              title: 'Rock Anthem',
              artist: 'Thunder Band',
              album: 'Power & Glory',
              duration: 198,
              coverUrl:
                'https://img.myloview.pl/plakaty/anime-girl-with-headset-vibe-to-music-cyberpunk-steampunk-sci-fi-fantasy-700-337065503.jpg',
            },
          ],
        },
        '2': {
          id: '2',
          name: 'Workout Mix',
          description: 'Música energética para hacer ejercicio',
          coverUrl:
            'https://img.myloview.pl/plakaty/anime-girl-with-headset-vibe-to-music-cyberpunk-steampunk-sci-fi-fantasy-700-337065503.jpg',
          createdAt: new Date('2024-02-10'),
          songs: [
            {
              id: '3',
              title: 'High Energy',
              artist: 'Fitness Beats',
              duration: 175,
              coverUrl:
                'https://img.myloview.pl/plakaty/anime-girl-with-headset-vibe-to-music-cyberpunk-steampunk-sci-fi-fantasy-700-337065503.jpg',
            },
          ],
        },
        '3': {
          id: '3',
          name: 'Chill Vibes',
          description: 'Para relajarse y descansar',
          coverUrl:
            'https://img.myloview.pl/plakaty/anime-girl-with-headset-vibe-to-music-cyberpunk-steampunk-sci-fi-fantasy-700-337065503.jpg',
          createdAt: new Date('2024-03-05'),
          songs: [
            {
              id: '4',
              title: 'Peaceful Mind',
              artist: 'Calm Collective',
              album: 'Tranquility',
              duration: 245,
              coverUrl:
                'https://img.myloview.pl/plakaty/anime-girl-with-headset-vibe-to-music-cyberpunk-steampunk-sci-fi-fantasy-700-337065503.jpg',
            },
            {
              id: '5',
              title: 'Ambient Flow',
              artist: 'Zen Masters',
              album: 'Meditation Sounds',
              duration: 320,
              coverUrl:
                'https://img.myloview.pl/plakaty/anime-girl-with-headset-vibe-to-music-cyberpunk-steampunk-sci-fi-fantasy-700-337065503.jpg',
            },
            {
              id: '6',
              title: 'Nature Sounds',
              artist: 'Forest Echoes',
              duration: 280,
              coverUrl:
                'https://img.myloview.pl/plakaty/anime-girl-with-headset-vibe-to-music-cyberpunk-steampunk-sci-fi-fantasy-700-337065503.jpg',
            },
          ],
        },
      };

      this.playlist.set(mockPlaylists[id] || null);
      this.isLoading.set(false);
    }, 1000);
  }

  playPlaylist(): void {
    console.log('Reproducir playlist completa');
  }

  shufflePlaylist(): void {
    console.log('Reproducir playlist en aleatorio');
  }

  playSong(song: PlaylistSong, index: number): void {
    console.log(`Reproducir canción: ${song.title} (posición ${index + 1})`);
    this.router.navigate(['/songs', song.id]);
  }

  goBack(): void {
    this.router.navigate(['/playlists']);
  }

  formatDate(date: Date): string {
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }

  formatDuration(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = 'https://via.placeholder.com/300x300/1db954/ffffff?text=Playlist';
  }

  onSongImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = 'https://via.placeholder.com/60x60/1db954/ffffff?text=♪';
  }
}
