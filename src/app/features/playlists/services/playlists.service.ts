import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ApiService } from '../../../core/services/api.service';
import {
  Playlist,
  CreatePlaylistRequest,
  AddSongToPlaylistRequest,
  RemoveSongFromPlaylistRequest,
} from '../models/playlist.model';

@Injectable({
  providedIn: 'root',
})
export class PlaylistsService {
  private apiService = inject(ApiService);
  private readonly baseEndpoint = '/playlists';

  /**
   * Obtener todas las playlists del usuario
   */
  getUserPlaylists(): Observable<Playlist[]> {
    // TODO: Implementar cuando tengamos backend
    return of([]);
  }

  /**
   * Obtener una playlist por ID
   */
  getPlaylistById(id: string): Observable<Playlist> {
    // TODO: Implementar cuando tengamos backend
    return of({} as Playlist);
  }

  /**
   * Crear una nueva playlist
   */
  createPlaylist(playlistData: CreatePlaylistRequest): Observable<Playlist> {
    // TODO: Implementar cuando tengamos backend
    return of({} as Playlist);
  }

  /**
   * Agregar una canción a una playlist
   */
  addSongToPlaylist(playlistId: string, songId: string): Observable<Playlist> {
    // TODO: Implementar cuando tengamos backend
    return of({} as Playlist);
  }

  /**
   * Eliminar una canción de una playlist
   */
  removeSongFromPlaylist(
    playlistId: string,
    songId: string
  ): Observable<Playlist> {
    // TODO: Implementar cuando tengamos backend
    return of({} as Playlist);
  }

  /**
   * Actualizar una playlist
   */
  updatePlaylist(
    id: string,
    playlistData: Partial<CreatePlaylistRequest>
  ): Observable<Playlist> {
    // TODO: Implementar cuando tengamos backend
    return of({} as Playlist);
  }

  /**
   * Eliminar una playlist
   */
  deletePlaylist(id: string): Observable<void> {
    // TODO: Implementar cuando tengamos backend
    return of(void 0);
  }
}
