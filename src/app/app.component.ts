import { Component, OnInit, inject } from '@angular/core';
import { ChildrenOutletContexts, RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { routeFadeAnimation } from './shared/animations/animations';
import { ThemeService } from './core/services/theme.service';
import { SeoService } from './core/services/seo.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  animations: [routeFadeAnimation],
})
export class AppComponent implements OnInit {
  private readonly contexts = inject(ChildrenOutletContexts);
  private readonly theme = inject(ThemeService);
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.theme.theme();
    this.seo.setDefault();
  }

  getRouteAnimation(): string {
    return this.contexts.getContext('primary')?.route?.snapshot?.data?.['animation'] ?? '';
  }
}
