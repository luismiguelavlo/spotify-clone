import {
  Component,
  computed,
  ChangeDetectionStrategy,
  inject,
  OnDestroy,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiButtonComponent } from '../ui-button/ui-button.component';
import { Song } from '../../../features/songs/models/song.model';
import { PlayerService } from '../../../core/services/player.service';

export interface PlayerState {
  currentSong: Song | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isShuffled: boolean;
  isLooped: boolean;
}

@Component({
  selector: 'app-music-player',
  standalone: true,
  imports: [CommonModule, UiButtonComponent],
  template: `
    @if (playerState().currentSong) {
    <div class="music-player" [class.playing]="playerState().isPlaying">
      <!-- Background Image with Overlay -->
      <div class="player-background">
        <img
          [src]="playerState().currentSong?.coverUrl"
          [alt]="playerState().currentSong?.title"
          class="background-image"
        />
        <div class="background-overlay"></div>
      </div>

      <!-- Top Bar -->
      <div class="player-top-bar">
        <div class="top-bar-left">
          <ui-button variant="ghost" size="sm" (onClick)="minimizePlayer()">
            ↓
          </ui-button>
        </div>
        <div class="top-bar-center">
          <span class="quality-indicator">HD</span>
        </div>
        <div class="top-bar-right">
          <ui-button variant="ghost" size="sm" (onClick)="toggleFavorite()">
            ♥
          </ui-button>
          <ui-button variant="ghost" size="sm" (onClick)="showOptions()">
            ⋯
          </ui-button>
        </div>
      </div>

      <!-- Main Content -->
      <div class="player-content">
        <!-- Left Side - Album Art & Info -->
        <div class="player-left">
          <div class="album-art-container">
            <img
              [src]="playerState().currentSong?.coverUrl"
              [alt]="playerState().currentSong?.title"
              class="album-art"
            />
          </div>
          <div class="song-info">
            <h1 class="song-title">{{ playerState().currentSong?.title }}</h1>
            <p class="song-artist">{{ playerState().currentSong?.artist }}</p>
            @if (playerState().currentSong?.album) {
            <p class="song-album">{{ playerState().currentSong?.album }}</p>
            }
          </div>
        </div>

        <!-- Right Side - Background Image & Lyrics -->
        <div class="player-right">
          <div class="lyrics-background">
            <img
              [src]="playerState().currentSong?.coverUrl"
              [alt]="playerState().currentSong?.title"
              class="lyrics-bg-image"
            />
            <div class="lyrics-overlay"></div>
          </div>
          <div class="lyrics-container">
            <div class="lyrics">
              <p class="lyric-line">Words fall through me</p>
              <p class="lyric-line">And always fool me</p>
              <p class="lyric-line current">And games that never amount</p>
              <p class="lyric-line">To more than they're meant</p>
              <p class="lyric-line">Will play themselves out</p>
              <p class="lyric-line">Take this sinking boat and point it home</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Control Bar -->
      <div class="player-controls">
        <div class="controls-left">
          <ui-button variant="ghost" size="sm" (onClick)="toggleShuffle()">
            {{ playerState().isShuffled ? '🔀' : '↗️' }}
          </ui-button>
          <ui-button variant="ghost" size="sm" (onClick)="toggleLoop()">
            {{ playerState().isLooped ? '🔁' : '↩️' }}
          </ui-button>
        </div>

        <div class="controls-center">
          <div class="time-display">
            <span class="current-time">{{
              formatTime(playerState().currentTime)
            }}</span>
            <div class="progress-bar">
              <div
                class="progress-fill"
                [style.width.%]="progressPercentage()"
                (click)="seekTo($event)"
              ></div>
            </div>
            <span class="total-time"
              >- {{ formatTime(playerState().duration) }}</span
            >
          </div>

          <div class="playback-controls">
            <ui-button variant="ghost" size="lg" (onClick)="previousTrack()">
              ⏮
            </ui-button>
            <ui-button
              variant="primary"
              size="lg"
              (onClick)="togglePlayPause()"
              class="play-pause-btn"
            >
              {{ playerState().isPlaying ? '⏸' : '▶' }}
            </ui-button>
            <ui-button variant="ghost" size="lg" (onClick)="nextTrack()">
              ⏭
            </ui-button>
          </div>
        </div>

        <div class="controls-right">
          <ui-button variant="ghost" size="sm" (onClick)="toggleVolume()">
            {{ getVolumeIcon() }}
          </ui-button>
          <ui-button variant="ghost" size="sm" (onClick)="showQueue()">
            ☰
          </ui-button>
        </div>
      </div>
    </div>
    }
  `,
  styleUrls: ['./music-player.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MusicPlayerComponent implements OnDestroy {
  private playerService = inject(PlayerService);

  // Usar el estado del servicio
  playerState = computed(() => ({
    currentSong: this.playerService.currentSong(),
    isPlaying: this.playerService.isPlaying(),
    currentTime: this.playerService.currentTime(),
    duration: this.playerService.duration(),
    volume: this.playerService.volume(),
    isShuffled: this.playerService.isShuffled(),
    isLooped: this.playerService.isLooped(),
  }));

  progressPercentage = computed(() => this.playerService.progressPercentage());

  togglePlayPause(): void {
    this.playerService.togglePlayPause();
  }

  previousTrack(): void {
    // TODO: Implementar lógica de track anterior
    console.log('Previous track');
  }

  nextTrack(): void {
    // TODO: Implementar lógica de siguiente track
    console.log('Next track');
  }

  seekTo(event: MouseEvent): void {
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const percentage = (clickX / rect.width) * 100;
    this.playerService.seekTo(percentage);
  }

  toggleFavorite(): void {
    console.log('Toggle favorite');
  }

  showOptions(): void {
    console.log('Show options');
  }

  minimizePlayer(): void {
    this.playerService.hidePlayer();
  }

  toggleVolume(): void {
    this.playerService.toggleMute();
  }

  getVolumeIcon(): string {
    const volume = this.playerService.volume();
    if (volume === 0) return '🔇';
    if (volume < 0.5) return '🔉';
    return '🔊';
  }

  showQueue(): void {
    console.log('Show queue');
  }

  toggleShuffle(): void {
    this.playerService.toggleShuffle();
  }

  toggleLoop(): void {
    this.playerService.toggleLoop();
  }

  formatTime(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds
      .toString()
      .padStart(2, '0')}`;
  }

  ngOnDestroy(): void {
    // El audio element ahora está en el PlayerService
  }
}
