import { Component } from '@angular/core';
import { LINKS } from '../../../content';

@Component({
  selector: 'app-about-me',
  imports: [],
  templateUrl: './about-me.html',
  styleUrl: './about-me.scss',
})
export class AboutMe {
  protected readonly links = LINKS;
}
