import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class AboutComponent {
  stats = [
    { number: '50+', label: 'Projets Réalisés' },
    { number: '100%', label: 'Satisfaction Client' },
    { number: '24/7', label: 'Support Disponible' },
    { number: '5+', label: 'Ans d\'Expérience' }
  ];

  technologies = [
    'Angular', 'React', 'Vue.js', 'Node.js',
    'React Native', 'Flutter', 'TypeScript',
    'Python', 'n8n', 'Docker', 'AWS',
    'Firebase', 'MongoDB', 'PostgreSQL',
    'AI/ML', 'WebSockets', 'REST APIs'
  ];
}
