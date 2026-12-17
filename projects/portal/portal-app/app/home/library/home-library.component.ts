import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DfCardHeader, DfCardLink, DfCardMedia } from '@design-factory/angular/card';
import { DfIcon } from '@design-factory/angular/icon';

@Component({
  selector: 'df-demo-home-library',
  templateUrl: './home-library.component.html',
  styleUrl: './home-library.component.scss',
  imports: [RouterLink, NgOptimizedImage, DfCardHeader, DfCardLink, DfCardMedia, DfIcon],
  host: { class: 'd-block' }
})
export class HomeLibraryComponent {
  readonly libraryCards = [
    { title: 'Foundations', route: '/foundations', image: 'assets/img/home/library-foundations.webp' },
    { title: 'Components', route: '/components/overview', image: 'assets/img/home/library-components.webp' },
    { title: 'Patterns', route: '/patterns', image: 'assets/img/home/library-patterns.webp' }
  ];
}
