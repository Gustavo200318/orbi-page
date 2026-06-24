import { Component, HostListener, signal } from '@angular/core';
import { LucideDynamicIcon } from '@lucide/angular';
import { BRAND, CONTACT, NAV_LINKS } from '../../core/constants/site.constants';
import { ButtonComponent } from '../../shared/components/button/button.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [ButtonComponent, LucideDynamicIcon],
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  readonly brand = BRAND;
  readonly contact = CONTACT;
  readonly navLinks = NAV_LINKS;
  readonly menuOpen = signal(false);
  readonly scrolled = signal(false);

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.scrolled.set(window.scrollY > 12);
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
