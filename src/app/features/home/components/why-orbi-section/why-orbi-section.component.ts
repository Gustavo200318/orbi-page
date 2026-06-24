import { Component } from '@angular/core';
import { BRAND } from '../../../../core/constants/site.constants';
import { OrbitVisualComponent } from '../../../../shared/components/orbit-visual/orbit-visual.component';
import { SectionTitleComponent } from '../../../../shared/components/section-title/section-title.component';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-why-orbi-section',
  standalone: true,
  imports: [OrbitVisualComponent, SectionTitleComponent, RevealOnScrollDirective],
  templateUrl: './why-orbi-section.component.html',
})
export class WhyOrbiSectionComponent {
  readonly brand = BRAND;
}
