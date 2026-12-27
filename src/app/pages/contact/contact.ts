import { HttpClient } from '@angular/common/http';
import { afterNextRender, Component, DOCUMENT, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { SERVICES, SITE, whatsappLink } from '../../site';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  private readonly http = inject(HttpClient);
  private readonly document = inject(DOCUMENT);
  private readonly route = inject(ActivatedRoute);

  protected readonly site = SITE;
  protected readonly services = SERVICES;
  protected readonly status = signal<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  protected readonly submitted = signal(false);

  protected readonly form = inject(NonNullableFormBuilder).group({
    need: [''],
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.pattern(/\S/)]],
    // Hidden from people. Formspree drops messages where a bot has filled it in.
    _gotcha: [''],
  });

  constructor() {
    // The page is built ahead of time, so ?need= can only be read in the browser.
    afterNextRender(() => {
      const service = SERVICES.find((s) => s.id === this.route.snapshot.queryParamMap.get('need'));
      if (service) {
        this.form.controls.need.setValue(service.need);
      }
    });
  }

  protected showError(field: 'name' | 'email' | 'message'): boolean {
    const control = this.form.controls[field];
    return control.invalid && (control.touched || this.submitted());
  }

  protected send(): void {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.focusFirstError(['name', 'email', 'message']);
      return;
    }
    if (this.status() === 'sending') {
      return;
    }

    this.status.set('sending');
    this.http
      .post(SITE.formEndpoint, this.form.getRawValue(), { headers: { Accept: 'application/json' } })
      .subscribe({
        next: () => {
          this.status.set('sent');
          this.submitted.set(false);
          this.form.reset();
        },
        error: () => this.status.set('failed'),
      });
  }

  /** WhatsApp already shares the sender's number, so only the name and message are needed. */
  protected sendWhatsApp(): void {
    const { name, message } = this.form.controls;
    if (name.invalid || message.invalid) {
      name.markAsTouched();
      message.markAsTouched();
      this.focusFirstError(['name', 'message']);
      return;
    }

    const { need, email } = this.form.getRawValue();
    const lines = [
      `Name: ${name.value}`,
      email && `Email: ${email}`,
      need && `Topic: ${need}`,
      `Message: ${message.value}`,
    ];
    this.document.defaultView?.open(
      whatsappLink(lines.filter(Boolean).join('\n')),
      '_blank',
      'noopener',
    );
  }

  private focusFirstError(fields: ('name' | 'email' | 'message')[]): void {
    const field = fields.find((f) => this.form.controls[f].invalid);
    if (field) {
      this.document.getElementById(field)?.focus();
    }
  }
}
