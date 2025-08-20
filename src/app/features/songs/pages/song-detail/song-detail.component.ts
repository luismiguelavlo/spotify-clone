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
import { Song } from '../../models/song.model';
import { SongsService } from '../../services/songs.service';
import { PlayerService } from '../../../../core/services/player.service';

@Component({
  selector: 'app-song-detail',
  standalone: true,
  imports: [CommonModule, UiButtonComponent, UiLoadingComponent],
  template: `
    <div class="song-detail-page">
      @if (isLoading()) {
      <div class="song-detail-loading">
        <ui-loading variant="dots" [message]="'Cargando canción...'" />
      </div>
      } @else if (song()) {
      <div class="song-detail-content">
        <div class="song-detail-header">
          <ui-button variant="ghost" (onClick)="goBack()"> ← Volver </ui-button>
        </div>

        <div class="song-detail-main">
          <div class="song-detail-image">
            <img
              [src]="song()!.coverUrl || 'assets/images/default-album.jpg'"
              [alt]="song()!.title"
            />
          </div>

          <div class="song-detail-info">
            <h1 class="song-detail-title">{{ song()!.title }}</h1>
            <p class="song-detail-artist">{{ song()!.artist }}</p>
            @if (song()!.album) {
            <p class="song-detail-album">{{ song()!.album }}</p>
            }

            <div class="song-detail-meta">
              <span class="song-detail-duration">{{
                formatDuration(song()!.duration)
              }}</span>
              <span class="song-detail-genre">{{ song()!.genre }}</span>
              <span class="song-detail-plays"
                >{{ song()!.playCount }} reproducciones</span
              >
            </div>

            <div class="song-detail-actions">
              <ui-button
                variant="primary"
                size="lg"
                (onClick)="playSong()"
                class="action-btn"
              >
                ▶ Reproducir
              </ui-button>
              <ui-button
                variant="outline"
                size="lg"
                (onClick)="addToPlaylist()"
                class="action-btn"
              >
                + Agregar a playlist
              </ui-button>
              <ui-button
                variant="ghost"
                size="lg"
                (onClick)="toggleFavorite()"
                class="action-btn"
              >
                ♥ Favorito
              </ui-button>
            </div>
          </div>
        </div>
      </div>
      } @else {
      <div class="song-detail-error">
        <h2>Canción no encontrada</h2>
        <p>La canción que buscas no existe o ha sido eliminada.</p>
        <ui-button variant="primary" (onClick)="goBack()">
          Volver a la lista
        </ui-button>
      </div>
      }
    </div>
  `,
  styleUrls: ['./song-detail.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SongDetailComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private songsService = inject(SongsService);
  private playerService = inject(PlayerService);

  isLoading = signal(true);
  song = signal<Song | null>(null);

  constructor() {
    this.loadSong();
  }

  private loadSong(): void {
    const songId = this.route.snapshot.paramMap.get('id');

    if (songId) {
      this.songsService.getSongById(songId).subscribe({
        next: (song) => {
          this.song.set(song);
          this.isLoading.set(false);
        },
        error: (error) => {
          console.error('Error loading song:', error);
          this.song.set(null);
          this.isLoading.set(false);
        },
      });
    } else {
      this.isLoading.set(false);
    }
  }

  playSong(): void {
    const song = this.song();
    if (song) {
      this.playerService.playSong(song);
    }
  }

  addToPlaylist(): void {
    // TODO: Implementar agregar a playlist
    console.log('Agregar a playlist:', this.song()?.title);
  }

  toggleFavorite(): void {
    // TODO: Implementar favoritos
    console.log('Toggle favorite:', this.song()?.title);
  }

  goBack(): void {
    this.router.navigate(['/songs/list']);
  }

  formatDuration(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  }
}
