export interface Playlist {
  id: string;
  name: string;
  description?: string;
  userId: string;
  isPublic: boolean;
  coverUrl?: string;
  songCount: number;
  totalDuration: number; // en segundos
  createdAt: Date;
  updatedAt: Date;
  songs: PlaylistSong[];
}

export interface PlaylistSong {
  id: string;
  songId: string;
  playlistId: string;
  addedAt: Date;
  song: Song; // Referencia a la canción completa
}

export interface CreatePlaylistRequest {
  name: string;
  description?: string;
  isPublic?: boolean;
  coverUrl?: string;
}

export interface AddSongToPlaylistRequest {
  songId: string;
  playlistId: string;
}

export interface RemoveSongFromPlaylistRequest {
  songId: string;
  playlistId: string;
}

// Importar el modelo de Song
import { Song } from '../../songs/models/song.model';
