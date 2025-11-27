import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NgClass, NgFor, NgIf } from '@angular/common';

type NavLink = {
  label: string;
  path: string;
  icon: string;
  exact?: boolean;
};

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NgFor, NgClass, NgIf],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  navLinks: NavLink[] = [
    {
      label: 'Overview',
      path: '/',
      icon: 'M3 12l8-8 8 8v8a1 1 0 0 1-1 1h-4v-5H8v5H4a1 1 0 0 1-1-1z',
      exact: true,
    },
    {
      label: 'Capabilities',
      path: '/capabilities',
      icon: 'M4 6h16M4 12h16M4 18h16',
    },
    {
      label: 'Work',
      path: '/work',
      icon: 'M4 6h16v12H4z M8 10h8',
    },
    {
      label: 'Contact',
      path: '/contact',
      icon: 'M3 7l9 6 9-6v10H3z',
    },
  ];

  isMenuOpen = false;
  readonly year = new Date().getFullYear();
  readonly studioEmail = 'hello@northwindstudio.com';

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }
}
