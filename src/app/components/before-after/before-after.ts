import { Component, signal } from '@angular/core';

/** A sample bakery website shown broken and repaired, with a handle to compare the two. */
@Component({
  selector: 'app-before-after',
  templateUrl: './before-after.html',
  styleUrl: './before-after.scss',
})
export class BeforeAfter {
  /** How much of the broken version is showing, in percent */
  protected readonly position = signal(50);

  protected move(event: Event): void {
    this.position.set((event.target as HTMLInputElement).valueAsNumber);
  }
}
