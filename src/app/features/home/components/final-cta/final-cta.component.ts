import { Component } from '@angular/core';
import { CONTACT } from '../../../../core/constants/site.constants';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-final-cta',
  standalone: true,
  imports: [ButtonComponent, RevealOnScrollDirective],
  templateUrl: './final-cta.component.html',
})
export class FinalCtaComponent {
  readonly contact = CONTACT;
}
