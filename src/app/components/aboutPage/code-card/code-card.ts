import { Component, signal } from '@angular/core';

/** An introduction written as code. Run prints a greeting. */
@Component({
  selector: 'app-code-card',
  imports: [],
  templateUrl: './code-card.html',
  styleUrl: './code-card.scss',
})
export class CodeCard {
  protected readonly facts = [
    { key: 'name', value: ['Sujit Gajare'] },
    { key: 'role', value: ['Senior Frontend Developer'] },
    { key: 'basedIn', value: ['Pune, India'] },
    { key: 'experience', value: ['5+ years'] },
    { key: 'builds', value: ['websites', 'online stores', 'web apps', 'mobile apps'] },
    { key: 'clients', value: ['worldwide'] },
  ];
  protected readonly ran = signal(false);
}
