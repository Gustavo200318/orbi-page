import { Component, Input } from '@angular/core';
import { LucideDynamicIcon } from '@lucide/angular';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [LucideDynamicIcon],
  templateUrl: './button.component.html',
})
export class ButtonComponent {
  @Input() href = '#contato';
  @Input() variant: ButtonVariant = 'primary';
  @Input() size: ButtonSize = 'md';
  @Input() icon: string | null = 'arrow-right';
  @Input() external = false;
}
