import { Component, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { DfBadge } from '@design-factory/angular/badge';
import { DfButton } from '@design-factory/angular/button';
import { DfCard, DfCardBody, DfCardHeader } from '@design-factory/angular/card';
import { DfIcon } from '@design-factory/angular/icon';
import { DfRating } from '@design-factory/angular/rating';
import { DfTag, type DfTagType } from '@design-factory/angular/tag';
import { DfToast } from '@design-factory/angular/toast';
import { DfToggle } from '@design-factory/angular/toggle';

interface ShowcaseLabel {
  kind: 'badge' | 'tag';
  type: DfTagType;
  label: string;
  icon?: string;
}

const SHOWCASE_LABELS: ShowcaseLabel[] = [
  { kind: 'badge', type: 'neutral', label: 'BUG', icon: 'fa-bug' },
  { kind: 'badge', type: 'danger', label: 'DANGER', icon: 'fa-circle-xmark' },
  { kind: 'tag', type: 'warning', label: 'Hotel', icon: 'fa-hotel' },
  { kind: 'tag', type: 'info', label: 'Airport', icon: 'fa-tower-control' },
  { kind: 'badge', type: 'info', label: 'AMADEUS' },
  { kind: 'badge', type: 'success', label: 'SUCCESS', icon: 'fa-check' },
  { kind: 'badge', type: 'tip', label: 'TIP', icon: 'fa-lightbulb-on' },
  { kind: 'tag', type: 'neutral', label: 'Tooling' }
];

@Component({
  selector: 'df-demo-home-showcase',
  templateUrl: './home-showcase.component.html',
  styleUrl: './home-showcase.component.scss',
  imports: [
    NgOptimizedImage,
    DfBadge,
    DfButton,
    DfCard,
    DfCardBody,
    DfCardHeader,
    DfIcon,
    DfRating,
    DfTag,
    DfToast,
    DfToggle
  ],
  host: { class: 'd-block' }
})
export class HomeShowcaseComponent {
  // The decorative strip repeats the same label rows three times so it fills its rotated area
  readonly showcaseRows = Array.from({ length: 24 }, (_, i) => SHOWCASE_LABELS[i % SHOWCASE_LABELS.length]);
  readonly showcaseRowItems = Array.from({ length: 14 }, (_, i) => i);

  readonly specimenRows = ['Bb Cc Ee Ff Gg Hh Ii Jj', 'Kk Ll Mm Nn Oo Pp Qq Rr', 'Ss Tt Uu Vv Ww Xx Yy Zz'].map((row) =>
    row.split(' ')
  );

  readonly swatches = [
    { name: 'Primary', state: 'Default', token: 'primary-main-default', area: 'primary-default' },
    { name: 'Primary', state: 'Pressed', token: 'primary-main-pressed', area: 'primary-pressed' },
    { name: 'Primary', state: 'Hovered', token: 'primary-main-hovered', area: 'primary-hovered' },
    { name: 'Tip', state: 'Default', token: 'tip-main-default', area: 'tip-default' },
    { name: 'Tip', state: 'Hovered', token: 'tip-main-hovered', area: 'tip-hovered' },
    { name: 'Warning', state: 'Default', token: 'warning-main-default', area: 'warning-default' },
    { name: 'Warning', state: 'Hovered', token: 'warning-main-hovered', area: 'warning-hovered' },
    { name: 'Danger', state: 'Default', token: 'danger-main-default', area: 'danger-default' },
    { name: 'Danger', state: 'Hovered', token: 'danger-main-hovered', area: 'danger-hovered' },
    { name: 'Success', state: 'Default', token: 'success-main-default', area: 'success-default' },
    { name: 'Success', state: 'Hovered', token: 'success-main-hovered', area: 'success-hovered' }
  ];

  readonly toggleChecked = signal(true);
  readonly rating = signal<number | null>(4);
}
