import { Component } from '@angular/core';
import { POSSIBILITIES } from '../../../../core/constants/site.constants';
import { SectionTitleComponent } from '../../../../shared/components/section-title/section-title.component';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-possibilities-section',
  standalone: true,
  imports: [SectionTitleComponent, RevealOnScrollDirective],
  templateUrl: './possibilities-section.component.html',
})
export class PossibilitiesSectionComponent {
  readonly possibilities = POSSIBILITIES;
}
