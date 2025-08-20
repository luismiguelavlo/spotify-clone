import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  ApiResponse,
  ApiConfig,
  PaginatedResponse,
} from '../models/api-response.model';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private http = inject(HttpClient);

  private readonly baseUrl = 'https://api.spotifyclone.com'; // Cambiar por tu API real
  private readonly defaultHeaders = {
    'Content-Type': 'application/json',
  };

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('auth_token');
    return new HttpHeaders({
      ...this.defaultHeaders,
      ...(token && { Authorization: `Bearer ${token}` }),
    });
  }

  get<T>(
    endpoint: string,
    params?: Record<string, any>
  ): Observable<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;
    const httpParams = params
      ? new HttpParams({ fromObject: params })
      : undefined;

    return this.http.get<ApiResponse<T>>(url, {
      headers: this.getAuthHeaders(),
      params: httpParams,
    });
  }

  post<T>(endpoint: string, data: any): Observable<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;

    return this.http.post<ApiResponse<T>>(url, data, {
      headers: this.getAuthHeaders(),
    });
  }

  put<T>(endpoint: string, data: any): Observable<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;

    return this.http.put<ApiResponse<T>>(url, data, {
      headers: this.getAuthHeaders(),
    });
  }

  patch<T>(endpoint: string, data: any): Observable<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;

    return this.http.patch<ApiResponse<T>>(url, data, {
      headers: this.getAuthHeaders(),
    });
  }

  delete<T>(endpoint: string): Observable<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;

    return this.http.delete<ApiResponse<T>>(url, {
      headers: this.getAuthHeaders(),
    });
  }

  getPaginated<T>(
    endpoint: string,
    page: number = 1,
    limit: number = 10,
    params?: Record<string, any>
  ): Observable<PaginatedResponse<T>> {
    const paginationParams = {
      page: page.toString(),
      limit: limit.toString(),
      ...params,
    };

    return this.http.get<PaginatedResponse<T>>(`${this.baseUrl}${endpoint}`, {
      headers: this.getAuthHeaders(),
      params: new HttpParams({ fromObject: paginationParams }),
    });
  }

  uploadFile<T>(
    endpoint: string,
    file: File,
    fieldName: string = 'file'
  ): Observable<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;
    const formData = new FormData();
    formData.append(fieldName, file);

    return this.http.post<ApiResponse<T>>(url, formData, {
      headers: new HttpHeaders({
        Authorization: `Bearer ${localStorage.getItem('auth_token')}`,
      }),
    });
  }
}
