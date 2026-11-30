import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  name: string;
  subtitle: string;
  description: string;
  tech: string[];
  color: string;
  icon: string;
  status: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class ProjectsComponent {

  projects: Project[] = [
    {
      name: 'ULRS',
      subtitle: 'Universal Loan Review System',
      description: 'Enterprise-grade loan review platform for financial institutions. Streamlines the entire loan review lifecycle — from submission to approval — with automated workflows, document verification, compliance checks, and real-time status tracking built on Angular and NestJS.',
      tech: ['Angular', 'NestJS', 'MySQL', 'Prisma', 'JWT', 'TypeScript'],
      color: '#f472b6',
      icon: '🏦',
      status: 'Production'
    },
    {
      name: 'OMN',
      subtitle: 'Order Management — Mortgage · Deed · Loan Title',
      description: 'Comprehensive order management system handling mortgage processing, deed management, and loan title operations. Features real-time order tracking, multi-channel pipeline management, Redis-cached lookups, and Socket.io live status updates for high-volume title and deed workflows.',
      tech: ['Angular', 'NestJS', 'MySQL', 'Redis', 'Socket.io', 'RxJS'],
      color: '#a855f7',
      icon: '📋',
      status: 'Production'
    },
    {
      name: 'Screenate',
      subtitle: 'Screen Management System',
      description: 'Full-featured screen and display management platform for enterprise environments. Enables centralized control, scheduling, and monitoring of screen assets across multiple locations, with a responsive Angular dashboard and high-performance NestJS backend API.',
      tech: ['Angular', 'NestJS', 'MySQL', 'Redis', 'Socket.io', 'TypeScript'],
      color: '#8b5cf6',
      icon: '🖥️',
      status: 'Active'
    },
    {
      name: 'TPS',
      subtitle: 'Title Production Service for Automation',
      description: 'Automated title production server that streamlines document generation workflows for mortgage and deed processing. Features intelligent automation pipelines, real-time status tracking, and high-throughput API integrations for reliable production at scale.',
      tech: ['Angular', 'NestJS', 'MySQL', 'Redis', 'REST API', 'TypeScript'],
      color: '#ec4899',
      icon: '⚡',
      status: 'In Progress'
    }
  ];
}
