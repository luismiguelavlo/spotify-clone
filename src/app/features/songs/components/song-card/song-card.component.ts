import {
  Component,
  Input,
  Output,
  EventEmitter,
  signal,
  computed,
  ChangeDetectionStrategy,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { UiButtonComponent } from '../../../../shared/shared';
import { Song } from '../../models/song.model';
import { PlayerService } from '../../../../core/services/player.service';

@Component({
  selector: 'app-song-card',
  standalone: true,
  imports: [CommonModule, UiButtonComponent],
  template: `
    <div
      class="song-card"
      [class.playing]="isPlaying"
      (click)="navigateToDetail($event)"
    >
      <div class="song-card__image">
        <img
          [src]="song.coverUrl || 'assets/images/default-album.jpg'"
          [alt]="song.title"
        />
        <div class="song-card__overlay">
          <ui-button
            variant="primary"
            size="sm"
            (onClick)="playSong($event)"
            [loading]="isLoading"
          >
            ▶
          </ui-button>
        </div>
      </div>

      <div class="song-card__content">
        <h3 class="song-card__title">{{ song.title }}</h3>
        <p class="song-card__artist">{{ song.artist }}</p>
        @if (song.album) {
        <p class="song-card__album">{{ song.album }}</p>
        }
        <div class="song-card__meta">
          <span class="song-card__duration">{{
            formatDuration(song.duration)
          }}</span>
          <span class="song-card__plays">{{ song.playCount }} plays</span>
        </div>
      </div>

      <div class="song-card__actions">
        <ui-button
          variant="ghost"
          size="sm"
          (onClick)="onAddToPlaylist($event)"
        >
          +
        </ui-button>
        <ui-button
          variant="ghost"
          size="sm"
          (onClick)="onToggleFavorite($event)"
        >
          ♥
        </ui-button>
      </div>
    </div>
  `,
  styleUrls: ['./song-card.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SongCardComponent {
  private router = inject(Router);
  private playerService = inject(PlayerService);

  @Input() song: Song = {} as Song;
  @Input() isPlaying: boolean = false;
  @Input() isLoading: boolean = false;

  @Output() play = new EventEmitter<Song>();
  @Output() addToPlaylist = new EventEmitter<Song>();
  @Output() toggleFavorite = new EventEmitter<Song>();

  navigateToDetail(event: Event): void {
    // Solo navegar si no se hizo click en un botón
    const target = event.target as HTMLElement;
    if (
      !target.closest('ui-button') &&
      !target.closest('.song-card__actions')
    ) {
      this.router.navigate(['/songs', this.song.id]);
    }
  }

  playSong(event: Event): void {
    event.stopPropagation(); // Evitar navegación al detalle
    this.playerService.playSong(this.song);
    this.play.emit(this.song);
  }

  onAddToPlaylist(event: Event): void {
    event.stopPropagation(); // Evitar navegación al detalle
    this.addToPlaylist.emit(this.song);
  }

  onToggleFavorite(event: Event): void {
    event.stopPropagation(); // Evitar navegación al detalle
    this.toggleFavorite.emit(this.song);
  }

  formatDuration(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  }
}
