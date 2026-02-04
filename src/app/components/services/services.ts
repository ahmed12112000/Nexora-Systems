import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  imports: [CommonModule],
  templateUrl: './services.html',
  styleUrl: './services.scss'
})
export class ServicesComponent {
  services = [
    {
      icon: '⚙️',
      title: 'Smart Automation',
      description: 'Automatisez vos workflows avec n8n et des solutions sur mesure',
      features: [
        'Intégration n8n avancée',
        'Automatisation des processus métier',
        'Connexion multi-plateformes',
        'Workflows intelligents'
      ]
    },
    {
      icon: '📱',
      title: 'Applications Mobile',
      description: 'Apps natives et cross-platform performantes',
      features: [
        'React Native / Flutter',
        'UI/UX moderne',
        'Performance optimale',
        'iOS & Android'
      ]
    },
    {
      icon: '🌐',
      title: 'Solutions Web',
      description: 'Sites web et e-commerce nouvelle génération',
      features: [
        'E-commerce sur mesure',
        'Progressive Web Apps',
        'Design responsive',
        'SEO optimisé'
      ]
    },
    {
      icon: '🧠',
      title: 'Systèmes Intelligents',
      description: 'Intelligence artificielle et solutions dopamine',
      features: [
        'AI & Machine Learning',
        'Outils de productivité',
        'Systèmes de recommandation',
        'Analytics avancés'
      ]
    },
    {
      icon: '🚀',
      title: 'Transformation Digitale',
      description: 'Modernisez votre infrastructure technologique',
      features: [
        'Migration cloud',
        'Architecture moderne',
        'CI/CD pipelines',
        'DevOps best practices'
      ]
    },
    {
      icon: '💡',
      title: 'Consulting Tech',
      description: 'Conseil stratégique et accompagnement',
      features: [
        'Audit technique',
        'Stratégie digitale',
        'Formation équipes',
        'Support continu'
      ]
    }
  ];
}
