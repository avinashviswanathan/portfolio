import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { CERTIFICATIONS } from '../../data/portfolio.data';

@Component({
  selector: 'app-certifications',
  standalone: true,
  imports: [MatIconModule, SectionHeaderComponent, RevealDirective],
  templateUrl: './certifications.component.html',
  styleUrl: './certifications.component.scss',
})
export class CertificationsComponent {
  readonly certifications = CERTIFICATIONS;
}
