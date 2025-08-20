import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ApiService } from '../../../core/services/api.service';
import {
  PlayHistory,
  PlayHistoryResponse,
  PlayHistoryParams,
} from '../models/history.model';

@Injectable({
  providedIn: 'root',
})
export class HistoryService {
  private apiService = inject(ApiService);
  private readonly baseEndpoint = '/history';

  /**
   * Obtener el historial de reproducción del usuario
   */
  getUserHistory(params?: PlayHistoryParams): Observable<PlayHistoryResponse> {
    // TODO: Implementar cuando tengamos backend
    return of({ history: [], totalCount: 0, hasMore: false });
  }

  /**
   * Obtener el historial paginado
   */
  getHistoryPaginated(
    page: number = 1,
    limit: number = 20
  ): Observable<PlayHistoryResponse> {
    // TODO: Implementar cuando tengamos backend
    return of({ history: [], totalCount: 0, hasMore: false });
  }

  /**
   * Obtener historial por rango de fechas
   */
  getHistoryByDateRange(
    startDate: Date,
    endDate: Date
  ): Observable<PlayHistoryResponse> {
    // TODO: Implementar cuando tengamos backend
    return of({ history: [], totalCount: 0, hasMore: false });
  }

  /**
   * Limpiar el historial de reproducción
   */
  clearHistory(): Observable<void> {
    // TODO: Implementar cuando tengamos backend
    return of(void 0);
  }

  /**
   * Eliminar una entrada específica del historial
   */
  removeHistoryEntry(entryId: string): Observable<void> {
    // TODO: Implementar cuando tengamos backend
    return of(void 0);
  }
}
