import { Component, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { PROJECTS, ProjectCaseStudy, PROFILE } from '../../data/portfolio.data';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [RouterLink, MatIconModule],
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.scss',
})
export class ProjectDetailComponent implements OnInit {
  readonly profile = PROFILE;
  project?: ProjectCaseStudy;

  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);
  private readonly platformId = inject(PLATFORM_ID);

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.project = PROJECTS.find((p) => p.id === id);

    if (this.project) {
      this.seo.update({
        title: `${this.project.title} | ${PROFILE.name}`,
        description: this.project.shortDescription,
        path: `/projects/${this.project.id}`,
      });
    } else {
      this.seo.update({
        title: `Case Study Not Found | ${PROFILE.name}`,
        description: 'The requested case study could not be found.',
        path: '/projects',
      });
    }

    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}
