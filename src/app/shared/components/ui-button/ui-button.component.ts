import {
  Component,
  Input,
  Output,
  EventEmitter,
  signal,
  computed,
  ChangeDetectionStrategy,
} from '@angular/core';
import { CommonModule } from '@angular/common';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'ui-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button
      [class]="buttonClasses()"
      [disabled]="disabled() || loading"
      (click)="onClick.emit($event)"
      type="button"
    >
      @if (loading) {
      <div class="spinner"></div>
      }
      <ng-content></ng-content>
    </button>
  `,
  styleUrls: ['./ui-button.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UiButtonComponent {
  @Input() variant: ButtonVariant = 'primary';
  @Input() size: ButtonSize = 'md';
  @Input() disabled = signal(false);
  @Input() loading: boolean = false;
  @Input() fullWidth = signal(false);

  @Output() onClick = new EventEmitter<MouseEvent>();

  buttonClasses = computed(() => {
    const baseClasses = 'ui-button';
    const variantClass = `ui-button--${this.variant}`;
    const sizeClass = `ui-button--${this.size}`;
    const widthClass = this.fullWidth() ? 'ui-button--full-width' : '';
    const loadingClass = this.loading ? 'ui-button--loading' : '';
    const disabledClass = this.disabled() ? 'ui-button--disabled' : '';

    return [
      baseClasses,
      variantClass,
      sizeClass,
      widthClass,
      loadingClass,
      disabledClass,
    ]
      .filter(Boolean)
      .join(' ');
  });
}
