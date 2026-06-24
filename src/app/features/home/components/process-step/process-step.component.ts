import { Component, Input } from '@angular/core';
import { ProcessStep } from '../../../../core/models/process-step.model';

@Component({
  selector: 'app-process-step',
  standalone: true,
  templateUrl: './process-step.component.html',
})
export class ProcessStepComponent {
  @Input({ required: true }) step!: ProcessStep;
}
