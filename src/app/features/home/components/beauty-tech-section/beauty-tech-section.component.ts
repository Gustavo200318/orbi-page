import { Component } from '@angular/core';
import { LucideDynamicIcon } from '@lucide/angular';
import { BEAUTY_TECH_POINTS } from '../../../../core/constants/site.constants';
import { SectionTitleComponent } from '../../../../shared/components/section-title/section-title.component';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-beauty-tech-section',
  standalone: true,
  imports: [LucideDynamicIcon, SectionTitleComponent, RevealOnScrollDirective],
  templateUrl: './beauty-tech-section.component.html',
})
export class BeautyTechSectionComponent {
  readonly points = BEAUTY_TECH_POINTS;
}
