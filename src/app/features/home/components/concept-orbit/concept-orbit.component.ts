import { Component } from '@angular/core';
import { OrbitVisualComponent } from '../../../../shared/components/orbit-visual/orbit-visual.component';
import { SectionTitleComponent } from '../../../../shared/components/section-title/section-title.component';
import { RevealOnScrollDirective } from '../../../../shared/directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-concept-orbit',
  standalone: true,
  imports: [OrbitVisualComponent, SectionTitleComponent, RevealOnScrollDirective],
  templateUrl: './concept-orbit.component.html',
})
export class ConceptOrbitComponent {}
