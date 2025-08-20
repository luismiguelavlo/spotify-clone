export interface Song {
  id: string;
  title: string;
  artist: string;
  album?: string;
  duration: number; // en segundos
  genre?: string;
  releaseYear?: number;
  coverUrl?: string;
  audioUrl?: string;
  playCount: number;
  isExplicit?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface SongSearchParams {
  search?: string;
  genre?: string;
  artist?: string;
  limit?: number;
  offset?: number;
}

export interface SongPlayRequest {
  songId: string;
  userId: string;
  playedAt: Date;
}

export interface SongPlayResponse {
  success: boolean;
  playCount: number;
  message?: string;
}
