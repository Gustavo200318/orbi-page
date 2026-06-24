import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-container',
  standalone: true,
  template: `
    <div class="container" [class.container--narrow]="narrow">
      <ng-content />
    </div>
  `,
})
export class ContainerComponent {
  @Input() narrow = false;
}
