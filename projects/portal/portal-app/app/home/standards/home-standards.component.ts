import { Component } from '@angular/core';

@Component({
  selector: 'df-demo-home-standards',
  templateUrl: './home-standards.component.html',
  styleUrl: './home-standards.component.scss',
  host: { class: 'd-block' }
})
export class HomeStandardsComponent {
  readonly standards = [
    {
      title: 'Reusable assets',
      description: 'Fully responsive, accessible, and user-centric tokens, components and patterns.'
    },
    { title: 'Guidelines', description: 'Ensure consistent, cohesive experiences at global scale.' },
    { title: 'Building for all', description: 'Ready-to-use material for designers, developers and AI agents.' }
  ];
}
