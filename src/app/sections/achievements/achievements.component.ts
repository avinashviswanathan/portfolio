import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { ACHIEVEMENTS } from '../../data/portfolio.data';

@Component({
  selector: 'app-achievements',
  standalone: true,
  imports: [MatIconModule, SectionHeaderComponent, RevealDirective],
  templateUrl: './achievements.component.html',
  styleUrl: './achievements.component.scss',
})
export class AchievementsComponent {
  readonly achievements = ACHIEVEMENTS;
}
