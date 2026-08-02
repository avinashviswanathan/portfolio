import { Component, signal } from '@angular/core';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SKILL_CATEGORIES } from '../../data/portfolio.data';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [SectionHeaderComponent, RevealDirective],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
})
export class SkillsComponent {
  readonly categories = SKILL_CATEGORIES;
  readonly active = signal(SKILL_CATEGORIES[0].title);

  setActive(title: string): void {
    this.active.set(title);
  }

  get activeSkills() {
    return this.categories.find((c) => c.title === this.active())?.skills ?? [];
  }
}
