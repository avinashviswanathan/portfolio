import { Injectable, signal, effect, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type ThemeMode = 'dark' | 'light';

const THEME_COLORS: Record<ThemeMode, { bg: string; fg: string }> = {
  dark: { bg: '#05070b', fg: '#f4f7fb' },
  light: { bg: '#f5f7fb', fg: '#0b1220' },
};

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly storageKey = 'av-portfolio-theme';

  readonly theme = signal<ThemeMode>('dark');

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      const stored = localStorage.getItem(this.storageKey) as ThemeMode | null;
      const initial: ThemeMode = stored === 'light' || stored === 'dark' ? stored : 'dark';
      this.theme.set(initial);
      this.apply(initial);
    }

    effect(() => {
      const mode = this.theme();
      if (isPlatformBrowser(this.platformId)) {
        this.apply(mode);
        localStorage.setItem(this.storageKey, mode);
      }
    });
  }

  toggle(): void {
    this.theme.update((t) => (t === 'dark' ? 'light' : 'dark'));
  }

  set(mode: ThemeMode): void {
    this.theme.set(mode);
  }

  private apply(mode: ThemeMode): void {
    const root = document.documentElement;
    const body = document.body;
    const colors = THEME_COLORS[mode];

    root.setAttribute('data-theme', mode);
    body.setAttribute('data-theme', mode);
    root.classList.toggle('theme-light', mode === 'light');
    root.classList.toggle('theme-dark', mode === 'dark');
    body.classList.toggle('theme-light', mode === 'light');
    body.classList.toggle('theme-dark', mode === 'dark');

    // Inline styles beat Material's always-dark system tokens on mobile WebKit
    root.style.colorScheme = mode;
    root.style.backgroundColor = colors.bg;
    body.style.backgroundColor = colors.bg;
    body.style.color = colors.fg;

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    themeMeta?.setAttribute('content', colors.bg);
  }
}
