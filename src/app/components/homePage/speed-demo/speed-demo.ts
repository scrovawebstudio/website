import { afterNextRender, Component, DestroyRef, ElementRef, inject, signal } from '@angular/core';

/** The same made-up shop opened twice, once slowly and once quickly. The times are for show, not measurements. */
@Component({
  selector: 'app-speed-demo',
  imports: [],
  templateUrl: './speed-demo.html',
  styleUrl: './speed-demo.scss',
})
export class SpeedDemo {
  protected readonly sites = [
    { name: 'A slow website', seconds: 6, done: 'Finally loaded', ready: signal(false) },
    { name: 'A fast website', seconds: 0.5, done: 'Ready to buy ✓', ready: signal(true) },
  ];
  protected readonly playing = signal(false);
  private timers: ReturnType<typeof setTimeout>[] = [];

  constructor() {
    const element: HTMLElement = inject(ElementRef).nativeElement;
    const destroyed = inject(DestroyRef);
    destroyed.onDestroy(() => this.stop());

    // Starts by itself the first time it is well in view
    afterNextRender(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            observer.disconnect();
            this.play();
          }
        },
        { threshold: 0.4 },
      );
      observer.observe(element);
      destroyed.onDestroy(() => observer.disconnect());
    });
  }

  protected play(): void {
    this.stop();
    this.playing.set(false);
    this.sites.forEach((site) => site.ready.set(false));
    // A short pause with both shops empty also restarts the loading bars
    this.timers = [
      setTimeout(() => this.playing.set(true), 100),
      ...this.sites.map((site) => setTimeout(() => site.ready.set(true), 100 + site.seconds * 1000)),
    ];
  }

  private stop(): void {
    this.timers.forEach(clearTimeout);
  }
}
