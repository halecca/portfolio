import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { icons } from '../../content/icons';

/** One technology: its brand mark when a free one exists, a monogram when not. */
@Component({
  selector: 'app-tech-chip',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (mark(); as icon) {
      <svg viewBox="0 0 24 24" role="img" [attr.aria-label]="icon.title">
        <path [attr.d]="icon.path" />
      </svg>
    } @else {
      <span class="mono" aria-hidden="true">{{ name().charAt(0) }}</span>
    }
    <span class="label">{{ name() }}</span>
  `,
  styleUrl: './tech-chip.css',
})
export class TechChip {
  readonly name = input.required<string>();
  readonly icon = input<string>();

  protected readonly mark = computed(() => {
    const key = this.icon();
    return key ? icons[key] : undefined;
  });
}
