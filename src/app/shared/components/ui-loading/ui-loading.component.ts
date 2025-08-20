import {
  Component,
  Input,
  signal,
  computed,
  ChangeDetectionStrategy,
} from '@angular/core';
import { CommonModule } from '@angular/common';

export type LoadingSize = 'sm' | 'md' | 'lg';
export type LoadingVariant = 'spinner' | 'dots' | 'pulse';

@Component({
  selector: 'ui-loading',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (variant === 'spinner') {
    <div [class]="loadingClasses()">
      <div class="ui-loading__spinner"></div>
      @if (message) {
      <p class="ui-loading__message">{{ message }}</p>
      }
    </div>
    } @if (variant === 'dots') {
    <div [class]="loadingClasses()">
      <div class="ui-loading__dots">
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
      </div>
      @if (message) {
      <p class="ui-loading__message">{{ message }}</p>
      }
    </div>
    } @if (variant === 'pulse') {
    <div [class]="loadingClasses()">
      <div class="ui-loading__pulse"></div>
      @if (message) {
      <p class="ui-loading__message">{{ message }}</p>
      }
    </div>
    }
  `,
  styleUrls: ['./ui-loading.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UiLoadingComponent {
  @Input() size: LoadingSize = 'md';
  @Input() variant: LoadingVariant = 'spinner';
  private variantSignal = signal<LoadingVariant>('spinner');
  @Input() message: string = '';
  @Input() fullScreen = signal(false);

  loadingClasses = computed(() => {
    const baseClasses = 'ui-loading';
    const sizeClass = `ui-loading--${this.size}`;
    const fullScreenClass = this.fullScreen() ? 'ui-loading--full-screen' : '';

    return [baseClasses, sizeClass, fullScreenClass].filter(Boolean).join(' ');
  });
}
