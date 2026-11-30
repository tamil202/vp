import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Stat {
  value: number;
  suffix: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class AboutComponent {

  stats: Stat[] = [
    { value: 2,  suffix: '+', label: 'Years Experience',   icon: '⚡' },
    { value: 4,  suffix: '+', label: 'Projects Completed', icon: '🚀' },
    { value: 4,  suffix: '+', label: 'Roles Held',         icon: '💼' },
    { value: 15, suffix: '+', label: 'Technologies',       icon: '🛠️' }
  ];

  highlights = [
    { icon: '🎯', text: 'Angular & NestJS specialist' },
    { icon: '🔧', text: 'RESTful API architecture' },
    { icon: '⚡', text: 'Performance optimization' },
    { icon: '🎨', text: 'Reusable UI component systems' },
    { icon: '🗄️', text: 'MySQL database schema design' },
    { icon: '🔴', text: 'Redis caching strategies' }
  ];

  certifications = [
    { title: 'Front-End Developer', issuer: 'Besant Technologies' },
    { title: 'Embedded and IoT Programming', issuer: 'Tessolve' }
  ];
}
