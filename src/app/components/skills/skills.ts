import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Skill { name: string; level: number; color: string; }
interface SkillGroup { title: string; icon: string; color: string; skills: Skill[]; }

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class SkillsComponent {

  skillGroups: SkillGroup[] = [
    {
      title: 'Frontend', icon: '🎨', color: '#f472b6',
      skills: [
        { name: 'Angular', level: 92, color: '#f472b6' },
        { name: 'TypeScript', level: 90, color: '#a855f7' },
        { name: 'RxJS / NgRx', level: 85, color: '#ec4899' },
        { name: 'Angular Signals', level: 82, color: '#8b5cf6' },
        { name: 'HTML5 / CSS3', level: 90, color: '#f472b6' },
        { name: 'Tailwind CSS', level: 85, color: '#a855f7' }
      ]
    },
    {
      title: 'Backend', icon: '⚙️', color: '#a855f7',
      skills: [
        { name: 'NestJS', level: 88, color: '#a855f7' },
        { name: 'Node.js', level: 85, color: '#8b5cf6' },
        { name: 'REST API Design', level: 90, color: '#ec4899' },
        { name: 'Express.js', level: 80, color: '#f472b6' },
        { name: 'JWT Auth', level: 85, color: '#a855f7' },
        { name: 'Socket.io', level: 75, color: '#8b5cf6' }
      ]
    },
    {
      title: 'Database & DevOps', icon: '🗄️', color: '#8b5cf6',
      skills: [
        { name: 'MySQL', level: 87, color: '#8b5cf6' },
        { name: 'Prisma ORM', level: 83, color: '#a855f7' },
        { name: 'Sequelize ORM', level: 80, color: '#ec4899' },
        { name: 'Redis', level: 78, color: '#f472b6' },
        { name: 'Git / GitHub', level: 88, color: '#8b5cf6' },
        { name: 'Database Design', level: 85, color: '#a855f7' }
      ]
    },
    {
      title: 'AI Tools', icon: '🤖', color: '#ec4899',
      skills: [
        { name: 'Claude Code', level: 90, color: '#f472b6' },
        { name: 'Codex', level: 85, color: '#a855f7' },
        { name: 'Gemini CLI', level: 82, color: '#8b5cf6' },
        { name: 'Antigravity', level: 78, color: '#ec4899' }
      ]
    }
  ];

  techBadges = [
    'JavaScript', 'SQL', 'Jira', 'GitLab'
  ];
}
