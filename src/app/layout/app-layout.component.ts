import {
  Component,
  signal,
  computed,
  ChangeDetectionStrategy,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { MusicPlayerComponent, MiniPlayerComponent } from '../shared/shared';
import { PlayerService } from '../core/services/player.service';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    NavbarComponent,
    MusicPlayerComponent,
    MiniPlayerComponent,
  ],
  template: `
    <div class="app-layout">
      <app-navbar />
      <main class="app-main">
        <router-outlet />
      </main>
      @if (isPlayerVisible()) {
      <app-music-player />
      }
      <app-mini-player />
    </div>
  `,
  styleUrls: ['./app-layout.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppLayoutComponent {
  private playerService = inject(PlayerService);

  isPlayerVisible = computed(() => this.playerService.isPlayerVisible());
}
