import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { PROJECT_CATEGORIES, PROJECTS } from '../../data/portfolio.data';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [RouterLink, MatIconModule, SectionHeaderComponent, RevealDirective],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  readonly categories = PROJECT_CATEGORIES;
  readonly activeCategory = signal<(typeof PROJECT_CATEGORIES)[number]>('All');

  readonly filtered = computed(() => {
    const category = this.activeCategory();
    if (category === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === category);
  });

  setCategory(category: (typeof PROJECT_CATEGORIES)[number]): void {
    this.activeCategory.set(category);
  }
}
