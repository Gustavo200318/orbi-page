import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card',
  standalone: true,
  template: `
    <div class="orbi-card" [class.orbi-card--interactive]="interactive">
      <ng-content />
    </div>
  `,
})
export class CardComponent {
  @Input() interactive = false;
}
