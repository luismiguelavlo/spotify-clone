import {
  Component,
  signal,
  computed,
  ChangeDetectionStrategy,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  UiButtonComponent,
  UiLoadingComponent,
} from '../../../../shared/shared';
import { SongCardComponent } from '../../components/song-card/song-card.component';
import { SearchBarComponent } from '../../components/search-bar/search-bar.component';
import { Song } from '../../models/song.model';
import { SongsService } from '../../services/songs.service';

@Component({
  selector: 'app-song-list',
  standalone: true,
  imports: [
    CommonModule,
    UiButtonComponent,
    UiLoadingComponent,
    SongCardComponent,
    SearchBarComponent,
  ],
  template: `
    <div class="song-list-page">
      <header class="song-list-header">
        <h1 class="song-list-title">Descubre música</h1>
        <p class="song-list-subtitle">
          Explora millones de canciones y encuentra tu próxima favorita
        </p>
      </header>

      <div class="song-list-content">
        <app-search-bar
          (search)="onSearch($event)"
          (filterChange)="onFilterChange($event)"
        />

        @if (isLoading()) {
        <div class="song-list-loading">
          <ui-loading variant="dots" [message]="'Cargando canciones...'" />
        </div>
        } @else {
        <div class="song-list-grid">
          @for (song of filteredSongs(); track song.id) {
          <app-song-card
            [song]="song"
            [isPlaying]="currentlyPlaying() === song.id"
            [isLoading]="loadingSong() === song.id"
            (play)="onPlaySong($event)"
            (addToPlaylist)="onAddToPlaylist($event)"
            (toggleFavorite)="onToggleFavorite($event)"
          />
          }
        </div>

        @if (filteredSongs().length === 0) {
        <div class="song-list-empty">
          <div class="empty-state">
            <h3>No se encontraron canciones</h3>
            <p>Intenta ajustar tus filtros de búsqueda</p>
            <ui-button variant="outline" (onClick)="clearFilters()">
              Limpiar filtros
            </ui-button>
          </div>
        </div>
        } }
      </div>
    </div>
  `,
  styleUrls: ['./song-list.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SongListComponent {
  private router = inject(Router);
  private songsService = inject(SongsService);

  // Signals para el estado
  isLoading = signal(true);
  loadingSong = signal<string | null>(null);
  currentlyPlaying = signal<string | null>(null);
  searchTerm = signal('');
  selectedGenre = signal('');
  selectedSort = signal('relevance');

  // Canciones cargadas desde el servicio
  songs = signal<Song[]>([]);

  constructor() {
    this.loadSongs();
  }

  private loadSongs(): void {
    this.songsService.getSongs().subscribe({
      next: (songs) => {
        this.songs.set(songs);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Error loading songs:', error);
        this.isLoading.set(false);
      },
    });
  }

  // Computed para filtrar y ordenar canciones
  filteredSongs = computed(() => {
    let filtered = this.songs();

    // Filtrar por término de búsqueda
    if (this.searchTerm()) {
      const term = this.searchTerm().toLowerCase();
      filtered = filtered.filter(
        (song) =>
          song.title.toLowerCase().includes(term) ||
          song.artist.toLowerCase().includes(term) ||
          song.album?.toLowerCase().includes(term)
      );
    }

    // Filtrar por género
    if (this.selectedGenre()) {
      filtered = filtered.filter((song) => song.genre === this.selectedGenre());
    }

    // Ordenar
    switch (this.selectedSort()) {
      case 'title':
        filtered = [...filtered].sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'artist':
        filtered = [...filtered].sort((a, b) =>
          a.artist.localeCompare(b.artist)
        );
        break;
      case 'duration':
        filtered = [...filtered].sort((a, b) => a.duration - b.duration);
        break;
      case 'plays':
        filtered = [...filtered].sort((a, b) => b.playCount - a.playCount);
        break;
      default:
        // Relevancia (mantener orden original)
        break;
    }

    return filtered;
  });

  onSearch(term: string): void {
    this.searchTerm.set(term);
    this.loadSongsWithFilters();
  }

  onFilterChange(filters: { genre: string; sort: string }): void {
    this.selectedGenre.set(filters.genre);
    this.selectedSort.set(filters.sort);
    this.loadSongsWithFilters();
  }

  private loadSongsWithFilters(): void {
    this.isLoading.set(true);

    const params = {
      search: this.searchTerm() || undefined,
      genre: this.selectedGenre() || undefined,
    };

    this.songsService.getSongs(params).subscribe({
      next: (songs) => {
        this.songs.set(songs);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Error loading songs:', error);
        this.isLoading.set(false);
      },
    });
  }

  onPlaySong(song: Song): void {
    this.loadingSong.set(song.id);

    // Registrar reproducción en el servicio
    this.songsService.playSong(song.id).subscribe({
      next: (response) => {
        this.currentlyPlaying.set(song.id);
        this.loadingSong.set(null);

        // Actualizar el contador de reproducciones en la lista local
        this.songs.update((songs) =>
          songs.map((s) =>
            s.id === song.id ? { ...s, playCount: response.playCount } : s
          )
        );
      },
      error: (error) => {
        console.error('Error playing song:', error);
        this.loadingSong.set(null);
      },
    });
  }

  onAddToPlaylist(song: Song): void {
    // TODO: Implementar lógica para agregar a playlist
    console.log('Agregar a playlist:', song);
  }

  onToggleFavorite(song: Song): void {
    // TODO: Implementar lógica para favoritos
    console.log('Toggle favorite:', song);
  }

  clearFilters(): void {
    this.searchTerm.set('');
    this.selectedGenre.set('');
    this.selectedSort.set('relevance');
    this.loadSongs(); // Recargar todas las canciones sin filtros
  }
}
