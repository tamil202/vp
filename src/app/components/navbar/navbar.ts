import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class NavbarComponent {
  isMobileOpen = signal(false);
  activeSection = signal('home');

  navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Projects' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' }
  ];

  @HostListener('window:scroll')
  onScroll() {
    this.updateActiveSection();
  }

  updateActiveSection() {
    for (const { id } of this.navLinks) {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 120 && rect.bottom >= 120) {
          this.activeSection.set(id);
          break;
        }
      }
    }
  }

  @HostListener('document:keydown.escape')
  closeMobile() {
    this.isMobileOpen.set(false);
  }

  toggleMobile() {
    this.isMobileOpen.update(v => !v);
  }
}
