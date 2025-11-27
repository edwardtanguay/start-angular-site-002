import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-work',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './work.component.html',
  styleUrl: './work.component.css'
})
export class WorkComponent {
  caseStudies = [
    {
      client: 'Fieldnote',
      badge: 'B2B SaaS',
      summary: 'Unified research libraries for a distributed insights team with 80+ analysts.',
      result: 'Reduced handoff time by 42% with a shared Angular component layer.',
    },
    {
      client: 'Sable Logistics',
      badge: 'Industrial IoT',
      summary: 'Mission control dashboard for live fleet diagnostics across 5 continents.',
      result: 'Live refreshes now under 200ms with phased data virtualization.',
    },
    {
      client: 'Alta Trust',
      badge: 'Fintech',
      summary: 'Simplified wealth workflows with a compliant, human-paced advisor console.',
      result: 'NPS jumped from 48 to 71 after two release trains.',
    },
  ];

  insightHighlights = [
    {
      title: 'Guided sprints',
      detail: 'Pairing design + engineering inside the same Kanban column keeps fidelity intact.',
    },
    {
      title: 'System-first thinking',
      detail: 'Design tokens, Tailwind constraints, and Angular schematics keep delivery predictable.',
    },
    {
      title: 'Measured launches',
      detail: 'Scorecards, dry runs, and ops playbooks reduce regression fallout.',
    },
  ];
}
