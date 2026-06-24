import { Component, Input } from '@angular/core';
import { ORBIT_WORDS } from '../../../core/constants/site.constants';

@Component({
  selector: 'app-orbit-visual',
  standalone: true,
  templateUrl: './orbit-visual.component.html',
})
export class OrbitVisualComponent {
  @Input() compact = false;
  @Input() centerText = 'seu negócio';

  readonly items = ORBIT_WORDS;
}
