import {
  Component,
  Output,
  EventEmitter,
  signal,
  ChangeDetectionStrategy,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="search-bar">
      <div class="search-bar__input-wrapper">
        <svg class="search-bar__icon" viewBox="0 0 24 24" fill="none">
          <path
            d="M21 21L16.514 16.506L21 21ZM19 10.5C19 15.194 15.194 19 10.5 19C5.806 19 2 15.194 2 10.5C2 5.806 5.806 2 10.5 2C15.194 2 19 5.806 19 10.5Z"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
        <input
          type="text"
          class="search-bar__input"
          placeholder="Buscar canciones, artistas o álbumes..."
          [(ngModel)]="searchTerm"
          (input)="onSearch()"
          (keyup.enter)="onSearchEnter()"
        />
        @if (searchTerm) {
          <button
            class="search-bar__clear"
            (click)="clearSearch()"
            type="button"
          >
            ✕
          </button>
        }
      </div>
      
      @if (showFilters()) {
        <div class="search-bar__filters">
          <select class="search-bar__filter" [(ngModel)]="selectedGenre" (change)="onFilterChange()">
            <option value="">Todos los géneros</option>
            <option value="pop">Pop</option>
            <option value="rock">Rock</option>
            <option value="hip-hop">Hip Hop</option>
            <option value="electronic">Electronic</option>
            <option value="jazz">Jazz</option>
            <option value="classical">Classical</option>
          </select>
          
          <select class="search-bar__filter" [(ngModel)]="selectedSort" (change)="onFilterChange()">
            <option value="relevance">Relevancia</option>
            <option value="title">Título</option>
            <option value="artist">Artista</option>
            <option value="duration">Duración</option>
            <option value="plays">Reproducciones</option>
          </select>
        </div>
      }
      
      <button
        class="search-bar__toggle-filters"
        (click)="toggleFilters()"
        type="button"
      >
        {{ showFilters() ? 'Ocultar' : 'Mostrar' }} filtros
      </button>
    </div>
  `,
  styleUrls: ['./search-bar.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchBarComponent {
  @Output() search = new EventEmitter<string>();
  @Output() filterChange = new EventEmitter<{ genre: string; sort: string }>();

  searchTerm = '';
  selectedGenre = '';
  selectedSort = 'relevance';
  showFilters = signal(false);

  onSearch(): void {
    this.search.emit(this.searchTerm);
  }

  onSearchEnter(): void {
    this.search.emit(this.searchTerm);
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.search.emit('');
  }

  toggleFilters(): void {
    this.showFilters.update(current => !current);
  }

  onFilterChange(): void {
    this.filterChange.emit({
      genre: this.selectedGenre,
      sort: this.selectedSort,
    });
  }
}
