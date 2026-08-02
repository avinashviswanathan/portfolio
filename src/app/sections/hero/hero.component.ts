import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { ParticlesComponent } from '../../shared/components/particles/particles.component';
import { PROFILE, STATS } from '../../data/portfolio.data';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [MatIconModule, ParticlesComponent],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('statsEl') statsEl?: ElementRef<HTMLElement>;

  readonly profile = PROFILE;
  readonly stats = STATS;
  readonly typedText = signal('');
  readonly animatedStats = signal(STATS.map(() => 0));

  private readonly platformId = inject(PLATFORM_ID);
  private roleIndex = 0;
  private charIndex = 0;
  private deleting = false;
  private typeTimer?: ReturnType<typeof setTimeout>;
  private statsStarted = false;
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      this.typedText.set(this.profile.taglineRoles[0]);
      this.animatedStats.set(STATS.map((s) => s.value));
      return;
    }
    this.typeLoop();
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId) || !this.statsEl) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.animatedStats.set(STATS.map((s) => s.value));
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          this.observer?.disconnect();
          this.animateStats();
        }
      },
      { threshold: 0.2 }
    );
    this.observer.observe(this.statsEl.nativeElement);

    // Fallback if the observer never fires (some browsers / layouts)
    setTimeout(() => this.animateStats(), 1200);
  }

  ngOnDestroy(): void {
    clearTimeout(this.typeTimer);
    this.observer?.disconnect();
  }

  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  private typeLoop(): void {
    const roles = this.profile.taglineRoles;
    const current = roles[this.roleIndex];

    if (!this.deleting) {
      this.charIndex += 1;
      this.typedText.set(current.slice(0, this.charIndex));
      if (this.charIndex === current.length) {
        this.deleting = true;
        this.typeTimer = setTimeout(() => this.typeLoop(), 1600);
        return;
      }
    } else {
      this.charIndex -= 1;
      this.typedText.set(current.slice(0, this.charIndex));
      if (this.charIndex === 0) {
        this.deleting = false;
        this.roleIndex = (this.roleIndex + 1) % roles.length;
      }
    }

    const delay = this.deleting ? 36 : 70;
    this.typeTimer = setTimeout(() => this.typeLoop(), delay);
  }

  private animateStats(): void {
    if (this.statsStarted) return;
    this.statsStarted = true;

    const duration = 1400;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(Math.max((now - start) / duration, 0), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      this.animatedStats.set(
        STATS.map((s) => Math.max(0, Math.round(s.value * eased)))
      );
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        this.animatedStats.set(STATS.map((s) => s.value));
      }
    };
    requestAnimationFrame(tick);
  }
}
