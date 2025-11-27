import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  contactPoints = [
    { label: 'Email', value: 'hello@northwindstudio.com' },
    { label: 'Signal', value: '+1 415 555 0112' },
    { label: 'LinkedIn', value: '/northwind-collective' },
  ];

  availability = [
    { title: 'Discovery call', detail: '30 minutes, free of charge' },
    { title: 'Capability deep dive', detail: '90 minutes, prep deck shared' },
    { title: 'Team workshop', detail: 'Half-day alignment sprint' },
  ];
}
