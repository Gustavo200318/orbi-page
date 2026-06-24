import { Component } from '@angular/core';
import { LucideDynamicIcon } from '@lucide/angular';
import { PORTFOLIO_ITEMS } from '../../../../core/constants/site.constants';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { SectionTitleComponent } from '../../../../shared/components/section-title/section-title.component';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-portfolio-section',
  standalone: true,
  imports: [ButtonComponent, LucideDynamicIcon, SectionTitleComponent, RevealOnScrollDirective],
  templateUrl: './portfolio-section.component.html',
})
export class PortfolioSectionComponent {
  readonly items = PORTFOLIO_ITEMS;
  readonly featured = PORTFOLIO_ITEMS[0];
  readonly upcoming = PORTFOLIO_ITEMS.slice(1);
}
