import { Component, DestroyRef, ElementRef, afterNextRender, inject, signal, viewChild } from '@angular/core';
import { DfIconButton } from '@design-factory/angular/button';

@Component({
  selector: 'df-demo-home-ai',
  templateUrl: './home-ai.component.html',
  styleUrl: './home-ai.component.scss',
  imports: [DfIconButton],
  host: { class: 'd-block' }
})
export class HomeAiComponent {
  private readonly video = viewChild.required<ElementRef<HTMLVideoElement>>('video');
  readonly playing = signal(false);

  constructor() {
    const destroyRef = inject(DestroyRef);
    // The video only autoplays without reduced motion, and pauses as soon as reduced motion gets enabled
    afterNextRender(() => {
      const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
      const onChange = () => {
        if (reducedMotion.matches) {
          this.pause();
        }
      };
      reducedMotion.addEventListener('change', onChange);
      destroyRef.onDestroy(() => reducedMotion.removeEventListener('change', onChange));
      if (!reducedMotion.matches) {
        this.play();
      }
    });
  }

  toggle() {
    if (this.playing()) {
      this.pause();
    } else {
      this.play();
    }
  }

  private pause() {
    this.video().nativeElement.pause();
    this.playing.set(false);
  }

  private play() {
    const video = this.video().nativeElement;
    // Muted autoplay can still be refused by the browser, the button then stays on play
    video.muted = true;
    video.play().then(
      () => this.playing.set(true),
      () => this.playing.set(false)
    );
  }
}
