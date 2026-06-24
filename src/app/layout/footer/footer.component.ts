import { Component } from '@angular/core';
import { BRAND, CONTACT, NAV_LINKS } from '../../core/constants/site.constants';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
})
export class FooterComponent {
  readonly brand = BRAND;
  readonly contact = CONTACT;
  readonly links = NAV_LINKS.filter((link) => link.label !== 'Início');
}
