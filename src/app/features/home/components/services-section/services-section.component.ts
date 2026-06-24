import { Component } from '@angular/core';
import { SERVICES } from '../../../../core/constants/site.constants';
import { SectionTitleComponent } from '../../../../shared/components/section-title/section-title.component';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';
import { ServiceCardComponent } from '../service-card/service-card.component';

@Component({
  selector: 'app-services-section',
  standalone: true,
  imports: [SectionTitleComponent, ServiceCardComponent, RevealOnScrollDirective],
  templateUrl: './services-section.component.html',
})
export class ServicesSectionComponent {
  readonly services = SERVICES;
}
