import { Component } from '@angular/core';
import { PROCESS_STEPS } from '../../../../core/constants/site.constants';
import { SectionTitleComponent } from '../../../../shared/components/section-title/section-title.component';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';
import { ProcessStepComponent } from '../process-step/process-step.component';

@Component({
  selector: 'app-process-section',
  standalone: true,
  imports: [SectionTitleComponent, ProcessStepComponent, RevealOnScrollDirective],
  templateUrl: './process-section.component.html',
})
export class ProcessSectionComponent {
  readonly steps = PROCESS_STEPS;
}
