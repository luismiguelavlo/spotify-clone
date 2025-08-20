import {
  Component,
  Input,
  signal,
  computed,
  ChangeDetectionStrategy,
} from '@angular/core';
import { CommonModule } from '@angular/common';

export type CardVariant = 'default' | 'elevated' | 'outlined';

@Component({
  selector: 'ui-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="cardClasses()">
      @if (imageUrl) {
      <div class="ui-card__image">
        <img 
          [src]="imageUrl" 
          [alt]="imageAlt" 
          (error)="onImageError($event)"
          (load)="onImageLoad()"
          [class]="imageLoaded() ? 'loaded' : 'loading'"
        />
      </div>
      }
      <div class="ui-card__content">
        <ng-content></ng-content>
      </div>
      @if (hasActions) {
      <div class="ui-card__actions">
        <ng-content select="[card-actions]"></ng-content>
      </div>
      }
    </div>
  `,
  styleUrls: ['./ui-card.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UiCardComponent {
  @Input() variant: CardVariant = 'default';
  @Input() imageUrl: string | null = null;
  @Input() imageAlt: string = '';
  @Input() hasActions: boolean = false;

  private imageLoadedSignal = signal(false);

  cardClasses = computed(() => {
    const baseClasses = 'ui-card';
    const variantClass = `ui-card--${this.variant}`;
    const hasImageClass = this.imageUrl ? 'ui-card--has-image' : '';

    return [baseClasses, variantClass, hasImageClass].filter(Boolean).join(' ');
  });

  imageLoaded = computed(() => this.imageLoadedSignal());

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = 'https://via.placeholder.com/300x300/1db954/ffffff?text=Playlist';
    this.imageLoadedSignal.set(true);
  }

  onImageLoad(): void {
    this.imageLoadedSignal.set(true);
  }
}
