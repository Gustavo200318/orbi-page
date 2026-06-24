import { Component, Input } from '@angular/core';
import { LucideDynamicIcon } from '@lucide/angular';
import { ServiceItem } from '../../../../core/models/service-item.model';
import { CardComponent } from '../../../../shared/components/card/card.component';

@Component({
  selector: 'app-service-card',
  standalone: true,
  imports: [CardComponent, LucideDynamicIcon],
  templateUrl: './service-card.component.html',
})
export class ServiceCardComponent {
  @Input({ required: true }) service!: ServiceItem;
}
