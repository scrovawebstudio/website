import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { whatsappLink } from '../../site';

@Component({
  selector: 'app-contact-cta',
  imports: [RouterLink],
  template: `
    <section class="band dark">
      <div class="wrap inner">
        <div>
          <h2>Tell me what you need</h2>
          <p class="lead">
            A sentence or two is enough to start. I'll tell you honestly what will solve it, even if
            that's the simpler option.
          </p>
        </div>
        <div class="actions">
          <a class="btn" routerLink="/contact">Describe your project</a>
          <a class="btn outline" [href]="whatsapp" target="_blank" rel="noopener">Chat on WhatsApp</a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .inner {
      display: grid;
      grid-template-columns: 1fr auto;
      align-items: center;
      gap: 32px 64px;
    }
    .lead {
      margin-top: 16px;
      color: #d5e2df;
    }
    @media (max-width: 1000px) {
      .inner {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class ContactCta {
  protected readonly whatsapp = whatsappLink("Hi Sujit, I'd like to talk about a project.");
}
