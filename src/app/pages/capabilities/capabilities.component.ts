import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-capabilities',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './capabilities.component.html',
  styleUrl: './capabilities.component.css'
})
export class CapabilitiesComponent {
  capabilityGroups = [
    {
      title: 'Product Strategy',
      description: 'We help leadership teams articulate the right bets, define success signals, and translate them into actionable roadmaps.',
      services: ['North-star definition', 'Metrics architecture', 'Org enablement decks'],
    },
    {
      title: 'Experience Design',
      description: 'Calm interaction models, atomic design systems, and editorial-quality content patterns that scale without heavy governance.',
      services: ['Design systems', 'UX research pulses', 'Content choreography'],
    },
    {
      title: 'Engineering',
      description: 'Angular builds, TypeScript libraries, and automation that keep teams shipping confidently across devices and geos.',
      services: ['Component engineering', 'CI/CD upgrades', 'Quality automation'],
    },
  ];

  process = [
    {
      phase: 'Frame',
      summary: 'Align on intents, audiences, and constraints in a single collaborative sprint.',
      deliverables: ['Executive workshop', 'Signals map', 'Experience principles'],
    },
    {
      phase: 'Shape',
      summary: 'Prototype, validate, and stress-test flows before engineering ever commits.',
      deliverables: ['Interactive prototypes', 'Design critiques', 'Validation loops'],
    },
    {
      phase: 'Ship',
      summary: 'Pair design and engineering to implement, review, and launch with total transparency.',
      deliverables: ['Angular build kits', 'QA scripts', 'Launch support'],
    },
  ];

  tools = ['Angular 18 + Standalone', 'TailwindCSS', 'Storybook', 'Playwright', 'Azure DevOps', 'Figma'];
}
