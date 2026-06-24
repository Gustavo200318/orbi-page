import { Component } from '@angular/core';
import { BeautyTechSectionComponent } from '../../components/beauty-tech-section/beauty-tech-section.component';
import { ConceptOrbitComponent } from '../../components/concept-orbit/concept-orbit.component';
import { FinalCtaComponent } from '../../components/final-cta/final-cta.component';
import { HeroComponent } from '../../components/hero/hero.component';
import { PossibilitiesSectionComponent } from '../../components/possibilities-section/possibilities-section.component';
import { PortfolioSectionComponent } from '../../components/portfolio-section/portfolio-section.component';
import { ProcessSectionComponent } from '../../components/process-section/process-section.component';
import { ServicesSectionComponent } from '../../components/services-section/services-section.component';
import { WhyOrbiSectionComponent } from '../../components/why-orbi-section/why-orbi-section.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    HeroComponent,
    ConceptOrbitComponent,
    ServicesSectionComponent,
    PortfolioSectionComponent,
    BeautyTechSectionComponent,
    ProcessSectionComponent,
    PossibilitiesSectionComponent,
    WhyOrbiSectionComponent,
    FinalCtaComponent,
  ],
  templateUrl: './home-page.component.html',
})
export class HomePageComponent {}
