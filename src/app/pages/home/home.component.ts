import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  stats = [
    { value: '120+', label: 'Digital launches guided' },
    { value: '4.8/5', label: 'Client partnership score' },
    { value: '12', label: 'Countries collaborated with' },
  ];

  features = [
    'Product strategy retainers',
    'Design systems',
    'Angular & Web Apps',
    'AI-assisted tooling',
  ];

  pillars = [
    {
      title: 'Discovery & Positioning',
      description:
        'Clarity sessions that unpack intent, surface constraints, and define what success looks like for your audience.',
      items: ['Executive workshops', 'Diagnostics', 'Voice & tone frames'],
    },
    {
      title: 'Experience Design',
      description:
        'Reduced, confident interfaces that keep focus on the work while translating complex flows into calm journeys.',
      items: ['UX playbooks', 'Component libraries', 'Accessibility sweeps'],
    },
    {
      title: 'Engineering Enablement',
      description:
        'Angular, TypeScript, and automation expertise that helps teams ship faster without compromising governance.',
      items: ['Frontend builds', 'CI/CD guidance', 'Fractional leadership'],
    },
  ];
}
