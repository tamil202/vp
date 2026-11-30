import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Skill { name: string; level: number; }
interface SkillGroup { title: string; image: string; color: string; skills: Skill[]; }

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
      title: 'Frontend', image: 'frontend', color: '#346e61',
      skills: [
        { name: 'Angular', level: 92 },
        { name: 'TypeScript', level: 90 },
        { name: 'RxJS / NgRx', level: 85 },
        { name: 'Angular Signals', level: 82 },
        { name: 'HTML5 / CSS3', level: 90 },
        { name: 'Tailwind CSS', level: 85 }
      ]
    },
    {
      title: 'Backend', image: 'backend', color: '#955130',
      skills: [
        { name: 'NestJS', level: 88 },
        { name: 'Node.js', level: 85 },
        { name: 'REST API Design', level: 90 },
        { name: 'Express.js', level: 80 },
        { name: 'JWT Auth', level: 85 },
        { name: 'Socket.io', level: 75 }
      ]
    },
    {
      title: 'Database & DevOps', image: 'data', color: '#536f37',
      skills: [
        { name: 'MySQL', level: 87 },
        { name: 'Prisma ORM', level: 83 },
        { name: 'Sequelize ORM', level: 80 },
        { name: 'Redis', level: 78 },
        { name: 'Git / GitHub', level: 88 },
        { name: 'Database Design', level: 85 }
      ]
    },
    {
      title: 'AI Tools', image: 'ai', color: '#934856',
      skills: [
        { name: 'Claude Code', level: 90 },
        { name: 'Codex', level: 85 },
        { name: 'Gemini CLI', level: 82 },
        { name: 'Antigravity', level: 78 }
      ]
    }
  ];

  techBadges = [
    'JavaScript', 'SQL', 'Jira', 'GitLab'
  ];
}
