import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-section-header',
  standalone: true,
  template: `
    <div class="section-header">
      @if (eyebrow) {
        <p class="section-header__eyebrow">{{ eyebrow }}</p>
      }
      <h2 class="section-header__title">{{ title }}</h2>
      @if (subtitle) {
        <p class="section-header__subtitle">{{ subtitle }}</p>
      }
    </div>
  `,
  styles: [
    `
      .section-header {
        max-width: 720px;
        margin-bottom: clamp(2rem, 4vw, 3rem);
      }
      .section-header__eyebrow {
        color: var(--accent-soft);
        font-weight: 700;
        font-size: 0.85rem;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        margin-bottom: 0.85rem;
      }
      .section-header__title {
        font-size: clamp(1.9rem, 4vw, 2.8rem);
        margin-bottom: 0.85rem;
      }
      .section-header__subtitle {
        color: var(--text-secondary);
        font-size: 1.05rem;
      }
    `,
  ],
})
export class SectionHeaderComponent {
  @Input({ required: true }) title!: string;
  @Input() eyebrow = '';
  @Input() subtitle = '';
}
