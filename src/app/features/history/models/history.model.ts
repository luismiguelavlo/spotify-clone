export interface PlayHistory {
  id: string;
  userId: string;
  songId: string;
  playedAt: Date;
  song: Song; // Referencia a la canción completa
}

export interface PlayHistoryResponse {
  history: PlayHistory[];
  totalCount: number;
  hasMore: boolean;
}

export interface PlayHistoryParams {
  limit?: number;
  offset?: number;
  startDate?: Date;
  endDate?: Date;
}

// Importar el modelo de Song
import { Song } from '../../songs/models/song.model';
