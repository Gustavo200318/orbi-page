import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { BRAND, CONTACT, HERO_METRICS } from '../../../../core/constants/site.constants';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [ButtonComponent, RevealOnScrollDirective],
  templateUrl: './hero.component.html',
})
export class HeroComponent {
  @ViewChild('heroVideo') private heroVideo?: ElementRef<HTMLVideoElement>;

  readonly brand = BRAND;
  readonly contact = CONTACT;
  readonly metrics = HERO_METRICS;
  readonly videoSrc = 'assets/videos/orbi-hero.mp4?v=20260623-orbita';
  readonly posterSrc = 'assets/images/orbi-hero-poster.jpg';

  ngAfterViewInit(): void {
    const video = this.heroVideo?.nativeElement;

    if (!video) {
      return;
    }

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    void video.play().catch(() => undefined);
  }
}
