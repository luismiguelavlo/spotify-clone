import {
  Component,
  computed,
  ChangeDetectionStrategy,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { UiButtonComponent } from '../ui-button/ui-button.component';
import { PlayerService } from '../../../core/services/player.service';

@Component({
  selector: 'app-mini-player',
  standalone: true,
  imports: [CommonModule, UiButtonComponent],
  template: `
    @if (currentSong() && !isPlayerVisible()) {
    <div class="mini-player">
      <div class="mini-player__content">
        <div class="mini-player__song-info">
          <img
            [src]="currentSong()?.coverUrl"
            [alt]="currentSong()?.title"
            class="mini-player__cover"
          />
          <div class="mini-player__text">
            <span class="mini-player__title">{{ currentSong()?.title }}</span>
            <span class="mini-player__artist">{{ currentSong()?.artist }}</span>
          </div>
        </div>

        <div class="mini-player__controls">
          <ui-button variant="ghost" size="sm" (onClick)="previousTrack()">
            ⏮
          </ui-button>
          <ui-button
            variant="primary"
            size="sm"
            (onClick)="togglePlayPause()"
            class="mini-play-btn"
          >
            {{ isPlaying() ? '⏸' : '▶' }}
          </ui-button>
          <ui-button variant="ghost" size="sm" (onClick)="nextTrack()">
            ⏭
          </ui-button>
        </div>

        <div class="mini-player__actions">
          <ui-button variant="ghost" size="sm" (onClick)="toggleFavorite()">
            ♥
          </ui-button>
          <ui-button variant="ghost" size="sm" (onClick)="openFullPlayer()">
            ⬆
          </ui-button>
        </div>
      </div>

      <div class="mini-player__progress">
        <div
          class="mini-progress-fill"
          [style.width.%]="progressPercentage()"
        ></div>
      </div>
    </div>
    }
  `,
  styleUrls: ['./mini-player.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MiniPlayerComponent {
  private playerService = inject(PlayerService);

  currentSong = computed(() => this.playerService.currentSong());
  isPlaying = computed(() => this.playerService.isPlaying());
  isPlayerVisible = computed(() => this.playerService.isPlayerVisible());
  progressPercentage = computed(() => this.playerService.progressPercentage());

  togglePlayPause(): void {
    this.playerService.togglePlayPause();
  }

  previousTrack(): void {
    console.log('Previous track');
  }

  nextTrack(): void {
    console.log('Next track');
  }

  toggleFavorite(): void {
    console.log('Toggle favorite');
  }

  openFullPlayer(): void {
    this.playerService.showPlayer();
  }
}
