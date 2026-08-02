import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { PROFILE } from '../../data/portfolio.data';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  setDefault(): void {
    this.update({
      title: `${PROFILE.name} | ${PROFILE.role}`,
      description: PROFILE.summary.replace(/\s+/g, ' ').trim().slice(0, 160),
      path: '/',
    });
  }

  update(options: { title: string; description: string; path?: string }): void {
    const url = `https://avinashviswanathan.dev${options.path ?? '/'}`;
    this.title.setTitle(options.title);
    this.meta.updateTag({ name: 'description', content: options.description });
    this.meta.updateTag({ name: 'author', content: PROFILE.name });
    this.meta.updateTag({
      name: 'keywords',
      content:
        'Senior Frontend Developer, Angular Developer, Micro Frontend, TypeScript, RxJS, Frontend Architect, UI Engineer',
    });
    this.meta.updateTag({ property: 'og:title', content: options.title });
    this.meta.updateTag({ property: 'og:description', content: options.description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: options.title });
    this.meta.updateTag({ name: 'twitter:description', content: options.description });
    this.meta.updateTag({ name: 'robots', content: 'index, follow' });
  }
}
