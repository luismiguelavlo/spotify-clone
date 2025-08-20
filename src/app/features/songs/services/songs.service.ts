import { Injectable, inject } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiService } from '../../../core/services/api.service';
import {
  Song,
  SongSearchParams,
  SongPlayRequest,
  SongPlayResponse,
} from '../models/song.model';

@Injectable({
  providedIn: 'root',
})
export class SongsService {
  private apiService = inject(ApiService);
  private readonly baseEndpoint = '/songs';

  // Datos mock para desarrollo sin backend
  private mockSongs: Song[] = [
    {
      id: '1',
      title: 'Future Blast Remastered',
      artist: 'Electronic Vibes',
      album: 'Digital Dreams',
      duration: 180,
      genre: 'electronic',
      releaseYear: 2024,
      coverUrl:
        'https://img.myloview.pl/plakaty/anime-girl-with-headset-vibe-to-music-cyberpunk-steampunk-sci-fi-fantasy-700-337065503.jpg',
      playCount: 1250,
      isExplicit: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '2',
      title: 'Midnight Groove',
      artist: 'Jazz Collective',
      album: 'Smooth Nights',
      duration: 245,
      genre: 'jazz',
      releaseYear: 2023,
      coverUrl:
        'https://img.myloview.pl/plakaty/anime-girl-with-headset-vibe-to-music-cyberpunk-steampunk-sci-fi-fantasy-700-337065503.jpg',
      playCount: 890,
      isExplicit: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '3',
      title: 'Rock Anthem',
      artist: 'Thunder Band',
      album: 'Power & Glory',
      duration: 198,
      genre: 'rock',
      releaseYear: 2024,
      coverUrl:
        'https://img.myloview.pl/plakaty/anime-girl-with-headset-vibe-to-music-cyberpunk-steampunk-sci-fi-fantasy-700-337065503.jpg',
      playCount: 2100,
      isExplicit: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '4',
      title: 'Pop Sensation',
      artist: 'Star Power',
      album: 'Chart Toppers',
      duration: 165,
      genre: 'pop',
      releaseYear: 2024,
      coverUrl:
        'https://img.myloview.pl/plakaty/anime-girl-with-headset-vibe-to-music-cyberpunk-steampunk-sci-fi-fantasy-700-337065503.jpg',
      playCount: 3400,
      isExplicit: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '5',
      title: 'Hip Hop Flow',
      artist: 'Urban Beats',
      album: 'Street Poetry',
      duration: 220,
      genre: 'hip-hop',
      releaseYear: 2023,
      coverUrl:
        'https://img.myloview.pl/plakaty/anime-girl-with-headset-vibe-to-music-cyberpunk-steampunk-sci-fi-fantasy-700-337065503.jpg',
      playCount: 1800,
      isExplicit: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '6',
      title: 'Classical Harmony',
      artist: 'Symphony Orchestra',
      album: 'Timeless Classics',
      duration: 320,
      genre: 'classical',
      releaseYear: 2022,
      coverUrl:
        'https://img.myloview.pl/plakaty/anime-girl-with-headset-vibe-to-music-cyberpunk-steampunk-sci-fi-fantasy-700-337065503.jpg',
      playCount: 650,
      isExplicit: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '7',
      title: 'Summer Vibes',
      artist: 'Tropical House',
      album: 'Beach Party',
      duration: 190,
      genre: 'electronic',
      releaseYear: 2024,
      coverUrl:
        'https://img.myloview.pl/plakaty/anime-girl-with-headset-vibe-to-music-cyberpunk-steampunk-sci-fi-fantasy-700-337065503.jpg',
      playCount: 920,
      isExplicit: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '8',
      title: 'Blues Night',
      artist: 'Delta Kings',
      album: 'Mississippi Soul',
      duration: 280,
      genre: 'jazz',
      releaseYear: 2023,
      coverUrl:
        'https://img.myloview.pl/plakaty/anime-girl-with-headset-vibe-to-music-cyberpunk-steampunk-sci-fi-fantasy-700-337065503.jpg',
      playCount: 1100,
      isExplicit: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  /**
   * Obtener todas las canciones
   */
  getSongs(params?: SongSearchParams): Observable<Song[]> {
    let filteredSongs = [...this.mockSongs];

    // Aplicar filtros si existen
    if (params?.search) {
      const searchTerm = params.search.toLowerCase();
      filteredSongs = filteredSongs.filter(
        (song) =>
          song.title.toLowerCase().includes(searchTerm) ||
          song.artist.toLowerCase().includes(searchTerm) ||
          song.album?.toLowerCase().includes(searchTerm)
      );
    }

    if (params?.genre) {
      filteredSongs = filteredSongs.filter(
        (song) => song.genre === params.genre
      );
    }

    if (params?.artist) {
      filteredSongs = filteredSongs.filter((song) =>
        song.artist.toLowerCase().includes(params.artist!.toLowerCase())
      );
    }

    // Simular delay de red
    return of(filteredSongs).pipe(delay(500));
  }

  /**
   * Obtener una canción por ID
   */
  getSongById(id: string): Observable<Song> {
    const song = this.mockSongs.find((s) => s.id === id);
    if (!song) {
      throw new Error(`Song with id ${id} not found`);
    }
    // Simular delay de red
    return of(song).pipe(delay(300));
  }

  /**
   * Buscar canciones por término
   */
  searchSongs(searchTerm: string): Observable<Song[]> {
    return this.getSongs({ search: searchTerm });
  }

  /**
   * Registrar reproducción de una canción
   */
  playSong(songId: string): Observable<SongPlayResponse> {
    const song = this.mockSongs.find((s) => s.id === songId);
    if (!song) {
      throw new Error(`Song with id ${songId} not found`);
    }

    // Incrementar contador de reproducciones
    song.playCount++;

    const response: SongPlayResponse = {
      success: true,
      playCount: song.playCount,
      message: 'Reproducción registrada exitosamente',
    };

    // Simular delay de red
    return of(response).pipe(delay(200));
  }

  /**
   * Obtener canciones por género
   */
  getSongsByGenre(genre: string): Observable<Song[]> {
    return this.getSongs({ genre });
  }

  /**
   * Obtener canciones por artista
   */
  getSongsByArtist(artist: string): Observable<Song[]> {
    return this.getSongs({ artist });
  }
}
